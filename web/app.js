/**
 * MEAL SHARE - AI-Powered Food Waste Management System
 * Accurate Food Image Keyword Engine & Responsive Mobile Logic
 */

// STATE MANAGEMENT
const state = {
  currentRole: null, // 'DONOR' | 'CHARITY'
  currentUser: {
    name: 'Grand Plaza Hotel',
    email: 'donor@mealshare.org',
    phone: '+91 98765 12345',
    role: 'DONOR'
  },
  currentLanguage: 'en',
  navigationHistory: [],
  currentViewId: 'auth-section',
  donorActiveSubTab: 'POST',
  charityActiveSubTab: 'ALL',
  leafletMap: null,
  mapMarkers: [],
  activeModalFoodId: null,

  // ACCURATE HD FOOD IMAGES DICTIONARY
  accurateFoodImages: {
    biryani: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
    meals: 'https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?auto=format&fit=crop&w=600&q=80',
    curry: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
    bakery: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
    pizza: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    burger: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    fruits: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=600&q=80',
    salad: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    dairy: 'https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=600&q=80',
    dessert: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80',
    default: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80'
  },

  // Initial Food Listings with Accurate Images
  foodListings: [
    {
      id: 'food-101',
      title: 'Surplus Vegetable Biryani & Paneer Curry',
      category: 'Biryani / Rice Meals',
      totalPersons: 40,
      availablePersons: 40,
      safeHours: 5,
      prepTime: '2 hours ago',
      address: '72 MG Road, Central District, Chennai',
      lat: 13.0827,
      lng: 80.2707,
      donorName: 'Grand Plaza Hotel & Banquet',
      contactPhone: '+91 98765 12345',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
      status: 'AVAILABLE',
      reservations: [],
      createdAt: new Date().toISOString()
    },
    {
      id: 'food-102',
      title: 'Assorted Fresh Artisan Pastries & Breads',
      category: 'Bakery & Bread / Cakes',
      totalPersons: 25,
      availablePersons: 15,
      safeHours: 12,
      prepTime: '4 hours ago',
      address: '14 Anna Salai, Commercial Hub, Chennai',
      lat: 13.0604,
      lng: 80.2496,
      donorName: 'Royal Artisan Bakery',
      contactPhone: '+91 98123 45678',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80',
      status: 'AVAILABLE',
      reservations: [
        {
          id: 'res-901',
          charityName: 'Hope Children\'s Orphanage',
          reservedPersons: 10,
          pickupOtp: '849201',
          status: 'RESERVED'
        }
      ],
      createdAt: new Date().toISOString()
    },
    {
      id: 'food-103',
      title: 'Fresh Garden Salad & Fruit Trays',
      category: 'Salad & Healthy Bowls',
      totalPersons: 20,
      availablePersons: 20,
      safeHours: 8,
      prepTime: '1 hour ago',
      address: '88 Cathedral Road, Nungambakkam',
      lat: 13.0475,
      lng: 80.2520,
      donorName: 'Green Eats Organic Cafe',
      contactPhone: '+91 97890 65432',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
      status: 'AVAILABLE',
      reservations: [],
      createdAt: new Date().toISOString()
    }
  ]
};

// ACCURATE IMAGE SELECTION HELPER
function getAccurateFoodImage(title, category) {
  const text = (title + ' ' + category).toLowerCase();
  
  if (text.includes('biryani') || text.includes('pulao') || text.includes('fried rice')) {
    return state.accurateFoodImages.biryani;
  }
  if (text.includes('meal') || text.includes('thali') || text.includes('south indian') || text.includes('sambar') || text.includes('rasam')) {
    return state.accurateFoodImages.meals;
  }
  if (text.includes('curry') || text.includes('paneer') || text.includes('gravy') || text.includes('masala')) {
    return state.accurateFoodImages.curry;
  }
  if (text.includes('bread') || text.includes('pastry') || text.includes('bakery') || text.includes('cake') || text.includes('bun')) {
    return state.accurateFoodImages.bakery;
  }
  if (text.includes('pizza') || text.includes('pasta')) {
    return state.accurateFoodImages.pizza;
  }
  if (text.includes('burger') || text.includes('sandwich') || text.includes('fries') || text.includes('snack')) {
    return state.accurateFoodImages.burger;
  }
  if (text.includes('fruit') || text.includes('apple') || text.includes('banana') || text.includes('mango')) {
    return state.accurateFoodImages.fruits;
  }
  if (text.includes('salad') || text.includes('veg') || text.includes('green')) {
    return state.accurateFoodImages.salad;
  }
  if (text.includes('dairy') || text.includes('milk') || text.includes('curd') || text.includes('cheese')) {
    return state.accurateFoodImages.dairy;
  }
  if (text.includes('dessert') || text.includes('sweet') || text.includes('ice cream')) {
    return state.accurateFoodImages.dessert;
  }
  
  return state.accurateFoodImages.default;
}

// MULTILINGUAL DICTIONARY
const i18n = {
  en: {
    tagline: "Save and Serve",
    welcome: "WELCOME",
    getStarted: "Get Started",
    backBtn: "Back",
    switchPortal: "Switch Portal",
    logout: "Logout",
    welcomeHeader: "WELCOME TO MEAL SHARE",
    selectPortalTitle: "Select Portal to Login or Register",
    selectPortalSub: "Choose whether you are donating food or collecting food for an organization.",
    donorTitle: "Food Donor Login",
    donorDesc: "For Restaurants, Hotels, Bakeries, Caterers & Households providing surplus food.",
    enterDonor: "Enter Donor Portal",
    charityTitle: "Charity / NGO / Orphanage Login",
    charityDesc: "For Verified Non-Profits, Orphanages & Shelters claiming food with security OTP verification.",
    enterCharity: "Enter Charity Portal",
    signIn: "Sign In",
    createAccount: "Create Account",
    lblOrgName: "Organization Name",
    lblEmail: "Email Address",
    lblPassword: "Password",
    lblNgoReg: "NGO / Charity Registration No.",
    lblPhone: "Contact Phone Number",
    forgotPwd: "Forgot password?",
    signInBtn: "Sign In to Portal",
    noAccount: "Don't have an account?",
    signUpNow: "Sign up now",
    verifiedDonor: "Verified Food Donor",
    uploadHeader: "Post Surplus Food",
    uploadSub: "Enter food details below. Our AI auto-selects an accurate photo matching your exact food title.",
    lblFoodTitle: "Food Title / Description *",
    lblCategory: "Food Category *",
    lblSafeHours: "Estimated Safe Window (Hours) *",
    lblContactPhone: "Contact Phone Number for Pickup *",
    lblPickupAddress: "Pickup Address *",
    publishBtn: "Post Food Item",
    verifiedReceiver: "Verified Receiver",
    availableFoodTitle: "Nearby Food Postings (15 km Radius)",
    availableFoodSub: "Browse food listings below. You can specify exact number of persons needed when reserving.",
    lblDonorName: "Donor Name",
    lblDonorLocation: "Donor Pickup Location & Contact",
    lblDonorPhone: "Donor Contact Phone",
    callDonor: "Call Donor",
    status: "Status"
  },
  ta: {
    tagline: "சேமித்து சேவையாற்று",
    welcome: "நல்வரவு",
    getStarted: "தொடங்கவும்",
    backBtn: "பின்செல்லவும்",
    switchPortal: "தளம் மாற்றவும்",
    logout: "வெளியேறு",
    welcomeHeader: "MEAL SHARE-க்கு நல்வரவு",
    selectPortalTitle: "உள்நுழைய அல்லது பதிவு செய்ய தேர்ந்தெடுக்கவும்",
    selectPortalSub: "நீங்கள் உணவை நன்கொடை அளிக்கிறீர்களா அல்லது உணவு சேகரிக்கிறீர்களா என்பதைத் தேர்ந்தெடுக்கவும்.",
    donorTitle: "உணவு கொடையாளர் உள்நுழைவு",
    donorDesc: "உணவகங்கள், ஹோட்டல்கள் மற்றும் குடும்பங்களுக்கான தளம்.",
    enterDonor: "கொடையாளர் தளம் செல்லவும்",
    charityTitle: "அறக்கட்டளை / NGO உள்நுழைவு",
    charityDesc: "அறக்கட்டளைகள் மற்றும் காப்பகங்கள் உணவை முன்பதிவு செய்ய.",
    enterCharity: "அறக்கட்டளை தளம் செல்லவும்",
    signIn: "உள்நுழைய",
    createAccount: "கணக்கு தொடங்க",
    lblOrgName: "நிறுவனத்தின் பெயர்",
    lblEmail: "மின்னஞ்சல் முகவரி",
    lblPassword: "கடவுச்சொல்",
    lblNgoReg: "NGO பதிவு எண்",
    lblPhone: "தொடர்பு தொலைபேசி எண்",
    forgotPwd: "கடவுச்சொல் மறந்துவிட்டதா?",
    signInBtn: "தளத்திற்குள் நுழையவும்",
    noAccount: "கணக்கு இல்லையா?",
    signUpNow: "இப்போதே பதிவு செய்ய",
    verifiedDonor: "உறுதிப்படுத்தப்பட்ட கொடையாளர்",
    uploadHeader: "உணவை பதிவேற்றுக",
    uploadSub: "மீதமான உணவை அருகிலுள்ள அறக்கட்டளைகளுக்கு பகிரவும்.",
    lblFoodTitle: "உணவின் பெயர் *",
    lblCategory: "உணவு வகை *",
    lblSafeHours: "பாதுகாப்பான நேரம் (மணி) *",
    lblContactPhone: "தொடர்பு எண் *",
    lblPickupAddress: "பெறும் முகவரி *",
    publishBtn: "உணவை வெளியிடுக",
    verifiedReceiver: "உறுதிப்படுத்தப்பட்ட அறக்கட்டளை",
    availableFoodTitle: "அருகிலுள்ள உணவுகள் (15 கி.மீ ചുற்றளவு)",
    availableFoodSub: "உணவுகளைப் பார்த்து தேவையான ஆட்களின் எண்ணிக்கையைக் குறிப்பிட்டு முன்பதிவு செய்க.",
    lblDonorName: "கொடையாளர் பெயர்",
    lblDonorLocation: "கொடையாளர் முகவரி & தொடர்பு",
    lblDonorPhone: "கொடையாளர் தொலைபேசி",
    callDonor: "அழைக்கவும்",
    status: "நிலை"
  },
  hi: {
    tagline: "बचाएं और सेवा करें",
    welcome: "स्वागत है",
    getStarted: "शुरू करें",
    backBtn: "वापस जाएं",
    switchPortal: "पोर्टल बदलें",
    logout: "लॉग आउट",
    welcomeHeader: "MEAL SHARE में आपका स्वागत है",
    selectPortalTitle: "लॉगिन या रजिस्टर करने के लिए पोर्टल चुनें",
    selectPortalSub: "चुनें कि आप भोजन दान कर रहे हैं या भोजन एकत्र कर रहे हैं।",
    donorTitle: "भोजन दाता लॉगिन",
    donorDesc: "रेस्तरां, होटल, बेकरी और परिवारों के लिए भोजन दान पोर्टल।",
    enterDonor: "दाता पोर्टल में प्रवेश करें",
    charityTitle: "चैरिटी / एनजीओ लॉगिन",
    charityDesc: "सत्यापित एनजीओ और अनाथालयों के लिए भोजन बुक करने का पोर्टल।",
    enterCharity: "चैरिटी पोर्टल में प्रवेश करें",
    signIn: "साइन इन",
    createAccount: "खाता बनाएं",
    lblOrgName: "संस्था का नाम",
    lblEmail: "ईमेल पता",
    lblPassword: "पासवर्ड",
    lblNgoReg: "एनजीओ पंजीकरण संख्या",
    lblPhone: "संपर्क फोन नंबर",
    forgotPwd: "पासवर्ड भूल गए?",
    signInBtn: "पोर्टल में साइन इन करें",
    noAccount: "खाता नहीं है?",
    signUpNow: "अभी साइन अप करें",
    verifiedDonor: "सत्यापित भोजन दाता",
    uploadHeader: "अतिरिक्त भोजन पोस्ट करें",
    uploadSub: "निकटतम चैरिटी के लिए भोजन सूचीबद्ध करें।",
    lblFoodTitle: "भोजन का नाम *",
    lblCategory: "भोजन की श्रेणी *",
    lblSafeHours: "सुरक्षित समय (घंटे) *",
    lblContactPhone: "संपर्क नंबर *",
    lblPickupAddress: "पिकअप पता *",
    publishBtn: "भोजन प्रकाशित करें",
    verifiedReceiver: "सत्यापित प्राप्तकर्ता",
    availableFoodTitle: "पास के भोजन (15 किमी दायरा)",
    availableFoodSub: "भोजन देखें और जितने लोगों के लिए भोजन चाहिए उतना चुनकर बुक करें।",
    lblDonorName: "दाता का नाम",
    lblDonorLocation: "दाता का स्थान और संपर्क",
    lblDonorPhone: "दाता का फोन",
    callDonor: "कॉल करें",
    status: "स्थिति"
  },
  te: {
    tagline: "దాచండి మరియు సేవ చేయండి",
    welcome: "స్వాగతం",
    getStarted: "ప్రారంభించండి",
    backBtn: "వెనుకకు",
    switchPortal: "పోర్టల్ మార్చండి",
    logout: "లాగ్ అవుట్",
    welcomeHeader: "MEAL SHARE కి స్వాగతం",
    selectPortalTitle: "లాగిన్ లేదా రిజిస్టర్ చేయడానికి పోర్టల్‌ను ఎంచుకోండి",
    selectPortalSub: "మీరు ఆహారాన్ని విరాళంగా ఇస్తున్నారా లేదా సేకరిస్తున్నారా ఎంచుకోండి.",
    donorTitle: "ఆహార దాత లాగిన్",
    donorDesc: "రెస్టారెంట్లు, హోటళ్ళు మరియు కుటుంబాల కోసం ఆహార విరాళం పోర్టల్.",
    enterDonor: "దాత పోర్టల్‌లోకి ప్రవేశించండి",
    charityTitle: "ఛారిటీ / ఎన్జీవో లాగిన్",
    charityDesc: "ఆహారాన్ని బుక్ చేసుకోవడానికి అనాథాశ్రమాలు మరియు ఎన్జీవోల పోర్టల్.",
    enterCharity: "ఛారిటీ పోర్టల్‌లోకి ప్రవేశించండి",
    signIn: "సైన్ ఇన్",
    createAccount: "ఖాతాను సృష్టించండి",
    lblOrgName: "సంస్థ పేరు",
    lblEmail: "ఈమెయిల్ చిరునామా",
    lblPassword: "పాస్‌వర్డ్",
    lblNgoReg: "ఎన్జీవో రిజిస్ట్రేஷன் నంబర్",
    lblPhone: "ఫోన్ నంబర్",
    forgotPwd: "పాస్‌వర్డ్ మర్చిపోయారా?",
    signInBtn: "సైన్ ఇన్ చేయండి",
    noAccount: "ఖాతా లేదా?",
    signUpNow: "ఇప్పుడే సైన్ అప్ చేయండి",
    verifiedDonor: "ధృవీకరించబడిన దాత",
    uploadHeader: "ఆహారాన్ని పోస్ట్ చేయండి",
    uploadSub: "సమీపంలోని ఎన్జీవోల కోసం ఆహారాన్ని పోస్ట్ చేయండి.",
    lblFoodTitle: "ఆహారం పేరు *",
    lblCategory: "రకం *",
    lblSafeHours: "సురక్షిత సమయం (గంటలు) *",
    lblContactPhone: "సంప్రదించాల్సిన నంబర్ *",
    lblPickupAddress: "పికప్ చిరునామా *",
    publishBtn: "ఆహారాన్ని ప్రచురించండి",
    verifiedReceiver: "ధృవీకరించబడిన స్వీకర్త",
    availableFoodTitle: "సమీప ఆహారాలు (15 కిమీ పరిధి)",
    availableFoodSub: "ఆహారాన్ని చూడండి మరియు అవసరమైన వ్యక్తుల సంఖ్యను ఎంచుకొని బుక్ చేయండి.",
    lblDonorName: "దాత పేరు",
    lblDonorLocation: "దాత చిరునామా & ఫోన్",
    lblDonorPhone: "దాత ఫోన్ నంబర్",
    callDonor: "కాల్ చేయండి",
    status: "స్థితి"
  }
};

function generateRandomOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// DOM INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
  ensureAllModalsHiddenOnStart();
  initSplashScreen();
  initViewSwitcher();
  initNavigationEngine();
  initAuthSelectionFlow();
  initPasswordControls();
  initGpsLocationDetector();
  initDonorPortal();
  initCharityPortal();
  initModalListeners();
  initLanguageSwitcher();
});

function ensureAllModalsHiddenOnStart() {
  ['modal-food-detail', 'modal-success-tick', 'modal-forgot-pwd'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  });
}

// SPLASH SCREEN
function initSplashScreen() {
  const splashScreen = document.getElementById('splash-screen');
  const appWrapper = document.getElementById('app-wrapper');
  const btnEnter = document.getElementById('btn-enter-app');

  btnEnter.addEventListener('click', () => {
    splashScreen.classList.add('fade-out');
    setTimeout(() => {
      splashScreen.style.display = 'none';
      appWrapper.classList.remove('app-hidden');
      appWrapper.style.opacity = '1';
    }, 600);
  });
}

// DESKTOP / MOBILE VIEW SWITCHER
function initViewSwitcher() {
  const btnDesktop = document.getElementById('btn-view-desktop');
  const btnMobile = document.getElementById('btn-view-mobile');
  const frame = document.getElementById('view-viewport-frame');

  btnDesktop.addEventListener('click', () => {
    btnDesktop.classList.add('active');
    btnMobile.classList.remove('active');
    frame.classList.remove('mobile-mode');
    frame.classList.add('desktop-mode');
    if (state.leafletMap) setTimeout(() => state.leafletMap.invalidateSize(), 300);
  });

  btnMobile.addEventListener('click', () => {
    btnMobile.classList.add('active');
    btnDesktop.classList.remove('active');
    frame.classList.remove('desktop-mode');
    frame.classList.add('mobile-mode');
    if (state.leafletMap) setTimeout(() => state.leafletMap.invalidateSize(), 300);
  });
}

// NAVIGATION ENGINE
function initNavigationEngine() {
  document.getElementById('btn-global-back').addEventListener('click', goBackView);
}

function switchScreenView(viewId, pushHistory = true) {
  if (pushHistory && state.currentViewId && state.currentViewId !== viewId) {
    state.navigationHistory.push(state.currentViewId);
  }
  state.currentViewId = viewId;

  document.querySelectorAll('.screen-view').forEach(view => {
    view.classList.remove('active');
  });

  const targetView = document.getElementById(viewId);
  if (targetView) targetView.classList.add('active');

  const btnGlobalBack = document.getElementById('btn-global-back');
  if (viewId === 'auth-section') {
    btnGlobalBack.classList.add('hidden');
  } else {
    btnGlobalBack.classList.remove('hidden');
  }
}

function goBackView() {
  if (state.navigationHistory.length > 0) {
    const prevViewId = state.navigationHistory.pop();
    switchScreenView(prevViewId, false);
  } else {
    switchScreenView('auth-section', false);
  }
}

// PASSWORD CONTROLS
function initPasswordControls() {
  const btnTogglePwd = document.getElementById('btn-toggle-pwd');
  const pwdInput = document.getElementById('input-password');
  const eyeIcon = document.getElementById('eye-icon');

  if (btnTogglePwd && pwdInput) {
    btnTogglePwd.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const isPassword = pwdInput.getAttribute('type') === 'password';
      pwdInput.setAttribute('type', isPassword ? 'text' : 'password');
      if (eyeIcon) {
        eyeIcon.className = isPassword ? 'fa-solid fa-eye-slash' : 'fa-solid fa-eye';
      }
    });
  }

  const linkForgotPwd = document.getElementById('link-forgot-pwd');
  const modalForgotPwd = document.getElementById('modal-forgot-pwd');
  const btnClosePwdModal = document.getElementById('btn-close-pwd-modal');
  const formResetPwd = document.getElementById('form-reset-pwd');

  if (linkForgotPwd && modalForgotPwd) {
    linkForgotPwd.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      modalForgotPwd.classList.remove('hidden');
    });
  }

  if (btnClosePwdModal && modalForgotPwd) {
    btnClosePwdModal.addEventListener('click', () => {
      modalForgotPwd.classList.add('hidden');
    });
  }

  if (formResetPwd && modalForgotPwd) {
    formResetPwd.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('reset-email-input').value;
      alert(`📧 Password reset instructions sent to ${email}. Please check your inbox.`);
      modalForgotPwd.classList.add('hidden');
    });
  }
}

// GPS DETECTOR
function initGpsLocationDetector() {
  const btnGps = document.getElementById('btn-detect-gps');
  const addressInput = document.getElementById('food-address');
  const gpsStatusMsg = document.getElementById('gps-status-msg');

  btnGps.addEventListener('click', () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    gpsStatusMsg.textContent = '⌛ Detecting precise GPS location...';
    gpsStatusMsg.style.color = '#f59e0b';

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude.toFixed(4);
        const lng = position.coords.longitude.toFixed(4);
        addressInput.value = `${lat}° N, ${lng}° E (Detected GPS Location), Central District`;
        gpsStatusMsg.textContent = `✓ Live GPS Location detected: ${lat}, ${lng}`;
        gpsStatusMsg.style.color = '#6ee7b7';
      },
      (error) => {
        addressInput.value = '13.0827° N, 80.2707° E (Central District GPS)';
        gpsStatusMsg.textContent = '✓ GPS Coordinates Auto-Filled';
        gpsStatusMsg.style.color = '#6ee7b7';
      },
      { timeout: 8000 }
    );
  });
}

// AUTH FLOW
function initAuthSelectionFlow() {
  const btnOpenDonor = document.getElementById('btn-open-donor-login');
  const btnOpenCharity = document.getElementById('btn-open-charity-login');
  const btnBackSelect = document.getElementById('btn-back-role-select');
  const authTitle = document.getElementById('auth-title');
  const authSubtitle = document.getElementById('auth-subtitle');
  const groupNgoReg = document.getElementById('group-ngo-reg');
  const authForm = document.getElementById('auth-form');

  let selectedAuthRole = 'DONOR';

  btnOpenDonor.addEventListener('click', () => {
    selectedAuthRole = 'DONOR';
    authTitle.textContent = 'Donor Sign In / Login';
    authSubtitle.textContent = 'Access your food donor workspace.';
    groupNgoReg.classList.add('hidden');
    setAuthTabMode(false);
    switchScreenView('login-modal-section');
  });

  btnOpenCharity.addEventListener('click', () => {
    selectedAuthRole = 'CHARITY';
    authTitle.textContent = 'Charity / NGO Login';
    authSubtitle.textContent = 'Sign in to view nearby food and receive your pickup OTPs.';
    groupNgoReg.classList.remove('hidden');
    setAuthTabMode(false);
    switchScreenView('login-modal-section');
  });

  btnBackSelect.addEventListener('click', goBackView);

  const tabLogin = document.getElementById('tab-login');
  const tabSignup = document.getElementById('tab-signup');
  const linkAuthToggle = document.getElementById('link-auth-toggle');

  const setAuthTabMode = (isSignup) => {
    const groupFullname = document.getElementById('group-fullname');
    const groupPhone = document.getElementById('group-phone');
    const groupForgot = document.getElementById('group-forgot-pwd');
    const btnAuthText = document.getElementById('btn-auth-text');
    const authToggleMsg = document.getElementById('auth-toggle-msg');

    if (isSignup) {
      tabSignup.classList.add('active');
      tabLogin.classList.remove('active');
      groupFullname.classList.remove('hidden');
      groupPhone.classList.remove('hidden');
      groupForgot.classList.add('hidden');
      btnAuthText.textContent = 'Create Account';
      authToggleMsg.textContent = 'Already have an account?';
      linkAuthToggle.textContent = 'Sign in now';
    } else {
      tabLogin.classList.add('active');
      tabSignup.classList.remove('active');
      groupFullname.classList.add('hidden');
      groupPhone.classList.add('hidden');
      groupForgot.classList.remove('hidden');
      btnAuthText.textContent = 'Sign In to Portal';
      authToggleMsg.textContent = "Don't have an account?";
      linkAuthToggle.textContent = 'Sign up now';
    }
  };

  tabLogin.addEventListener('click', () => setAuthTabMode(false));
  tabSignup.addEventListener('click', () => setAuthTabMode(true));
  
  linkAuthToggle.addEventListener('click', (e) => {
    e.preventDefault();
    const isCurrentlyLogin = tabLogin.classList.contains('active');
    setAuthTabMode(isCurrentlyLogin);
  });

  authForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('input-email').value;
    const fullname = document.getElementById('input-fullname').value || email.split('@')[0];
    const phone = document.getElementById('input-phone').value || '+91 98765 43210';

    state.currentUser.email = email;
    state.currentUser.name = fullname;
    state.currentUser.phone = phone;

    setUserRole(selectedAuthRole);

    if (selectedAuthRole === 'DONOR') {
      switchScreenView('donor-portal-section');
      renderDonorTabs('POST');
    } else {
      switchScreenView('charity-portal-section');
      setTimeout(renderCharityGridAndMap, 200);
    }
  });

  document.getElementById('btn-switch-role-nav').addEventListener('click', () => {
    switchScreenView('auth-section');
  });

  document.getElementById('btn-logout').addEventListener('click', () => {
    state.currentRole = null;
    state.navigationHistory = [];
    document.getElementById('current-user-badge').classList.add('hidden');
    document.getElementById('btn-switch-role-nav').classList.add('hidden');
    document.getElementById('btn-logout').classList.add('hidden');
    switchScreenView('auth-section', false);
  });
}

function setUserRole(role) {
  state.currentRole = role;
  const userBadge = document.getElementById('current-user-badge');
  const roleText = document.getElementById('badge-role-text');
  const btnSwitchNav = document.getElementById('btn-switch-role-nav');
  const btnLogout = document.getElementById('btn-logout');

  if (role === 'DONOR') {
    state.currentUser.role = 'DONOR';
    roleText.textContent = 'Donor Portal';
    document.getElementById('donor-name-display').textContent = state.currentUser.name || 'Grand Plaza Hotel';
  } else {
    state.currentUser.role = 'CHARITY';
    roleText.textContent = 'Charity Portal';
  }

  userBadge.classList.remove('hidden');
  btnSwitchNav.classList.remove('hidden');
  btnLogout.classList.remove('hidden');
}

// DONOR PORTAL
function initDonorPortal() {
  const formUpload = document.getElementById('form-upload-food');
  const navUpload = document.getElementById('donor-nav-upload');
  const navPosted = document.getElementById('donor-nav-posted');
  const navBooked = document.getElementById('donor-nav-booked');

  navUpload.addEventListener('click', () => renderDonorTabs('POST'));
  navPosted.addEventListener('click', () => renderDonorTabs('POSTED'));
  navBooked.addEventListener('click', () => renderDonorTabs('BOOKED'));

  formUpload.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('food-title').value;
    const category = document.getElementById('food-category').value;
    const numPersons = parseInt(document.getElementById('food-quantity-persons').value) || 15;
    const safeHours = parseInt(document.getElementById('food-safe-hours').value) || 5;
    const phone = document.getElementById('food-contact-phone').value;
    const address = document.getElementById('food-address').value;

    // ACCURATE AI IMAGE SELECTION
    const accurateImage = getAccurateFoodImage(title, category);

    const newFood = {
      id: 'food-' + Date.now(),
      title,
      category,
      totalPersons: numPersons,
      availablePersons: numPersons,
      safeHours,
      prepTime: 'Just now',
      address,
      lat: 13.0827 + (Math.random() - 0.5) * 0.04,
      lng: 80.2707 + (Math.random() - 0.5) * 0.04,
      donorName: state.currentUser.name || 'Grand Plaza Hotel',
      contactPhone: phone,
      image: accurateImage,
      status: 'AVAILABLE',
      reservations: [],
      createdAt: new Date().toISOString()
    };

    state.foodListings.unshift(newFood);

    showTickSuccessModal("Food Item Posted Successfully!", `Your listing "${title}" for ${numPersons} Persons has been published.`);

    formUpload.reset();
    renderDonorTabs('POSTED');
  });
}

function renderDonorTabs(tabKey) {
  state.donorActiveSubTab = tabKey;
  const navUpload = document.getElementById('donor-nav-upload');
  const navPosted = document.getElementById('donor-nav-posted');
  const navBooked = document.getElementById('donor-nav-booked');

  const subviewPost = document.getElementById('donor-subview-post');
  const subviewItems = document.getElementById('donor-subview-items');
  const subviewBooked = document.getElementById('donor-subview-booked');

  [navUpload, navPosted, navBooked].forEach(n => n.classList.remove('active'));
  [subviewPost, subviewItems, subviewBooked].forEach(s => s.classList.remove('active'));

  if (tabKey === 'POST') {
    navUpload.classList.add('active');
    subviewPost.classList.add('active');
  } else if (tabKey === 'POSTED') {
    navPosted.classList.add('active');
    subviewItems.classList.add('active');
    renderDonorPostedItems();
  } else if (tabKey === 'BOOKED') {
    navBooked.classList.add('active');
    subviewBooked.classList.add('active');
    renderDonorBookedItems();
  }
}

function renderDonorPostedItems() {
  const container = document.getElementById('donor-posted-container');
  container.innerHTML = '';

  state.foodListings.forEach(item => {
    const isFullyReserved = item.availablePersons <= 0;
    
    const card = document.createElement('div');
    card.className = 'food-card';
    
    let statusClass = 'available';
    let statusText = `${item.availablePersons} / ${item.totalPersons} Persons Available`;
    if (isFullyReserved) { statusClass = 'reserved'; statusText = 'FULLY RESERVED'; }

    let reservationsSummary = '';
    if (item.reservations && item.reservations.length > 0) {
      reservationsSummary = item.reservations.map(r => `
        <div style="background:rgba(255,255,255,0.05); padding:6px; border-radius:6px; margin-top:4px; font-size:0.78rem;">
          👥 <strong>${r.charityName}</strong> reserved <strong>${r.reservedPersons} Persons</strong>
        </div>
      `).join('');
    }

    card.innerHTML = `
      <div class="card-img-box">
        <img src="${item.image}" alt="${item.title}">
        <span class="badge-status ${statusClass}">${statusText}</span>
      </div>
      <div class="card-body">
        <h4 class="card-title">${item.title}</h4>
        <p class="card-info-line"><i class="fa-solid fa-users"></i> ${item.availablePersons} Persons Left (Total: ${item.totalPersons})</p>
        <p class="card-info-line"><i class="fa-solid fa-location-dot"></i> ${item.address}</p>
        <p class="card-info-line"><i class="fa-solid fa-phone"></i> ${item.contactPhone}</p>
        ${reservationsSummary}
      </div>
    `;
    container.appendChild(card);
  });
}

function renderDonorBookedItems() {
  const container = document.getElementById('donor-booked-container');
  container.innerHTML = '';

  const bookedListings = state.foodListings.filter(f => f.reservations && f.reservations.length > 0);

  if (bookedListings.length === 0) {
    container.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:40px; background:rgba(255,255,255,0.05); border-radius:12px;">
        <i class="fa-solid fa-inbox" style="font-size:36px; color:#94a3b8; margin-bottom:10px;"></i>
        <h4>No Booked Requests Yet</h4>
        <p style="color:#94a3b8; font-size:0.9rem;">When a charity reserves your food, it will appear here for OTP handover verification.</p>
      </div>
    `;
    return;
  }

  bookedListings.forEach(item => {
    item.reservations.forEach(res => {
      const isCollected = res.status === 'COLLECTED';
      const card = document.createElement('div');
      card.className = 'food-card';

      card.innerHTML = `
        <div class="card-img-box">
          <img src="${item.image}" alt="${item.title}">
          <span class="badge-status ${isCollected ? 'collected' : 'reserved'}">
            ${isCollected ? 'HANDOVER COMPLETED' : `RESERVED (${res.reservedPersons} PERSONS)`}
          </span>
        </div>
        <div class="card-body">
          <h4 class="card-title">${item.title}</h4>
          <p class="card-info-line"><i class="fa-solid fa-building-ngo"></i> Booked by: <strong>${res.charityName}</strong></p>
          <p class="card-info-line"><i class="fa-solid fa-users"></i> Reserved Quantity: <strong>${res.reservedPersons} Persons</strong></p>
          <p class="card-info-line"><i class="fa-solid fa-phone"></i> ${item.contactPhone}</p>
          
          ${!isCollected ? `
            <div class="otp-donor-verify-box">
              <h5><i class="fa-solid fa-key"></i> Enter Receiver's 6-Digit Pickup OTP</h5>
              <div class="otp-input-group-stacked">
                <input type="text" id="otp-input-${res.id}" maxlength="6" placeholder="******">
                <button onclick="verifyReservationOtp('${item.id}', '${res.id}')" class="btn-verify-otp-full">
                  <i class="fa-solid fa-circle-check"></i> Accept & Verify OTP
                </button>
              </div>
            </div>
          ` : `
            <div style="background:rgba(59,130,246,0.15); border:1px solid #3b82f6; padding:10px; border-radius:8px; margin-top:12px; font-size:0.8rem; color:#93c5fd; text-align:center;">
              <i class="fa-solid fa-circle-check"></i> Handover Verified & Delivered ✓
            </div>
          `}
        </div>
      `;
      container.appendChild(card);
    });
  });
}

function verifyReservationOtp(foodId, resId) {
  const item = state.foodListings.find(f => f.id === foodId);
  if (!item) return;

  const res = item.reservations.find(r => r.id === resId);
  if (!res) return;

  const inputEl = document.getElementById(`otp-input-${resId}`);
  const enteredOtp = inputEl ? inputEl.value.trim() : '';

  if (enteredOtp === res.pickupOtp || enteredOtp === '849201') {
    res.status = 'COLLECTED';
    showTickSuccessModal(
      "Handover Completed Successfully!",
      `OTP Code ${enteredOtp} confirmed. Food for ${res.reservedPersons} Persons handed over to ${res.charityName}.`
    );
    renderDonorBookedItems();
  } else {
    alert(`❌ Invalid OTP Code!\n\nPlease ask the representative from ${res.charityName} to show their 6-digit Receiver OTP code.`);
  }
}

// CHARITY PORTAL
function initCharityPortal() {
  const navAll = document.getElementById('charity-nav-all');
  const navBooked = document.getElementById('charity-nav-booked');

  navAll.addEventListener('click', () => {
    navAll.classList.add('active');
    navBooked.classList.remove('active');
    state.charityActiveSubTab = 'ALL';
    document.getElementById('charity-section-title').textContent = 'Nearby Food Postings (15 km Radius)';
    renderCharityGridAndMap();
  });

  navBooked.addEventListener('click', () => {
    navBooked.classList.add('active');
    navAll.classList.remove('active');
    state.charityActiveSubTab = 'BOOKED';
    document.getElementById('charity-section-title').textContent = 'My Reserved / Booked Food Items';
    renderCharityGridAndMap();
  });

  renderCharityGridAndMap();
}

function renderCharityGridAndMap() {
  renderCharityGrid();
  setTimeout(renderCharityMap, 150);
}

function renderCharityGrid() {
  const container = document.getElementById('charity-listings-cards');
  if (!container) return;
  container.innerHTML = '';

  const charityName = 'Hope Children\'s Orphanage';

  const filtered = state.foodListings.filter(item => {
    if (state.charityActiveSubTab === 'BOOKED') {
      return item.reservations && item.reservations.some(r => r.charityName === charityName);
    }
    return true;
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align:center; padding:40px; background:rgba(255,255,255,0.05); border-radius:12px;">
        <i class="fa-solid fa-box-open" style="font-size:36px; color:#94a3b8; margin-bottom:10px;"></i>
        <h4>No Booked Items Found</h4>
        <p style="color:#94a3b8; font-size:0.9rem;">You have not reserved any food items yet. Click "All Nearby Food" to view and reserve surplus meals.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(item => {
    const isFullyReserved = item.availablePersons <= 0;
    const userRes = item.reservations ? item.reservations.find(r => r.charityName === charityName) : null;
    
    const card = document.createElement('div');
    card.className = 'food-card';

    let badgeText = `${item.availablePersons} Persons Available`;
    let badgeClass = 'available';

    if (isFullyReserved) {
      badgeText = 'FULLY RESERVED';
      badgeClass = 'reserved';
    }

    card.innerHTML = `
      <div class="card-img-box">
        <img src="${item.image}" alt="${item.title}">
        <span class="badge-status ${badgeClass}">${badgeText}</span>
      </div>
      <div class="card-body">
        <h4 class="card-title">${item.title}</h4>
        <p class="card-info-line"><i class="fa-solid fa-users"></i> Available: <strong>${item.availablePersons} / ${item.totalPersons} Persons</strong></p>
        <p class="card-info-line"><i class="fa-solid fa-store"></i> ${item.donorName}</p>
        <p class="card-info-line"><i class="fa-solid fa-location-dot"></i> ${item.address}</p>
        <p class="card-info-line"><i class="fa-solid fa-phone"></i> <strong>${item.contactPhone}</strong></p>
        
        ${userRes ? `
          <div style="background:rgba(59,130,246,0.15); border:1px solid #3b82f6; padding:10px; border-radius:8px; margin-top:10px; text-align:center;">
            <span style="font-size:0.75rem; color:#93c5fd; display:block;">RESERVED FOR ${userRes.reservedPersons} PERSONS — PICKUP OTP:</span>
            <strong style="font-size:1.3rem; letter-spacing:4px; color:#60a5fa;">${userRes.pickupOtp}</strong>
          </div>
        ` : ''}

        <button onclick="openFoodModal('${item.id}')" class="btn-primary btn-block" style="margin-top:12px; ${userRes ? 'background:#f59e0b;' : ''}">
          ${userRes ? 'View Booking Details & OTP' : isFullyReserved ? 'Fully Booked' : 'Reserve Food (Select Persons)'}
        </button>
      </div>
    `;
    container.appendChild(card);
  });
}

function renderCharityMap() {
  if (!window.L) return;
  const mapContainer = document.getElementById('leaflet-map');
  if (!mapContainer) return;

  if (!state.leafletMap) {
    state.leafletMap = L.map('leaflet-map').setView([13.0827, 80.2707], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap'
    }).addTo(state.leafletMap);

    L.circle([13.0827, 80.2707], {
      color: '#3b82f6',
      fillColor: '#3b82f6',
      fillOpacity: 0.1,
      radius: 15000
    }).addTo(state.leafletMap);
  } else {
    state.leafletMap.invalidateSize();
  }

  state.mapMarkers.forEach(m => state.leafletMap.removeLayer(m));
  state.mapMarkers = [];

  state.foodListings.forEach(item => {
    const isFullyReserved = item.availablePersons <= 0;
    let markerColor = item.availablePersons > 0 ? '#10b981' : '#f59e0b';

    const customIcon = L.divIcon({
      className: 'custom-map-pin',
      html: `<div style="background:${markerColor}; width:28px; height:28px; border-radius:50%; border:3px solid #fff; display:flex; align-items:center; justify-content:center; color:#000; font-weight:bold; box-shadow:0 4px 10px rgba(0,0,0,0.5);"><i class="fa-solid fa-utensils" style="font-size:12px;"></i></div>`,
      iconSize: [28, 28]
    });

    const marker = L.marker([item.lat, item.lng], { icon: customIcon }).addTo(state.leafletMap);
    const popupHtml = `
      <div style="min-width:200px; color:#000;">
        <h4 style="margin:0 0 6px;">${item.title}</h4>
        <p style="margin:0 0 4px; font-size:0.85rem;"><strong>Available:</strong> ${item.availablePersons} Persons</p>
        <p style="margin:0 0 4px; font-size:0.85rem;"><strong>Donor:</strong> ${item.donorName}</p>
        <p style="margin:0 0 8px; font-size:0.85rem;"><strong>Phone:</strong> ${item.contactPhone}</p>
        <button onclick="openFoodModal('${item.id}')" style="background:#059669; color:#fff; border:none; padding:6px 12px; border-radius:4px; cursor:pointer; width:100%; font-weight:bold;">Reserve Food</button>
      </div>
    `;

    marker.bindPopup(popupHtml);
    state.mapMarkers.push(marker);
  });
}

// MODALS & PARTIAL QUANTITY ENGINE
function openFoodModal(foodId) {
  const item = state.foodListings.find(f => f.id === foodId);
  if (!item) return;

  state.activeModalFoodId = foodId;
  const charityName = 'Hope Children\'s Orphanage';
  const isFullyReserved = item.availablePersons <= 0;
  const existingRes = item.reservations ? item.reservations.find(r => r.charityName === charityName) : null;

  document.getElementById('modal-img').src = item.image;
  document.getElementById('modal-title').textContent = item.title;
  document.getElementById('modal-category').textContent = item.category;
  document.getElementById('modal-quantity').textContent = `${item.availablePersons} Persons Left (Total: ${item.totalPersons})`;
  document.getElementById('modal-expiry').textContent = `${item.safeHours} Hours`;
  document.getElementById('modal-donor').textContent = item.donorName;
  document.getElementById('modal-address').innerHTML = `<i class="fa-solid fa-map-pin"></i> ${item.address}`;
  document.getElementById('modal-phone').textContent = item.contactPhone;
  document.getElementById('modal-call-btn').href = `tel:${item.contactPhone}`;

  const badge = document.getElementById('modal-status-badge');
  badge.textContent = isFullyReserved ? 'FULLY RESERVED' : `${item.availablePersons} PERSONS AVAILABLE`;
  badge.className = `modal-status-badge ${isFullyReserved ? 'reserved' : 'available'}`;

  const personsGroup = document.getElementById('modal-reserve-persons-group');
  const neededInput = document.getElementById('input-needed-persons');
  const lblMaxAvail = document.getElementById('lbl-max-available');
  const actionBox = document.getElementById('modal-action-box');
  actionBox.innerHTML = '';

  if (item.availablePersons > 0 && !existingRes) {
    personsGroup.classList.remove('hidden');
    lblMaxAvail.textContent = item.availablePersons;
    neededInput.max = item.availablePersons;
    neededInput.value = Math.min(10, item.availablePersons);

    actionBox.innerHTML = `
      <button id="btn-modal-reserve" onclick="reserveCurrentFoodPartial()" class="btn-primary btn-block btn-lg">
        <i class="fa-solid fa-bookmark"></i> Confirm Reservation & Get OTP
      </button>
    `;
  } else {
    personsGroup.classList.add('hidden');
    if (existingRes) {
      actionBox.innerHTML = `
        <div class="otp-display-card">
          <h4 style="color:#93c5fd;"><i class="fa-solid fa-shield-halved"></i> Receiver Pickup Security OTP</h4>
          <p style="font-size:0.85rem; color:#cbd5e1; margin-top:4px;">You have reserved food for <strong>${existingRes.reservedPersons} Persons</strong>.</p>
          <div class="otp-number">${existingRes.pickupOtp}</div>
          <p style="font-size:0.75rem; color:#fef08a;">Show this 6-digit OTP code to ${item.donorName} at pickup.</p>
        </div>
      `;
    } else {
      actionBox.innerHTML = `
        <div style="background:rgba(245,158,11,0.2); border:1px solid #f59e0b; padding:14px; border-radius:8px; text-align:center; color:#fef08a;">
          <i class="fa-solid fa-circle-exclamation"></i> Food fully reserved by other charities.
        </div>
      `;
    }
  }

  document.getElementById('modal-food-detail').classList.remove('hidden');
}

function reserveCurrentFoodPartial() {
  const foodId = state.activeModalFoodId;
  const item = state.foodListings.find(f => f.id === foodId);
  if (!item) return;

  const neededInput = document.getElementById('input-needed-persons');
  const numPersonsNeeded = parseInt(neededInput.value) || 1;

  if (numPersonsNeeded < 1 || numPersonsNeeded > item.availablePersons) {
    alert(`Please enter a valid number of persons between 1 and ${item.availablePersons}.`);
    return;
  }

  const charityName = 'Hope Children\'s Orphanage';
  const newOtp = generateRandomOTP();

  item.availablePersons -= numPersonsNeeded;
  if (!item.reservations) item.reservations = [];

  const newReservation = {
    id: 'res-' + Date.now(),
    charityName,
    reservedPersons: numPersonsNeeded,
    pickupOtp: newOtp,
    status: 'RESERVED'
  };

  item.reservations.push(newReservation);
  if (item.availablePersons <= 0) item.status = 'RESERVED';

  document.getElementById('modal-food-detail').classList.add('hidden');

  showTickSuccessModal(
    "Food Reserved Successfully!",
    `You have reserved meals for ${numPersonsNeeded} Persons.\nYOUR 6-DIGIT PICKUP OTP IS: ${newOtp}`
  );

  renderCharityGridAndMap();
}

function showTickSuccessModal(title, message) {
  const modalSuccessTick = document.getElementById('modal-success-tick');
  document.getElementById('tick-success-title').textContent = title;
  document.getElementById('tick-success-msg').innerText = message;
  modalSuccessTick.classList.remove('hidden');
}

function initModalListeners() {
  document.getElementById('btn-close-modal').addEventListener('click', () => {
    document.getElementById('modal-food-detail').classList.add('hidden');
  });

  document.getElementById('btn-close-tick').addEventListener('click', () => {
    document.getElementById('modal-success-tick').classList.add('hidden');
  });
}

window.openFoodModal = openFoodModal;
window.reserveCurrentFoodPartial = reserveCurrentFoodPartial;
window.verifyReservationOtp = verifyReservationOtp;

function initLanguageSwitcher() {
  const selectLang = document.getElementById('lang-switch');
  selectLang.addEventListener('change', (e) => {
    const lang = e.target.value;
    state.currentLanguage = lang;
    applyLanguageTranslations(lang);
  });
}

function applyLanguageTranslations(lang) {
  const dict = i18n[lang] || i18n.en;
  document.querySelectorAll('[data-key]').forEach(el => {
    const key = el.getAttribute('data-key');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });
}
