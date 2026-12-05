// NOTE: Hindi and Marathi strings need native review.
const STRINGS = {
  en: {
    subtitle: 'Official commute notices in your language',
    typeInstead: 'Or type your trip',
    tripDescription: 'Describe your trip (optional)',
    micTapToSpeak: 'Tap to speak your trip',
    micTapToStop: 'Listening... Tap to stop',
    micHint: 'Say start and destination (e.g., "Swargate to Katraj in Pune")',
    confirmYes: 'Yes',
    confirmEdit: 'Edit',
    city: 'City',
    origin: 'Start',
    destination: 'Destination',
    mode: 'Travel mode',
    modes: { any: 'Any', bus: 'Bus', metro: 'Metro', cab: 'Cab', auto: 'Auto' },
    go: 'Check notices',
    checkingProgress: 'Checking traffic police, bus, metro...',
    checkedAt: 'Checked at {time}',
    savedResult: 'Saved result',
    updating: 'Updating...',
    refreshNow: 'Refresh now',
    confirmNotice: 'Confirm with the official notice.',
    affectsYes: 'Affects your route',
    affectsUnsure: 'May affect you',
    affectsNo: 'Not on your route',
    whereLabel: 'Where',
    whyLabel: 'Why',
    alternativeLabel: 'Alternative',
    sourceLabel: 'Source',
    publishedLabel: 'Published',
    otherNotices: 'Other notices (not on your route)',
    noNotice: 'No notice found in the sources we checked at {time}. This does not mean the road is clear.',
    openGmapsTraffic: 'Open in Google Maps (traffic)',
    openGmapsTransit: 'Open in Google Maps (transit)',
    openUber: 'Open Uber',
    openOla: 'Open Ola',
    openPmpml: 'Open PMPML app',
    openPuneMetro: 'Pune Metro WhatsApp',
    walkLabel: 'Walk',
    transitHeading: 'Transit options',
    optionLabel: 'Option',
    mixedTransit: 'Bus + metro',
    cabLabel: 'Cab',
    autoLabel: 'Auto rickshaw',
    useLiveLocation: 'Use my live location',
    stopLiveLocation: 'Stop live location',
    locationOff: 'Location sharing is off.',
    locationWaiting: 'Waiting for your location…',
    locationUnavailable: 'Live location is not available in this browser.',
    locationDenied: 'Could not read location. Check browser permission and try again.',
    fareConfirm: 'Fare varies; confirm in your ride app.',
    fareUnavailable: 'Fare not provided',
    metroOrBus: 'Metro or bus?',
    metroBtn: 'Metro',
    busBtn: 'Bus',
    noMetroOnRoute: 'No metro on this route',
    couldNotConfirmTransit: 'Could not confirm transit options',
    mayBeAffected: 'May be affected',
    tryAgain: 'Try again',
    submit: 'Continue',
    needs: {
      city: 'Which city are you travelling in?',
      state: 'Which state is this city in?',
      origin: 'Where are you starting from?',
      destination: 'Where are you going?',
    },
    errors: {
      search_unavailable: 'Notice search is temporarily unavailable. Please try again.',
      audio_format: 'Could not read that audio. Please try again or type.',
      rate_limited: 'Too many requests. Please wait a minute and try again.',
      bad_request: 'Please check your commute details and try again.',
      network_error: 'Network error. Check your connection and try again.',
    },
    fixedLines: {
      checking: 'Checking, one moment.',
      no_notice: 'No notice found for your route.',
      more_alerts: '{n} more notices are on screen.',
      how_travel: 'How will you travel? Bus, metro, cab or auto?',
      confirm: '{origin} to {destination}, correct?',
      meter: 'Ask for the meter.',
    },
    about: 'RaahAI, a notice layer for commuters, built at Build with Gemini: Pune Metro Edition.',
  },
  hi: {
    subtitle: 'आपकी भाषा में आधिकारिक यात्रा सूचनाएँ',
    typeInstead: 'या लिखकर बताएँ',
    tripDescription: 'अपनी यात्रा बताएँ (वैकल्पिक)',
    micTapToSpeak: 'बोलकर रास्ता बताएँ',
    micTapToStop: 'सुन रहा हूँ... रोकने के लिए टैप करें',
    micHint: 'कहाँ से कहाँ जाना है बोलें (जैसे "पुणे में स्वारगेट से कात्रज")',
    confirmYes: 'हाँ',
    confirmEdit: 'बदलें',
    city: 'शहर',
    origin: 'कहाँ से',
    destination: 'कहाँ तक',
    mode: 'यात्रा का माध्यम',
    modes: { any: 'कोई भी', bus: 'बस', metro: 'मेट्रो', cab: 'कैब', auto: 'ऑटो' },
    go: 'सूचना जाँचें',
    checkingProgress: 'ट्रैफिक पुलिस, बस, मेट्रो की जाँच हो रही है...',
    checkedAt: '{time} पर जाँचा गया',
    savedResult: 'सहेजा गया परिणाम',
    updating: 'अपडेट हो रहा है...',
    refreshNow: 'अभी रीफ्रेश करें',
    confirmNotice: 'आधिकारिक सूचना से पुष्टि करें।',
    affectsYes: 'आपके मार्ग को प्रभावित करता है',
    affectsUnsure: 'प्रभावित कर सकता है',
    affectsNo: 'आपके मार्ग पर नहीं',
    whereLabel: 'कहाँ',
    whyLabel: 'क्यों',
    alternativeLabel: 'वैकल्पिक मार्ग',
    sourceLabel: 'स्रोत',
    publishedLabel: 'प्रकाशित',
    otherNotices: 'अन्य सूचनाएँ (आपके मार्ग पर नहीं)',
    noNotice: '{time} पर जाँचे गए स्रोतों में कोई सूचना नहीं मिली। इसका मतलब यह नहीं कि रास्ता साफ है।',
    openGmapsTraffic: 'Google Maps में खोलें (ट्रैफिक)',
    openGmapsTransit: 'Google Maps में खोलें (ट्रांजिट)',
    openUber: 'Uber खोलें',
    openOla: 'Ola खोलें',
    openPmpml: 'PMPML ऐप खोलें',
    openPuneMetro: 'पुणे मेट्रो WhatsApp',
    walkLabel: 'पैदल चलें',
    transitHeading: 'यात्रा विकल्प',
    optionLabel: 'विकल्प',
    mixedTransit: 'बस + मेट्रो',
    cabLabel: 'कैब',
    autoLabel: 'ऑटो',
    useLiveLocation: 'मेरी लाइव लोकेशन इस्तेमाल करें',
    stopLiveLocation: 'लाइव लोकेशन रोकें',
    locationOff: 'लोकेशन साझा करना बंद है।',
    locationWaiting: 'आपकी लोकेशन का इंतज़ार है…',
    locationUnavailable: 'इस ब्राउज़र में लाइव लोकेशन उपलब्ध नहीं है।',
    locationDenied: 'लोकेशन नहीं मिल सकी। ब्राउज़र अनुमति जाँचें।',
    fareConfirm: 'किराया बदल सकता है; राइड ऐप में पुष्टि करें।',
    fareUnavailable: 'किराया उपलब्ध नहीं',
    metroOrBus: 'मेट्रो या बस?',
    metroBtn: 'मेट्रो',
    busBtn: 'बस',
    noMetroOnRoute: 'इस मार्ग पर मेट्रो नहीं है',
    couldNotConfirmTransit: 'यात्रा विकल्पों की पुष्टि नहीं हो सकी',
    mayBeAffected: 'प्रभावित हो सकता है',
    tryAgain: 'फिर कोशिश करें',
    submit: 'आगे बढ़ें',
    needs: {
      city: 'आप किस शहर में यात्रा कर रहे हैं?',
      state: 'यह शहर किस राज्य में है?',
      origin: 'आप कहाँ से निकल रहे हैं?',
      destination: 'आप कहाँ जा रहे हैं?',
    },
    errors: {
      search_unavailable: 'सूचना खोज अभी उपलब्ध नहीं है। कृपया फिर कोशिश करें।',
      audio_format: 'ऑडियो समझ नहीं आया। कृपया फिर कोशिश करें या लिखें।',
      rate_limited: 'बहुत अधिक अनुरोध। कृपया एक मिनट बाद कोशिश करें।',
      bad_request: 'कृपया अपने यात्रा विवरण जाँचें और फिर कोशिश करें।',
      network_error: 'नेटवर्क त्रुटि। कनेक्शन जाँचें और फिर कोशिश करें।',
    },
    fixedLines: {
      checking: 'जाँच रहा हूँ, एक पल।',
      no_notice: 'इस रास्ते के लिए कोई सूचना नहीं मिली।',
      more_alerts: '{n} और सूचनाएँ स्क्रीन पर हैं।',
      how_travel: 'आप कैसे जाएँगे? बस, मेट्रो, कैब या ऑटो?',
      confirm: '{origin} से {destination}, सही है?',
      meter: 'मीटर से चलिए।',
    },
    about: 'RaahAI, यात्रियों के लिए एक सूचना लेयर, Build with Gemini: Pune Metro Edition में निर्मित।',
  },
  mr: {
    subtitle: 'तुमच्या भाषेत अधिकृत प्रवास सूचना',
    typeInstead: 'किंवा टाइप करा',
    tripDescription: 'तुमचा प्रवास सांगा (पर्यायी)',
    micTapToSpeak: 'बोलून प्रवास सांगा',
    micTapToStop: 'ऐकत आहे... थांबण्यासाठी टॅप करा',
    micHint: 'कोठून कोठे जायचे ते बोला (उदा. "पुण्यात स्वारगेटहून कात्रजला")',
    confirmYes: 'होय',
    confirmEdit: 'बदला',
    city: 'शहर',
    origin: 'कोठून',
    destination: 'कोठे',
    mode: 'प्रवासाचे साधन',
    modes: { any: 'कोणतेही', bus: 'बस', metro: 'मेट्रो', cab: 'कॅब', auto: 'ऑटो' },
    go: 'सूचना तपासा',
    checkingProgress: 'वाहतूक पोलीस, बस, मेट्रो तपासत आहे...',
    checkedAt: '{time} वाजता तपासले',
    savedResult: 'जतन केलेला निकाल',
    updating: 'अपडेट होत आहे...',
    refreshNow: 'आता रिफ्रेश करा',
    confirmNotice: 'अधिकृत सूचनेशी खात्री करा.',
    affectsYes: 'तुमच्या मार्गावर परिणाम होतो',
    affectsUnsure: 'परिणाम होऊ शकतो',
    affectsNo: 'तुमच्या मार्गावर नाही',
    whereLabel: 'कुठे',
    whyLabel: 'का',
    alternativeLabel: 'पर्यायी मार्ग',
    sourceLabel: 'स्रोत',
    publishedLabel: 'प्रसिद्ध',
    otherNotices: 'इतर सूचना (तुमच्या मार्गावर नाहीत)',
    noNotice: '{time} वाजता तपासलेल्या स्रोतांमध्ये कोणतीही सूचना सापडली नाही. याचा अर्थ रस्ता मोकळा आहे असा नाही.',
    openGmapsTraffic: 'Google Maps मध्ये उघडा (ट्रॅफिक)',
    openGmapsTransit: 'Google Maps मध्ये उघडा (ट्रांझिट)',
    openUber: 'Uber उघडा',
    openOla: 'Ola उघडा',
    openPmpml: 'PMPML अ‍ॅप उघडा',
    openPuneMetro: 'पुणे मेट्रो WhatsApp',
    walkLabel: 'चालत जा',
    transitHeading: 'प्रवास पर्याय',
    optionLabel: 'पर्याय',
    mixedTransit: 'बस + मेट्रो',
    cabLabel: 'कॅब',
    autoLabel: 'रिक्षा',
    useLiveLocation: 'माझे लाइव्ह लोकेशन वापरा',
    stopLiveLocation: 'लाइव्ह लोकेशन थांबवा',
    locationOff: 'लोकेशन शेअरिंग बंद आहे.',
    locationWaiting: 'तुमच्या लोकेशनची वाट पाहत आहे…',
    locationUnavailable: 'या ब्राउझरमध्ये लाइव्ह लोकेशन उपलब्ध नाही.',
    locationDenied: 'लोकेशन मिळाले नाही. ब्राउझर परवानगी तपासा.',
    fareConfirm: 'भाडे बदलू शकते; राइड अॅपमध्ये खात्री करा.',
    fareUnavailable: 'भाडे दिलेले नाही',
    metroOrBus: 'मेट्रो की बस?',
    metroBtn: 'मेट्रो',
    busBtn: 'बस',
    noMetroOnRoute: 'या मार्गावर मेट्रो नाही',
    couldNotConfirmTransit: 'प्रवास पर्यायांची खात्री करता आली नाही',
    mayBeAffected: 'परिणाम होऊ शकतो',
    tryAgain: 'पुन्हा प्रयत्न करा',
    submit: 'पुढे जा',
    needs: {
      city: 'तुम्ही कोणत्या शहरात प्रवास करत आहात?',
      state: 'हे शहर कोणत्या राज्यात आहे?',
      origin: 'तुम्ही कोठून निघत आहात?',
      destination: 'तुम्ही कोठे जात आहात?',
    },
    errors: {
      search_unavailable: 'सूचना शोध सध्या उपलब्ध नाही. कृपया पुन्हा प्रयत्न करा.',
      audio_format: 'ऑडिओ वाचता आला नाही. कृपया पुन्हा प्रयत्न करा किंवा टाइप करा.',
      rate_limited: 'खूप जास्त विनंत्या. कृपया एक मिनिट थांबून पुन्हा प्रयत्न करा.',
      bad_request: 'कृपया तुमचा प्रवास तपशील तपासा आणि पुन्हा प्रयत्न करा.',
      network_error: 'नेटवर्क त्रुटी. कनेक्शन तपासा आणि पुन्हा प्रयत्न करा.',
    },
    fixedLines: {
      checking: 'तपासत आहे, एक क्षण.',
      no_notice: 'या मार्गासाठी कोणतीही सूचना सापडली नाही.',
      more_alerts: 'आणखी {n} सूचना स्क्रीनवर आहेत.',
      how_travel: 'तुम्ही कसे जाणार? बस, मेट्रो, कॅब की ऑटो?',
      confirm: '{origin} ते {destination}, बरोबर?',
      meter: 'मीटरने चला.',
    },
    about: 'RaahAI, प्रवाशांसाठी एक सूचना स्तर, Build with Gemini: Pune Metro Edition मध्ये तयार केलेले.',
  },
};

// 1-frame silent WAV data URI for iPhone Safari audio unlock
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

function safeStorageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors
  }
}

const state = {
  lang: 'en',
  mode: '',
  lastCommute: null,
  lastAlerts: [],
  lastTransit: null,
  lastCheckedAt: null,
  staleTimer: null,
  pendingNeedsField: null,
  audioUnlocked: false,
  recorder: null,
  recordingChunks: [],
  recordingTimer: null,
  pendingUnderstood: null,
  locationWatchId: null,
  liveOriginLatLng: null,
  lastLiveRouteAt: 0,
  lastLiveRoutePoint: null,
};

if (!STRINGS[state.lang]) state.lang = 'en';

const els = {
  audio: document.getElementById('raahai-audio'),
  spokenBanner: document.getElementById('spoken-banner'),
  spokenBannerText: document.getElementById('spoken-banner-text'),
  micBtn: document.getElementById('mic-btn'),
  micBtnLabel: document.getElementById('mic-btn-label'),
  micHint: document.getElementById('mic-hint'),
  confirmCard: document.getElementById('confirm-card'),
  confirmRouteText: document.getElementById('confirm-route-text'),
  confirmYesBtn: document.getElementById('confirm-yes-btn'),
  confirmEditBtn: document.getElementById('confirm-edit-btn'),
  subtitle: document.getElementById('app-subtitle'),
  manualFormDetails: document.getElementById('manual-form-details'),
  typeInsteadSummary: document.getElementById('type-instead-summary'),
  form: document.getElementById('commute-form'),
  cityInput: document.getElementById('city-input'),
  originInput: document.getElementById('origin-input'),
  destinationInput: document.getElementById('destination-input'),
  labelCity: document.getElementById('label-city'),
  labelTripDescription: document.getElementById('label-trip-description'),
  tripDescription: document.getElementById('trip-description'),
  labelOrigin: document.getElementById('label-origin'),
  labelDestination: document.getElementById('label-destination'),
  labelMode: document.getElementById('label-mode'),
  modeBtns: document.querySelectorAll('.mode-btn'),
  goBtn: document.getElementById('go-btn'),
  needsSection: document.getElementById('needs-section'),
  needsPrompt: document.getElementById('needs-prompt'),
  needsOptions: document.getElementById('needs-options'),
  needsInput: document.getElementById('needs-input'),
  needsSubmitBtn: document.getElementById('needs-submit-btn'),
  loadingSection: document.getElementById('loading-section'),
  loadingText: document.getElementById('loading-text'),
  errorSection: document.getElementById('error-section'),
  errorText: document.getElementById('error-text'),
  retryBtn: document.getElementById('retry-btn'),
  resultsSection: document.getElementById('results-section'),
  checkedAtText: document.getElementById('checked-at-text'),
  cacheBadge: document.getElementById('cache-badge'),
  confirmBanner: document.getElementById('confirm-notice-banner'),
  refreshBtn: document.getElementById('refresh-btn'),
  alertsList: document.getElementById('alerts-list'),
  noNoticeCard: document.getElementById('no-notice-card'),
  noNoticeText: document.getElementById('no-notice-text'),
  gmapsTrafficBtn: document.getElementById('gmaps-traffic-btn'),
  noNoticeRefreshBtn: document.getElementById('no-notice-refresh-btn'),
  otherNoticesDetails: document.getElementById('other-notices-details'),
  otherNoticesSummary: document.getElementById('other-notices-summary'),
  otherNoticesList: document.getElementById('other-notices-list'),
  transitSection: document.getElementById('transit-section'),
  transitHeading: document.getElementById('transit-heading'),
  metroChoiceCard: document.getElementById('metro-choice-card'),
  metroChoiceText: document.getElementById('metro-choice-text'),
  chooseMetroBtn: document.getElementById('choose-metro-btn'),
  chooseBusBtn: document.getElementById('choose-bus-btn'),
  transitStatusNote: document.getElementById('transit-status-note'),
  transitOptionsList: document.getElementById('transit-options-list'),
  transitEmptyCard: document.getElementById('transit-empty-card'),
  transitEmptyText: document.getElementById('transit-empty-text'),
  gmapsTransitFallbackBtn: document.getElementById('gmaps-transit-fallback-btn'),
  modeCard: document.getElementById('mode-card'),
  locationToggle: document.getElementById('location-toggle'),
  locationStatus: document.getElementById('location-status'),
  aboutLine: document.getElementById('about-line'),
};

function t() {
  return STRINGS[state.lang] || STRINGS.en;
}

function unlockAudioOnce() {
  if (state.audioUnlocked) return;
  state.audioUnlocked = true;
  try {
    els.audio.src = SILENT_WAV_DATA_URI;
    els.audio.play().catch(() => {});
  } catch {
    // Ignore unlock errors
  }
}
document.addEventListener('touchstart', unlockAudioOnce, { once: true, passive: true });
document.addEventListener('click', unlockAudioOnce, { once: true });

function showSpokenText(text) {
  if (!text) return;
  els.spokenBannerText.textContent = text;
  els.spokenBanner.classList.remove('hidden');
}

async function playAudioBlob(blob) {
  const url = URL.createObjectURL(blob);
  try {
    els.audio.src = url;
    await els.audio.play();
    await new Promise((resolve) => {
      const done = () => {
        els.audio.removeEventListener('ended', done);
        els.audio.removeEventListener('error', done);
        resolve();
      };
      els.audio.addEventListener('ended', done);
      els.audio.addEventListener('error', done);
    });
  } catch {
    // Playback failed; text is already shown
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function speakText(text) {
  if (!text) return;
  showSpokenText(text);
  try {
    const res = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, language: state.lang }),
    });
    if (!res.ok) return;
    const blob = await res.blob();
    await playAudioBlob(blob);
  } catch {
    // Ignore TTS failure, text is shown
  }
}

async function playFixedLine(key, n = 1) {
  const s = t();
  let text = s.fixedLines[key] || '';
  if (key === 'more_alerts') {
    text = text.replace('{n}', String(n));
  }
  showSpokenText(text);
  try {
    const qs = new URLSearchParams({ key, language: state.lang });
    if (key === 'more_alerts') qs.set('n', String(n));
    const res = await fetch(`/api/line?${qs.toString()}`);
    if (!res.ok) return;
    const blob = await res.blob();
    await playAudioBlob(blob);
  } catch {
    // Ignore line audio failure
  }
}

function formatDeviceTime(isoOrNow) {
  const d = isoOrNow ? new Date(isoOrNow) : new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function applyStrings() {
  const s = t();
  document.documentElement.lang = state.lang;
  els.subtitle.textContent = s.subtitle;
  if (els.typeInsteadSummary) els.typeInsteadSummary.textContent = s.typeInstead;
  els.micBtnLabel.textContent = state.recorder ? s.micTapToStop : s.micTapToSpeak;
  els.micHint.textContent = s.micHint;
  els.confirmYesBtn.textContent = s.confirmYes;
  els.confirmEditBtn.textContent = s.confirmEdit;
  els.labelCity.textContent = s.city;
  els.labelTripDescription.textContent = s.tripDescription;
  els.labelOrigin.textContent = s.origin;
  els.labelDestination.textContent = s.destination;
  els.labelMode.textContent = s.mode;
  els.goBtn.textContent = s.go;
  els.tripDescription.placeholder = s.micHint;
  els.loadingText.textContent = s.checkingProgress;
  els.confirmBanner.textContent = s.confirmNotice;
  els.refreshBtn.textContent = s.refreshNow;
  els.noNoticeRefreshBtn.textContent = s.refreshNow;
  els.gmapsTrafficBtn.textContent = s.openGmapsTraffic;
  els.gmapsTransitFallbackBtn.textContent = s.openGmapsTransit;
  els.transitHeading.textContent = s.transitHeading;
  els.locationToggle.textContent = state.locationWatchId === null ? s.useLiveLocation : s.stopLiveLocation;
  if (state.locationWatchId === null) els.locationStatus.textContent = s.locationOff;
  els.metroChoiceText.textContent = s.metroOrBus;
  els.chooseMetroBtn.textContent = s.metroBtn;
  els.chooseBusBtn.textContent = s.busBtn;
  els.transitEmptyText.textContent = s.couldNotConfirmTransit;
  els.retryBtn.textContent = s.tryAgain;
  els.needsSubmitBtn.textContent = s.submit;
  els.otherNoticesSummary.textContent = s.otherNotices;
  els.aboutLine.textContent = s.about;

  els.modeBtns.forEach((btn) => {
    const key = btn.dataset.mode || 'any';
    btn.textContent = s.modes[key];
  });
}

function hideStatusSections() {
  els.needsSection.classList.add('hidden');
  els.loadingSection.classList.add('hidden');
  els.errorSection.classList.add('hidden');
  els.confirmCard.classList.add('hidden');
}

function showError(code) {
  hideStatusSections();
  els.resultsSection.classList.add('hidden');
  const s = t();
  els.errorText.textContent = s.errors[code] || s.errors.network_error;
  els.errorSection.classList.remove('hidden');
}

function fillCommuteForm(understood) {
  if (!understood) return;
  if (understood.city) els.cityInput.value = understood.city;
  if (understood.origin) els.originInput.value = understood.origin;
  if (understood.destination) els.destinationInput.value = understood.destination;
  if (['bus', 'metro', 'cab', 'auto'].includes(understood.mode)) {
    state.mode = understood.mode;
    els.modeBtns.forEach((button) => {
      button.classList.toggle('active', button.dataset.mode === state.mode);
    });
  }
}

function buildGoogleMapsUrl(origin, destination, city, travelmode) {
  const o = encodeURIComponent(`${origin}, ${city}`);
  const d = encodeURIComponent(`${destination}, ${city}`);
  return `https://www.google.com/maps/dir/?api=1&origin=${o}&destination=${d}&travelmode=${travelmode}`;
}

function isPune(city) {
  return String(city || '').trim().toLowerCase().includes('pune');
}

function isAndroid() {
  return /Android/i.test(navigator.userAgent || '');
}

function renderAlertCard(alert) {
  const s = t();
  const card = document.createElement('article');
  card.className = 'card alert-card';

  const top = document.createElement('div');
  top.className = 'alert-top';

  const badge = document.createElement('span');
  if (alert.affects_you === 'yes') {
    badge.className = 'badge badge-yes';
    badge.textContent = s.affectsYes;
  } else if (alert.affects_you === 'unsure') {
    badge.className = 'badge badge-unsure';
    badge.textContent = s.affectsUnsure;
  } else {
    badge.className = 'badge badge-neutral';
    badge.textContent = s.affectsNo;
  }
  top.appendChild(badge);

  if (alert.spoken) {
    const spkBtn = document.createElement('button');
    spkBtn.type = 'button';
    spkBtn.className = 'speaker-btn';
    spkBtn.textContent = '🔊';
    spkBtn.setAttribute('aria-label', 'Play spoken alert');
    spkBtn.addEventListener('click', () => speakText(alert.spoken));
    top.appendChild(spkBtn);
  }
  card.appendChild(top);

  const title = document.createElement('h3');
  title.textContent = alert.title;
  card.appendChild(title);

  if (alert.what_changed) {
    const what = document.createElement('p');
    what.textContent = alert.what_changed;
    card.appendChild(what);
  }

  if (Array.isArray(alert.where) && alert.where.length > 0) {
    const where = document.createElement('p');
    where.textContent = `${s.whereLabel}: ${alert.where.join(', ')}`;
    card.appendChild(where);
  }

  if (alert.why) {
    const why = document.createElement('p');
    why.textContent = `${s.whyLabel}: ${alert.why}`;
    card.appendChild(why);
  }

  if (alert.alternative) {
    const alt = document.createElement('p');
    alt.textContent = `${s.alternativeLabel}: ${alert.alternative}`;
    card.appendChild(alt);
  }

  const meta = document.createElement('div');
  meta.className = 'alert-meta';

  if (alert.source_url) {
    const link = document.createElement('a');
    link.href = alert.source_url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = alert.source_name || s.sourceLabel;
    meta.appendChild(link);
  } else if (alert.source_name) {
    const span = document.createElement('span');
    span.textContent = `${s.sourceLabel}: ${alert.source_name}`;
    meta.appendChild(span);
  }

  if (alert.published) {
    const pub = document.createElement('span');
    const pubDate = new Date(alert.published);
    pub.textContent = `${s.publishedLabel}: ${
      Number.isNaN(pubDate.getTime()) ? alert.published : pubDate.toLocaleDateString()
    }`;
    meta.appendChild(pub);
  }

  card.appendChild(meta);
  return card;
}

function renderModeCard(modeType, option, commute) {
  const s = t();
  els.modeCard.innerHTML = '';
  const relevant = (state.lastAlerts || []).filter(
    (a) =>
      (a.affects_you === 'yes' || a.affects_you === 'unsure') &&
      (Array.isArray(a.modes) && (a.modes.includes(modeType) || a.modes.includes('road')))
  );

  relevant.slice(0, 2).forEach((a) => {
    const p = document.createElement('p');
    p.textContent = `${a.title} (${a.source_name})`;
    els.modeCard.appendChild(p);
  });

  if (modeType === 'cab' || modeType === 'auto') {
    const o = option?.origin_latlng;
    const d = option?.destination_latlng;
    const uberUrl =
      o && d
        ? `https://m.uber.com/ul/?action=setPickup&pickup[latitude]=${o.lat}&pickup[longitude]=${o.lng}&dropoff[latitude]=${d.lat}&dropoff[longitude]=${d.lng}`
        : 'https://m.uber.com/ul/';

    const uberBtn = document.createElement('a');
    uberBtn.href = uberUrl;
    uberBtn.target = '_blank';
    uberBtn.rel = 'noopener noreferrer';
    uberBtn.className = 'primary-btn link-btn';
    uberBtn.textContent = s.openUber;
    els.modeCard.appendChild(uberBtn);

    if (o && d) {
      const olaBtn = document.createElement('a');
      olaBtn.href = `https://book.olacabs.com/?lat=${o.lat}&lng=${o.lng}&drop_lat=${d.lat}&drop_lng=${d.lng}&dsw=yes`;
      olaBtn.target = '_blank';
      olaBtn.rel = 'noopener noreferrer';
      olaBtn.className = 'secondary-btn link-btn';
      olaBtn.style.marginTop = '8px';
      olaBtn.textContent = s.openOla;
      els.modeCard.appendChild(olaBtn);
    }
    els.modeCard.classList.remove('hidden');
    return;
  }

  // Bus or Metro
  const btn = document.createElement('a');
  btn.target = '_blank';
  btn.rel = 'noopener noreferrer';
  btn.className = 'primary-btn link-btn';

  if (isPune(commute.city) && modeType === 'metro') {
    btn.href = 'https://wa.me/9420101990';
    btn.textContent = s.openPuneMetro;
  } else if (isPune(commute.city) && modeType === 'bus' && isAndroid()) {
    const playStoreUrl = 'https://play.google.com/store/apps/details?id=in.chartr.pmpml';
    btn.removeAttribute('target');
    btn.href = `android-app://in.chartr.pmpml/#Intent;S.browser_fallback_url=${encodeURIComponent(playStoreUrl)};end`;
    btn.textContent = s.openPmpml;
  } else {
    btn.href = buildGoogleMapsUrl(commute.origin, commute.destination, commute.city, 'transit');
    btn.textContent = s.openGmapsTransit;
  }

  els.modeCard.appendChild(btn);
  els.modeCard.classList.remove('hidden');
}

function renderTransitOptions(data, commute, filterMetro = null) {
  const s = t();
  els.transitSection.classList.remove('hidden');
  els.metroChoiceCard.classList.add('hidden');
  els.transitStatusNote.classList.add('hidden');
  els.transitEmptyCard.classList.add('hidden');
  els.modeCard.classList.add('hidden');
  els.transitOptionsList.innerHTML = '';

  const options = Array.isArray(data?.options) ? data.options : [];
  const drive = data?.drive || null;

  // Show individually named cab and auto choices with the same live drive time.
  if (drive && drive.duration_text) {
    for (const [mode, label, icon] of [
      ['cab', s.cabLabel, '🚕'],
      ['auto', s.autoLabel, '🛺'],
    ]) {
      const roadSummary = document.createElement('div');
      roadSummary.className = 'card transit-option';
      const hdr = document.createElement('div');
      hdr.className = 'transit-option-header';
      hdr.textContent = `${icon} ${label} • ${drive.duration_text}${
        drive.distance_text ? ` (${drive.distance_text})` : ''
      }`;
      roadSummary.appendChild(hdr);
      const fare = document.createElement('p');
      fare.className = 'transit-fare-note';
      fare.textContent = s.fareConfirm;
      roadSummary.appendChild(fare);
      roadSummary.addEventListener('click', () => {
        renderModeCard(
          mode,
          { origin_latlng: drive.origin_latlng, destination_latlng: drive.destination_latlng },
          commute
        );
      });
      els.transitOptionsList.appendChild(roadSummary);
    }
  }

  if (options.length === 0) {
    els.gmapsTransitFallbackBtn.href = buildGoogleMapsUrl(
      commute.origin,
      commute.destination,
      commute.city,
      'transit'
    );
    els.transitEmptyCard.classList.remove('hidden');
    if (commute.mode) {
      renderModeCard(
        commute.mode,
        drive ? { origin_latlng: drive.origin_latlng, destination_latlng: drive.destination_latlng } : null,
        commute
      );
    }
    return;
  }

  const anyMetro = options.some((o) => o.has_metro);

  if (anyMetro && !commute.mode && filterMetro === null) {
    els.metroChoiceCard.classList.remove('hidden');
    playFixedLine('how_travel');
  } else if (!anyMetro) {
    els.transitStatusNote.textContent = s.noMetroOnRoute;
    els.transitStatusNote.classList.remove('hidden');
  }

  // Always show all transit options with time and fare
  const listToRender = options;

  listToRender.forEach((opt, index) => {
    const card = document.createElement('div');
    card.className = 'card transit-option';

    const modeTypes = new Set((opt.steps || []).map((step) => step.mode).filter((mode) => mode !== 'walk'));
    const optionMode = modeTypes.has('metro') && modeTypes.has('bus')
      ? s.mixedTransit
      : opt.has_metro
        ? s.modes.metro
        : s.modes.bus;
    const name = document.createElement('div');
    name.className = 'transit-option-name';
    name.textContent = `${optionMode} ${s.optionLabel} ${index + 1}`;
    card.appendChild(name);

    const hdr = document.createElement('div');
    hdr.className = 'transit-option-header';
    hdr.textContent = `${opt.duration_text || ''} • ${opt.fare_text || s.fareUnavailable}`;
    card.appendChild(hdr);

    if (opt.notice_checked && opt.notice_status === 'may_be_affected') {
      const badge = document.createElement('span');
      badge.className = 'badge badge-unsure';
      badge.textContent = s.mayBeAffected;
      card.appendChild(badge);

      if (opt.notice_title) {
        const np = document.createElement('p');
        np.textContent = opt.notice_title;
        if (opt.notice_source_url) {
          const link = document.createElement('a');
          link.href = opt.notice_source_url;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = ` (${s.sourceLabel})`;
          np.appendChild(link);
        }
        card.appendChild(np);
      }
    }

    // Collapse consecutive walk steps into one clean animated walk step
    const collapsedSteps = [];
    for (const step of opt.steps || []) {
      const prev = collapsedSteps[collapsedSteps.length - 1];
      if (step.mode === 'walk' && prev?.mode === 'walk') {
        continue;
      }
      collapsedSteps.push(step);
    }

    collapsedSteps.forEach((step) => {
      const st = document.createElement('div');
      if (step.mode === 'walk') {
        st.className = 'transit-step transit-step-walk';
        const icon = document.createElement('span');
        icon.className = 'walk-icon';
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = '🚶';
        st.appendChild(icon);
        const label = document.createTextNode(
          `${s.walkLabel}${step.from_stop ? ` → ${step.from_stop}` : ''}`
        );
        st.appendChild(label);
      } else {
        st.className = 'transit-step transit-step-ride';
        const badge = document.createElement('span');
        badge.className = 'step-badge';
        const line = step.line_short_name || step.line_name || step.mode.toUpperCase();
        const modeIcon = step.mode === 'metro' ? '🚇' : step.mode === 'train' ? '🚆' : '🚌';
        badge.textContent = `${modeIcon} ${line}`;
        st.appendChild(badge);

        const stops = [step.from_stop, step.to_stop].filter(Boolean).join(' → ');
        const times =
          step.departure_text && step.arrival_text
            ? ` • ${step.departure_text}–${step.arrival_text}`
            : step.departure_text
              ? ` • ${step.departure_text}`
              : '';
        const info = document.createTextNode(
          `${stops}${step.headsign ? ` (${step.headsign})` : ''}${times}`
        );
        st.appendChild(info);
      }
      card.appendChild(st);
    });

    card.addEventListener('click', () => {
      const m = opt.has_metro ? 'metro' : 'bus';
      renderModeCard(m, opt, commute);
    });

    els.transitOptionsList.appendChild(card);
  });

  if (commute.mode) {
    renderModeCard(commute.mode, listToRender[0] || options[0], commute);
  }
}

async function fetchTransit(commute, originLatLng = null) {
  try {
    const res = await fetch('/api/transit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        city: commute.city,
        origin: commute.origin,
        destination: commute.destination,
        language: state.lang,
        originLatLng,
      }),
    });
    const data = await res.json();
    state.lastTransit = data;
    renderTransitOptions(data, commute);
    if (commute.mode === 'cab' || commute.mode === 'auto') {
      renderModeCard(commute.mode, data?.options?.[0], commute);
    }
  } catch {
    renderTransitOptions({ options: [] }, commute);
  }
}

function enableLiveLocation() {
  if (!navigator.geolocation) {
    els.locationStatus.textContent = t().locationUnavailable;
    return;
  }
  els.locationToggle.textContent = t().stopLiveLocation;
  els.locationStatus.textContent = t().locationWaiting;
  state.locationWatchId = navigator.geolocation.watchPosition((position) => {
    const point = { lat: position.coords.latitude, lng: position.coords.longitude };
    state.liveOriginLatLng = point;
    const accuracy = Math.round(position.coords.accuracy || 0);
    els.locationStatus.textContent = `${t().stopLiveLocation} · accuracy about ${accuracy} m · updated ${formatDeviceTime(new Date())}`;
    const now = Date.now();
    const previous = state.lastLiveRoutePoint;
    const movedEnough = !previous || Math.hypot(point.lat - previous.lat, point.lng - previous.lng) > 0.0015;
    if (state.lastCommute && now - state.lastLiveRouteAt > 25000 && movedEnough) {
      state.lastLiveRouteAt = now;
      state.lastLiveRoutePoint = point;
      fetchTransit(state.lastCommute, point);
    }
  }, () => {
    els.locationStatus.textContent = t().locationDenied;
    disableLiveLocation();
  }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 15000 });
}

function disableLiveLocation() {
  if (state.locationWatchId !== null) navigator.geolocation?.clearWatch(state.locationWatchId);
  state.locationWatchId = null;
  state.liveOriginLatLng = null;
  state.lastLiveRoutePoint = null;
  els.locationToggle.textContent = t().useLiveLocation;
  els.locationStatus.textContent = t().locationOff;
}

async function speakResultsSummary(alerts) {
  const relevant = (alerts || []).filter(
    (a) => a.affects_you === 'yes' || a.affects_you === 'unsure'
  );
  if (relevant.length === 0) {
    await playFixedLine('no_notice');
    return;
  }
  const firstYes = relevant.find((a) => a.affects_you === 'yes') || relevant[0];
  if (firstYes?.spoken) {
    await speakText(firstYes.spoken);
  }
  const remaining = Math.min(8, relevant.length - 1);
  if (remaining >= 1) {
    await playFixedLine('more_alerts', remaining);
  }
}

function renderResults(data, commute, shouldSpeak = false) {
  hideStatusSections();
  const s = t();
  const timeStr = formatDeviceTime(new Date());

  els.checkedAtText.textContent = s.checkedAt.replace('{time}', timeStr);
  state.lastCheckedAt = data.checked_at;
  state.lastAlerts = Array.isArray(data.alerts) ? data.alerts : [];

  if (data.stale) {
    els.cacheBadge.textContent = s.updating;
    els.cacheBadge.classList.remove('hidden');
  } else if (data.cached) {
    els.cacheBadge.textContent = s.savedResult;
    els.cacheBadge.classList.remove('hidden');
  } else {
    els.cacheBadge.classList.add('hidden');
  }

  els.alertsList.innerHTML = '';
  els.otherNoticesList.innerHTML = '';

  const relevant = state.lastAlerts.filter(
    (a) => a.affects_you === 'yes' || a.affects_you === 'unsure'
  );
  const other = state.lastAlerts.filter((a) => a.affects_you === 'no');

  if (relevant.length === 0) {
    els.noNoticeText.textContent = s.noNotice.replace('{time}', timeStr);
    els.gmapsTrafficBtn.href = buildGoogleMapsUrl(
      commute.origin,
      commute.destination,
      commute.city,
      'driving'
    );
    els.noNoticeCard.classList.remove('hidden');
  } else {
    els.noNoticeCard.classList.add('hidden');
    relevant.forEach((a) => els.alertsList.appendChild(renderAlertCard(a)));
  }

  if (other.length > 0) {
    other.forEach((a) => els.otherNoticesList.appendChild(renderAlertCard(a)));
    els.otherNoticesDetails.classList.remove('hidden');
  } else {
    els.otherNoticesDetails.classList.add('hidden');
  }

  els.resultsSection.classList.remove('hidden');

  if (shouldSpeak) {
    speakResultsSummary(state.lastAlerts);
  }

  if (state.staleTimer) {
    clearTimeout(state.staleTimer);
    state.staleTimer = null;
  }
  if (data.stale) {
    state.staleTimer = setTimeout(() => {
      runAsk(commute, false, true, false);
    }, 25000);
  }
}

async function runAsk(commute, refresh = false, isStalePoll = false, shouldSpeak = false) {
  if (!isStalePoll) {
    hideStatusSections();
    els.alertsList.innerHTML = '';
    els.noNoticeCard.classList.add('hidden');
    els.otherNoticesDetails.classList.add('hidden');
    els.resultsSection.classList.remove('hidden');
    els.loadingSection.classList.remove('hidden');
    // Fetch transit options immediately in parallel so they show in <1s
    fetchTransit(commute, state.liveOriginLatLng);
  }

  try {
    const res = await fetch('/api/ask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        city: commute.city,
        origin: commute.origin,
        destination: commute.destination,
        mode: commute.mode || null,
        language: state.lang,
        refresh,
      }),
    });

    const data = await res.json();
    if (!res.ok || data.error) {
      if (!isStalePoll) showError(data.error || 'search_unavailable');
      return;
    }

    if (isStalePoll && data.checked_at === state.lastCheckedAt) {
      return;
    }
    renderResults(data, commute, shouldSpeak);
  } catch {
    if (!isStalePoll) showError('network_error');
  }
}

function showNeeds(data) {
  hideStatusSections();
  const s = t();
  state.pendingNeedsField = data.needs;
  els.needsPrompt.textContent = s.needs[data.needs] || s.needs.origin;
  els.needsOptions.innerHTML = '';
  els.needsInput.value = '';

  if (Array.isArray(data.options) && data.options.length > 0) {
    data.options.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'secondary-btn';
      btn.textContent = opt;
      btn.addEventListener('click', () => applyNeedsAnswer(opt));
      els.needsOptions.appendChild(btn);
    });
  }

  els.needsSection.classList.remove('hidden');
}

function applyNeedsAnswer(value) {
  const val = value.trim();
  if (!val) return;
  if (state.pendingNeedsField === 'city') els.cityInput.value = val;
  if (state.pendingNeedsField === 'origin') els.originInput.value = val;
  if (state.pendingNeedsField === 'destination') els.destinationInput.value = val;
  if (state.pendingNeedsField === 'state') {
    els.cityInput.value = `${els.cityInput.value.trim()}, ${val}`.replace(/^,\s*/, '');
  }
  state.pendingNeedsField = null;
  els.needsSection.classList.add('hidden');

  const city = els.cityInput.value.trim();
  const origin = els.originInput.value.trim();
  const destination = els.destinationInput.value.trim();

  if (!origin) {
    showNeeds({ needs: 'origin' });
    return;
  }
  if (!destination) {
    showNeeds({ needs: 'destination' });
    return;
  }
  if (!city) {
    showNeeds({ needs: 'city' });
    return;
  }

  const commute = { city, origin, destination, mode: state.mode || null };
  state.lastCommute = commute;
  safeStorageSet('raahai_commute', JSON.stringify(commute));
  runAsk(commute, false, false, true);
}

async function handleSubmit() {
  const city = els.cityInput.value.trim();
  const origin = els.originInput.value.trim();
  const destination = els.destinationInput.value.trim();
  const mode = state.mode || null;
  const tripDescription = els.tripDescription.value.trim();

  safeStorageSet('raahai_commute', JSON.stringify({ city, origin, destination, mode }));

  if (tripDescription || !city || !origin || !destination) {
    const combined = tripDescription
      ? [
          tripDescription,
          origin ? `Starting from: ${origin}` : '',
          destination ? `Going to: ${destination}` : '',
          city ? `City: ${city}` : '',
        ].filter(Boolean).join('. ')
      : [origin, destination ? `to ${destination}` : '', city ? `in ${city}` : '']
          .filter(Boolean)
          .join(' ')
          .trim();

    if (!combined) {
      showNeeds({ needs: !city ? 'city' : !origin ? 'origin' : 'destination' });
      return;
    }

    hideStatusSections();
    els.resultsSection.classList.add('hidden');
    els.loadingSection.classList.remove('hidden');

    try {
      const res = await fetch('/api/understand', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: combined, language: state.lang }),
      });
      const data = await res.json();
      if (!res.ok || data.error) {
        showError(data.error || 'bad_request');
        return;
      }
      if (data.needs) {
        fillCommuteForm(data.understood);
        showNeeds(data);
        return;
      }
      const u = data.understood;
      fillCommuteForm(u);
      els.cityInput.value = u.city || city;
      els.originInput.value = u.origin || origin;
      els.destinationInput.value = u.destination || destination;
      els.tripDescription.value = '';
      const commute = {
        city: els.cityInput.value.trim(),
        origin: els.originInput.value.trim(),
        destination: els.destinationInput.value.trim(),
        mode: u.mode || mode,
      };
      if (commute.mode && commute.mode !== state.mode) {
        state.mode = commute.mode;
        els.modeBtns.forEach((button) => {
          button.classList.toggle('active', button.dataset.mode === state.mode);
        });
      }
      state.lastCommute = commute;
      safeStorageSet('raahai_commute', JSON.stringify(commute));
      await runAsk(commute, false, false, false);
    } catch {
      showError('network_error');
    }
    return;
  }

  const commute = { city, origin, destination, mode };
  state.lastCommute = commute;
  await runAsk(commute, false, false, false);
}

// Voice recording (Stage B2)
async function toggleMic() {
  if (state.recorder) {
    clearTimeout(state.recordingTimer);
    state.recorder.stop();
    return;
  }

  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
    showError('audio_format');
    return;
  }

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    hideStatusSections();
    const recorder = new MediaRecorder(stream);
    state.recorder = recorder;
    state.recordingChunks = [];
    els.micBtn.classList.add('recording');
    els.micBtnLabel.textContent = t().micTapToStop;

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) state.recordingChunks.push(e.data);
    };

    recorder.onstop = async () => {
      stream.getTracks().forEach((tr) => tr.stop());
      const mime = recorder.mimeType || 'audio/webm';
      const blob = new Blob(state.recordingChunks, { type: mime });
      state.recorder = null;
      els.micBtn.classList.remove('recording');
      els.micBtnLabel.textContent = t().micTapToSpeak;

      const reader = new FileReader();
      reader.onloadend = async () => {
        const dataUrl = String(reader.result || '');
        const base64 = dataUrl.split(',')[1] || '';
        if (!base64) {
          showError('audio_format');
          return;
        }
        hideStatusSections();
        els.resultsSection.classList.add('hidden');
        els.loadingSection.classList.remove('hidden');

        try {
          const res = await fetch('/api/understand', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              audio_base64: base64,
              audio_mime: mime,
              language: state.lang,
            }),
          });
          const data = await res.json();
          if (!res.ok || data.error) {
            showError(data.error || 'audio_format');
            return;
          }
          if (data.understood?.language && STRINGS[data.understood.language]) {
            state.lang = data.understood.language;
            applyStrings();
          }
          const prevCity = els.cityInput.value.trim();
          fillCommuteForm(data.understood);
          if (data.needs === 'city' && prevCity && data.understood?.origin && data.understood?.destination) {
            els.cityInput.value = prevCity;
            data.needs = null;
            data.understood.city = prevCity;
          }
          if (data.needs) {
            showNeeds(data);
            return;
          }
          const u = data.understood;
          state.pendingUnderstood = u;
          hideStatusSections();
          const confirmLine = t()
            .fixedLines.confirm.replace('{origin}', u.origin_local || u.origin)
            .replace('{destination}', u.destination_local || u.destination);
          els.confirmRouteText.textContent = confirmLine;
          els.confirmCard.classList.remove('hidden');
          speakText(confirmLine);
        } catch {
          showError('network_error');
        }
      };
      reader.readAsDataURL(blob);
    };

    recorder.start();
    state.recordingTimer = setTimeout(() => {
      if (state.recorder) state.recorder.stop();
    }, 20000);
  } catch {
    state.recorder = null;
    els.micBtn.classList.remove('recording');
    els.micBtnLabel.textContent = t().micTapToSpeak;
    showError('audio_format');
  }
}

// Event listeners
els.micBtn.addEventListener('click', toggleMic);

els.locationToggle.addEventListener('click', () => {
  if (state.locationWatchId !== null) disableLiveLocation();
  else enableLiveLocation();
});

els.confirmYesBtn.addEventListener('click', () => {
  const u = state.pendingUnderstood;
  if (!u) return;
  const commute = {
    city: u.city,
    origin: u.origin,
    destination: u.destination,
    mode: u.mode || state.mode || null,
  };
  state.lastCommute = commute;
  safeStorageSet('raahai_commute', JSON.stringify(commute));
  els.confirmCard.classList.add('hidden');
  playFixedLine('checking');
  runAsk(commute, false, false, true);
});

els.confirmEditBtn.addEventListener('click', () => {
  els.confirmCard.classList.add('hidden');
  if (els.manualFormDetails) els.manualFormDetails.open = true;
  els.originInput.focus();
});

els.chooseMetroBtn.addEventListener('click', () => {
  if (state.lastTransit && state.lastCommute) {
    renderTransitOptions(state.lastTransit, state.lastCommute, true);
    const metroOpt = (state.lastTransit.options || []).find((o) => o.has_metro);
    renderModeCard('metro', metroOpt, state.lastCommute);
  }
});

els.chooseBusBtn.addEventListener('click', () => {
  if (state.lastTransit && state.lastCommute) {
    renderTransitOptions(state.lastTransit, state.lastCommute, false);
    const busOpt = (state.lastTransit.options || []).find((o) => !o.has_metro);
    renderModeCard('bus', busOpt, state.lastCommute);
  }
});

els.modeBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.mode = btn.dataset.mode || '';
    els.modeBtns.forEach((b) => b.classList.toggle('active', b === btn));
  });
});

els.form.addEventListener('submit', (e) => {
  e.preventDefault();
  handleSubmit();
});

els.needsSubmitBtn.addEventListener('click', () => {
  applyNeedsAnswer(els.needsInput.value);
});

els.refreshBtn.addEventListener('click', () => {
  if (state.lastCommute) runAsk(state.lastCommute, true, false, false);
});

els.noNoticeRefreshBtn.addEventListener('click', () => {
  if (state.lastCommute) runAsk(state.lastCommute, true, false, false);
});

els.retryBtn.addEventListener('click', () => {
  handleSubmit();
});

// Restore last commute
try {
  const saved = JSON.parse(safeStorageGet('raahai_commute') || 'null');
  if (saved) {
    if (saved.city) els.cityInput.value = saved.city;
    if (saved.origin) els.originInput.value = saved.origin;
    if (saved.destination) els.destinationInput.value = saved.destination;
    if (saved.mode) {
      state.mode = saved.mode;
      els.modeBtns.forEach((b) => b.classList.toggle('active', b.dataset.mode === state.mode));
    }
  }
} catch {
  // Ignore invalid stored JSON
}

applyStrings();
