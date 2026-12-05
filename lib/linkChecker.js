import dns from 'node:dns/promises';
import net from 'node:net';

const MAX_REDIRECTS = 5;
const TIMEOUT_MS = 5000;
const MAX_BYTES = 500 * 1024; // 500 KB

/**
 * Checks whether an IPv4 address string is private, loopback, link-local, or reserved.
 */
function isBlockedIPv4(ip) {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some((p) => Number.isNaN(p) || p < 0 || p > 255)) {
    return true;
  }
  const [a, b] = parts;
  if (a === 0) return true; // 0.0.0.0/8
  if (a === 10) return true; // 10.0.0.0/8
  if (a === 127) return true; // 127.0.0.0/8 loopback
  if (a === 169 && b === 254) return true; // 169.254.0.0/16 link-local & metadata
  if (a === 172 && b >= 16 && b <= 31) return true; // 172.16.0.0/12
  if (a === 192 && b === 168) return true; // 192.168.0.0/16
  if (a === 100 && b >= 64 && b <= 127) return true; // 100.64.0.0/10 CGNAT
  if (a >= 224) return true; // multicast / reserved
  return false;
}

/**
 * Checks whether an IPv6 address string is loopback, link-local, unique-local, or IPv4-mapped blocked.
 */
function isBlockedIPv6(ip) {
  const lower = ip.toLowerCase();
  if (lower === '::' || lower === '::1') return true;
  if (lower.startsWith('::ffff:')) {
    const v4 = lower.slice(7);
    if (net.isIPv4(v4)) return isBlockedIPv4(v4);
  }
  if (lower.startsWith('fc') || lower.startsWith('fd')) return true; // fc00::/7 ULA
  if (lower.startsWith('fe8') || lower.startsWith('fe9') || lower.startsWith('fea') || lower.startsWith('feb')) {
    return true; // fe80::/10 link-local
  }
  if (lower.startsWith('ff')) return true; // multicast
  return false;
}

export function isBlockedIp(ip) {
  const kind = net.isIP(ip);
  if (kind === 4) return isBlockedIPv4(ip);
  if (kind === 6) return isBlockedIPv6(ip);
  return true;
}

/**
 * Validates URL protocol, blocks vertexaisearch, resolves DNS, and refuses private/loopback/link-local IPs.
 */
export async function validateSafeUrl(rawUrl, lookupFn = dns.lookup) {
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return { safe: false, reason: 'invalid_url' };
  }

  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    return { safe: false, reason: 'invalid_protocol' };
  }

  const host = parsed.hostname.toLowerCase();
  if (!host || host === 'localhost' || host.endsWith('.localhost')) {
    return { safe: false, reason: 'blocked_host' };
  }
  if (host === 'vertexaisearch.cloud.google.com' || host.endsWith('.vertexaisearch.cloud.google.com')) {
    return { safe: false, reason: 'blocked_vertex_redirect' };
  }

  if (net.isIP(host)) {
    if (isBlockedIp(host)) {
      return { safe: false, reason: 'blocked_ip' };
    }
    return { safe: true, url: parsed.toString() };
  }

  try {
    const records = await lookupFn(host, { all: true });
    if (!records || records.length === 0) {
      return { safe: false, reason: 'dns_empty' };
    }
    for (const rec of records) {
      if (isBlockedIp(rec.address)) {
        return { safe: false, reason: 'blocked_resolved_ip' };
      }
    }
  } catch {
    return { safe: false, reason: 'dns_error' };
  }

  return { safe: true, url: parsed.toString() };
}

/**
 * Extracts published ISO date and site_name from HTML head text.
 * Never executes or trusts page content beyond metadata parsing.
 */
export function extractHeadMetadata(htmlHead, finalUrl) {
  let published = null;
  let siteName = null;

  // 1. Meta tags: article:published_time or og:article:published_time
  const metaRegex = /<meta\s+[^>]*?(?:property|name)=["'](?:article:published_time|og:article:published_time)["'][^>]*?content=["']([^"']+)["'][^>]*>/i;
  const metaRegexRev = /<meta\s+[^>]*?content=["']([^"']+)["'][^>]*?(?:property|name)=["'](?:article:published_time|og:article:published_time)["'][^>]*>/i;
  const match = htmlHead.match(metaRegex) || htmlHead.match(metaRegexRev);
  if (match && match[1]) {
    const d = new Date(match[1].trim());
    if (!Number.isNaN(d.getTime())) {
      published = d.toISOString();
    }
  }

  // 2. Fallback: JSON-LD datePublished
  if (!published) {
    const ldRegex = /"datePublished"\s*:\s*"([^"]+)"/i;
    const ldMatch = htmlHead.match(ldRegex);
    if (ldMatch && ldMatch[1]) {
      const d = new Date(ldMatch[1].trim());
      if (!Number.isNaN(d.getTime())) {
        published = d.toISOString();
      }
    }
  }

  // 3. og:site_name
  const siteRegex = /<meta\s+[^>]*?property=["']og:site_name["'][^>]*?content=["']([^"']+)["'][^>]*>/i;
  const siteRegexRev = /<meta\s+[^>]*?content=["']([^"']+)["'][^>]*?property=["']og:site_name["'][^>]*>/i;
  const siteMatch = htmlHead.match(siteRegex) || htmlHead.match(siteRegexRev);
  if (siteMatch && siteMatch[1]) {
    siteName = siteMatch[1].trim();
  } else if (finalUrl) {
    try {
      siteName = new URL(finalUrl).hostname.replace(/^www\./i, '');
    } catch {
      siteName = null;
    }
  }

  return { published, siteName };
}

/**
 * Checks a source URL with SSRF protection, redirect hop re-checking,
 * 5s timeout, and 500 KB HTML head read.
 */
export async function checkLink(rawUrl, { fetchImpl = fetch, lookupFn = dns.lookup } = {}) {
  if (!rawUrl || typeof rawUrl !== 'string') {
    return { ok: false, finalUrl: null, published: null, siteName: null };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    let currentUrl = rawUrl.trim();
    let response = null;

    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      const check = await validateSafeUrl(currentUrl, lookupFn);
      if (!check.safe) {
        return { ok: false, finalUrl: null, published: null, siteName: null, reason: check.reason };
      }

      response = await fetchImpl(check.url, {
        method: 'GET',
        redirect: 'manual',
        signal: controller.signal,
        headers: {
          'User-Agent': 'RaahAI-LinkChecker/1.0',
          Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
        },
      });

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get('location');
        if (!location || hop === MAX_REDIRECTS) {
          return { ok: false, finalUrl: null, published: null, siteName: null, reason: 'too_many_redirects' };
        }
        currentUrl = new URL(location, check.url).toString();
        continue;
      }

      break;
    }

    if (!response || response.status !== 200) {
      return { ok: false, finalUrl: null, published: null, siteName: null, reason: 'non_200' };
    }

    // Double-check final URL is not vertexaisearch
    const finalCheck = await validateSafeUrl(currentUrl, lookupFn);
    if (!finalCheck.safe) {
      return { ok: false, finalUrl: null, published: null, siteName: null, reason: finalCheck.reason };
    }

    // Read at most 500 KB and stop once </head> is reached
    let htmlHead = '';
    if (response.body) {
      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8', { fatal: false });
      let bytesRead = 0;

      while (bytesRead < MAX_BYTES) {
        const { done, value } = await reader.read();
        if (done) break;
        bytesRead += value.byteLength;
        htmlHead += decoder.decode(value, { stream: true });
        const headEnd = htmlHead.search(/<\/head>/i);
        if (headEnd !== -1) {
          htmlHead = htmlHead.slice(0, headEnd + 7);
          await reader.cancel().catch(() => {});
          break;
        }
      }
      if (bytesRead >= MAX_BYTES) {
        await reader.cancel().catch(() => {});
      }
    }

    const { published, siteName } = extractHeadMetadata(htmlHead, finalCheck.url);
    return {
      ok: true,
      finalUrl: finalCheck.url,
      published,
      siteName,
    };
  } catch {
    return { ok: false, finalUrl: null, published: null, siteName: null, reason: 'fetch_error' };
  } finally {
    clearTimeout(timer);
  }
}
