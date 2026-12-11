const STORAGE_KEY = "nspm_portal_submissions_v1";
const DOSSIERS_KEY = "nspm_portal_dossiers_v1";
const ADMIN_SESSION_KEY = "nspm_hr_admin_session_v1";
const NAV_STATE_KEY = "nspm_portal_nav_state_v1";
const PROXY_ENDPOINT = "/api/supabase";

const DEPARTMENTS = [
  "Unassigned (Pending HR)",
  "Human Resources & Admin",
  "Finance & Accounts",
  "Information & Communication Technology (ICT)",
  "Security & Compliance",
  "Operations & Minting",
  "Internal Audit & Risk"
];

const NIGERIA_STATES_LGAS = {
  "Abia State": [
    "Aba North", "Aba South", "Arochukwu", "Bende", "Ikwuano", "Isiala Ngwa North",
    "Isiala Ngwa South", "Isuikwuato", "Obi Ngwa", "Ohafia", "Osisioma", "Ugwunagbo",
    "Ukwa East", "Ukwa West", "Umuahia North", "Umuahia South", "Umu Nneochi"
  ],
  "Adamawa State": [
    "Demsa", "Fufure", "Ganye", "Gayuk", "Gombi", "Grie", "Hong", "Jada", "Lamurde",
    "Madagali", "Maiha", "Mayo-Belwa", "Michika", "Mubi North", "Mubi South", "Numan",
    "Shelleng", "Song", "Toungo", "Yola North", "Yola South"
  ],
  "Akwa Ibom State": [
    "Abak", "Eastern Obolo", "Eket", "Esit Eket", "Essien Udim", "Etim Ekpo", "Etinan",
    "Ibeno", "Ibesikpo Asutan", "Ibiono-Ibom", "Ika", "Ikono", "Ikot Abasi", "Ikot Ekpene",
    "Ini", "Itu", "Mbo", "Mkpat-Enin", "Nsit-Atai", "Nsit-Ibom", "Nsit-Ubium", "Obot Akara",
    "Okobo", "Onna", "Oron", "Oruk Anam", "Udung-Uko", "Ukanafun", "Uruan",
    "Urue-Offong/Oruko", "Uyo"
  ],
  "Anambra State": [
    "Aguata", "Anambra East", "Anambra West", "Anaocha", "Awka North", "Awka South",
    "Ayamelum", "Dunukofia", "Ekwusigo", "Idemili North", "Idemili South", "Ihiala",
    "Njikoka", "Nnewi North", "Nnewi South", "Ogbaru", "Onitsha North", "Onitsha South",
    "Orumba North", "Orumba South", "Oyi"
  ],
  "Bauchi State": [
    "Alkaleri", "Bauchi", "Bogoro", "Damban", "Darazo", "Dass", "Gamawa", "Ganjuwa",
    "Giade", "Itas/Gadau", "Jama'are", "Katagum", "Kirfi", "Misau", "Ningi", "Shira",
    "Tafawa Balewa", "Toro", "Warji", "Zaki"
  ],
  "Bayelsa State": [
    "Brass", "Ekeremor", "Kolokuma/Opokuma", "Nembe", "Ogbia", "Sagbama",
    "Southern Ijaw", "Yenagoa"
  ],
  "Benue State": [
    "Ado", "Agatu", "Apa", "Buruku", "Gboko", "Guma", "Gwer East", "Gwer West",
    "Katsina-Ala", "Konshisha", "Kwande", "Logo", "Makurdi", "Obi", "Ogbadibo",
    "Ohimini", "Oju", "Okpokwu", "Otukpo", "Tarka", "Ukum", "Ushongo", "Vandeikya"
  ],
  "Borno State": [
    "Abadam", "Askira/Uba", "Bama", "Bayo", "Biu", "Chibok", "Damboa", "Dikwa",
    "Gubio", "Guzamala", "Gwoza", "Hawul", "Jere", "Kaga", "Kala/Balge", "Konduga",
    "Kukawa", "Kwaya Kusar", "Mafa", "Magumeri", "Maiduguri", "Marte", "Mobbar",
    "Monguno", "Ngala", "Nganzai", "Shani"
  ],
  "Cross River State": [
    "Abi", "Akamkpa", "Akpabuyo", "Bakassi", "Bekwarra", "Biase", "Boki",
    "Calabar Municipal", "Calabar South", "Etung", "Ikom", "Obanliku", "Obubra",
    "Obudu", "Odukpani", "Ogoja", "Yakuur", "Yala"
  ],
  "Delta State": [
    "Aniocha North", "Aniocha South", "Bomadi", "Burutu", "Ethiope East", "Ethiope West",
    "Ika North East", "Ika South", "Isoko North", "Isoko South", "Ndokwa East",
    "Ndokwa West", "Okpe", "Oshimili North", "Oshimili South", "Patani", "Sapele",
    "Udu", "Ughelli North", "Ughelli South", "Ukwuani", "Uvwie", "Warri North",
    "Warri South", "Warri South West"
  ],
  "Ebonyi State": [
    "Abakaliki", "Afikpo North", "Afikpo South", "Ebonyi", "Ezza North", "Ezza South",
    "Ikwo", "Ishielu", "Ivo", "Izzi", "Ohaozara", "Ohaukwu", "Onicha"
  ],
  "Edo State": [
    "Akoko-Edo", "Egor", "Esan Central", "Esan North-East", "Esan South-East",
    "Esan West", "Etsako Central", "Etsako East", "Etsako West", "Igueben", "Ikpoba-Okha",
    "Oredo", "Orhionmwon", "Ovia North-East", "Ovia South-West", "Owan East", "Owan West",
    "Uhunmwonde"
  ],
  "Ekiti State": [
    "Ado-Ekiti", "Efon", "Ekiti East", "Ekiti South-West", "Ekiti West", "Emure",
    "Gbonyin", "Ido-Osi", "Ijero", "Ikere", "Ikole", "Ilejemeje", "Irepodun/Ifelodun",
    "Ise/Orun", "Moba", "Oye"
  ],
  "Enugu State": [
    "Aninri", "Awgu", "Enugu East", "Enugu North", "Enugu South", "Ezeagu", "Igbo Etiti",
    "Igbo Eze North", "Igbo Eze South", "Isi Uzo", "Nkanu East", "Nkanu West", "Nsukka",
    "Oji River", "Udenu", "Udi", "Uzo-Uwani"
  ],
  "Federal Capital Territory (FCT)": [
    "Abaji", "Abuja Municipal Area Council (AMAC)", "Bwari", "Gwagwalada", "Kuje", "Kwali"
  ],
  "Gombe State": [
    "Akko", "Balanga", "Billiri", "Dukku", "Funakaye", "Gombe", "Kaltungo", "Kwami",
    "Nafada", "Shongom", "Yamaltu/Deba"
  ],
  "Imo State": [
    "Aboh Mbaise", "Ahiazu Mbaise", "Ehime Mbano", "Ezinihitte", "Ideato North",
    "Ideato South", "Ihitte/Uboma", "Ikeduru", "Isiala Mbano", "Isu", "Mbaitoli",
    "Ngor Okpala", "Njaba", "Nkwerre", "Nwangele", "Obowo", "Oguta", "Ohaji/Egbema",
    "Okigwe", "Orlu", "Orsu", "Oru East", "Oru West", "Owerri Municipal",
    "Owerri North", "Owerri West", "Unuimo"
  ],
  "Jigawa State": [
    "Auyo", "Babura", "Biriniwa", "Birnin Kudu", "Buji", "Dutse", "Gagarawa", "Garki",
    "Gumel", "Guri", "Gwaram", "Gwiwa", "Hadejia", "Jahun", "Kafin Hausa", "Kazaure",
    "Kiri Kasama", "Kiyawa", "Maigatari", "Malam Madori", "Miga", "Ringim", "Roni",
    "Sule Tankarkar", "Taura", "Yankwashi"
  ],
  "Kaduna State": [
    "Birnin Gwari", "Chikun", "Giwa", "Igabi", "Ikara", "Jaba", "Jema'a", "Kachia",
    "Kaduna North", "Kaduna South", "Kagarko", "Kajuru", "Kaura", "Kauru", "Kubau",
    "Kudan", "Lere", "Makarfi", "Sabon Gari", "Sanga", "Soba", "Zangon Kataf", "Zaria"
  ],
  "Kano State": [
    "Ajingi", "Albasu", "Bagwai", "Bebeji", "Bichi", "Bunkure", "Dala", "Dambatta",
    "Dawakin Kudu", "Dawakin Tofa", "Doguwa", "Fagge", "Gabasawa", "Garko", "Garun Mallam",
    "Gaya", "Gezawa", "Gwale", "Gwarzo", "Kabo", "Kano Municipal", "Karaye", "Kibiya",
    "Kiru", "Kumbotso", "Kunchi", "Kura", "Madobi", "Makoda", "Minjibir", "Nassarawa",
    "Rano", "Rimin Gado", "Rogo", "Shanono", "Sumaila", "Takai", "Tarauni", "Tofa",
    "Tsanyawa", "Tudun Wada", "Ungogo", "Warawa", "Wudil"
  ],
  "Katsina State": [
    "Bakori", "Batagarawa", "Batsari", "Baure", "Bindawa", "Charanchi", "Dandume",
    "Danja", "Dan Musa", "Daura", "Dutsi", "Dutsin-Ma", "Faskari", "Funtua", "Ingawa",
    "Jibia", "Kafur", "Kaita", "Kankara", "Kankia", "Katsina", "Kurfi", "Kusada",
    "Mai'Adua", "Malumfashi", "Mani", "Mashi", "Matazu", "Musawa", "Rimi", "Sabuwa",
    "Safana", "Sandamu", "Zango"
  ],
  "Kebbi State": [
    "Aleiro", "Arewa Dandi", "Argungu", "Augie", "Bagudo", "Birnin Kebbi", "Bunza",
    "Dandi", "Fakai", "Gwandu", "Jega", "Kalgo", "Koko/Besse", "Maiyama", "Ngaski",
    "Sakaba", "Shanga", "Suru", "Wasagu/Danko", "Yauri", "Zuru"
  ],
  "Kogi State": [
    "Adavi", "Ajaokuta", "Dekina", "Ibaji", "Idah", "Igalamela-Odolu", "Ijumu",
    "Kabba/Bunu", "Kogi", "Lokoja", "Mopa-Muro", "Ofu", "Ogori/Magongo", "Okehi",
    "Okene", "Olamaboro", "Omala", "Yagba East", "Yagba West"
  ],
  "Kwara State": [
    "Asa", "Baruten", "Edu", "Ekiti", "Ifelodun", "Ilorin East", "Ilorin South",
    "Ilorin West", "Irepodun", "Isin", "Kaiama", "Moro", "Offa", "Oke Ero", "Oyun",
    "Pategi"
  ],
  "Lagos State": [
    "Agege", "Ajeromi-Ifelodun", "Alimosho", "Amuwo-Odofin", "Apapa", "Badagry", "Epe",
    "Eti-Osa", "Ibeju-Lekki", "Ifako-Ijaiye", "Ikeja", "Ikorodu", "Kosofe", "Lagos Island",
    "Lagos Mainland", "Mushin", "Ojo", "Oshodi-Isolo", "Shomolu", "Surulere"
  ],
  "Nasarawa State": [
    "Akwanga", "Awe", "Doma", "Karu", "Keana", "Keffi", "Kokona", "Lafia", "Nasarawa",
    "Nasarawa Egon", "Obi", "Toto", "Wamba"
  ],
  "Niger State": [
    "Agaie", "Agwara", "Bida", "Borgu", "Bosso", "Chanchaga", "Edati", "Gbako",
    "Gurara", "Katcha", "Kontagora", "Lapai", "Lavun", "Magama", "Mariga", "Mashegu",
    "Mokwa", "Moya", "Paikoro", "Rafi", "Rijau", "Shiroro", "Suleja", "Tafa", "Wushishi"
  ],
  "Ogun State": [
    "Abeokuta North", "Abeokuta South", "Ado-Odo/Ota", "Ewekoro", "Ifo", "Ijebu East",
    "Ijebu North", "Ijebu North East", "Ijebu Ode", "Ikenne", "Imeko-Afon", "Ipokia",
    "Obafemi-Owode", "Odeda", "Odogbolu", "Remo North", "Shagamu", "Yewa North",
    "Yewa South"
  ],
  "Ondo State": [
    "Akoko North-East", "Akoko North-West", "Akoko South-East", "Akoko South-West",
    "Akure North", "Akure South", "Ese Odo", "Idanre", "Ifedore", "Ilaje", "Ile Oluji/Okeigbo",
    "Irele", "Odigbo", "Okitipupa", "Ondo East", "Ondo West", "Ose", "Owo"
  ],
  "Osun State": [
    "Atakunmosa East", "Atakunmosa West", "Aiyedaade", "Aiyedire", "Boluwaduro",
    "Boripe", "Ede North", "Ede South", "Egbedore", "Ejigbo", "Ife Central", "Ife East",
    "Ife North", "Ife South", "Ifedayo", "Ifelodun", "Ila", "Ilesa East", "Ilesa West",
    "Irepodun", "Irewole", "Isokan", "Iwo", "Obokun", "Odo Otin", "Ola Oluwa",
    "Olorunda", "Oriade", "Orolu", "Osogbo"
  ],
  "Oyo State": [
    "Afijio", "Akinyele", "Atiba", "Atisbo", "Egbeda", "Ibadan North", "Ibadan North-East",
    "Ibadan North-West", "Ibadan South-East", "Ibadan South-West", "Ibarapa Central",
    "Ibarapa East", "Ibarapa North", "Ido", "Irepo", "Iseyin", "Itesiwaju", "Iwajowa",
    "Kajola", "Lagelu", "Ogbomosho North", "Ogbomosho South", "Ogo Oluwa", "Olorunsogo",
    "Oluyole", "Ona Ara", "Orelope", "Ori Ire", "Oyo East", "Oyo West", "Saki East",
    "Saki West", "Surulere"
  ],
  "Plateau State": [
    "Barkin Ladi", "Bassa", "Bokkos", "Jos East", "Jos North", "Jos South", "Kanam",
    "Kanke", "Langtang North", "Langtang South", "Mangu", "Mikang", "Pankshin",
    "Qua'an Pan", "Riyom", "Shendam", "Wase"
  ],
  "Rivers State": [
    "Abua/Odual", "Ahoada East", "Ahoada West", "Akuku-Toru", "Andoni", "Asari-Toru",
    "Bonny", "Degema", "Eleme", "Emohua", "Etche", "Gokana", "Ikwerre", "Khana",
    "Obio/Akpor", "Ogba/Egbema/Ndoni", "Ogu/Bolo", "Okrika", "Omuma", "Opobo/Nkoro",
    "Oyigbo", "Port Harcourt", "Tai"
  ],
  "Sokoto State": [
    "Binji", "Bodinga", "Dange Shuni", "Gada", "Goronyo", "Gudu", "Gwadabawa", "Illela",
    "Isa", "Kebbe", "Kware", "Rabah", "Sabon Birni", "Shagari", "Silame", "Sokoto North",
    "Sokoto South", "Tambuwal", "Tangaza", "Tureta", "Wamako", "Wurno", "Yabo"
  ],
  "Taraba State": [
    "Ardo Kola", "Bali", "Donga", "Gashaka", "Gassol", "Ibi", "Jalingo", "Karim Lamido",
    "Kurmi", "Lau", "Sardauna", "Takum", "Ussa", "Wukari", "Yorro", "Zing"
  ],
  "Yobe State": [
    "Bade", "Bursari", "Damaturu", "Fika", "Fune", "Geidam", "Gujba", "Gulani", "Jakusko",
    "Karasuwa", "Machina", "Nangere", "Nguru", "Potiskum", "Tarmuwa", "Yunusari", "Yusufari"
  ],
  "Zamfara State": [
    "Anka", "Bakura", "Birnin Magaji/Kiyaw", "Bukkuyum", "Bungudu", "Chafe", "Gummi",
    "Gusau", "Kaura Namoda", "Maradun", "Maru", "Shinkafi", "Talata Mafara", "Zurmi"
  ]
};

const FALLBACK_COUNTRIES = [
  "Nigeria", "Ghana", "Kenya", "South Africa", "United Kingdom", "United States",
  "Canada", "Germany", "France", "India", "China", "Brazil", "Australia",
  "United Arab Emirates", "Egypt", "Rwanda", "Ethiopia", "Cameroon", "Senegal",
  "Côte d'Ivoire", "Benin", "Niger", "Chad", "Togo", "Uganda", "Tanzania", "Zambia"
];

const FALLBACK_UNIVERSITIES = [
  "University of Lagos (UNILAG)",
  "University of Ibadan (UI)",
  "Ahmadu Bello University (ABU)",
  "University of Nigeria, Nsukka (UNN)",
  "Obafemi Awolowo University (OAU)",
  "Covenant University",
  "University of Benin (UNIBEN)",
  "University of Ilorin (UNILORIN)",
  "Lagos State University (LASU)",
  "Federal University of Technology, Minna (FUTMINNA)",
  "University of Port Harcourt (UNIPORT)",
  "Bayero University Kano (BUK)",
  "University of Ghana",
  "Kwame Nkrumah University of Science and Technology (KNUST)",
  "University of Nairobi",
  "University of Cape Town",
  "University of Oxford",
  "University of Cambridge",
  "Harvard University",
  "Massachusetts Institute of Technology (MIT)",
  "Stanford University",
  "University of Toronto"
];

let state = {
  submissions: [],
  dossiers: {},
  countries: [],
  globalUniversities: [...FALLBACK_UNIVERSITIES],
  activeEmail: null,
  currentView: "home",
  currentSection: "personal",
  refereePopupShownForSession: false,
  adminSession: null
};

// --- SERVERLESS PROXY CALLER ---
async function callSupabaseProxy({ path, method = "GET", body = null, useAdminToken = false, prefer = null }) {
  const payload = {
    path,
    method,
    body,
    adminToken: useAdminToken && isAdminAuthenticated() ? state.adminSession.access_token : null,
    prefer
  };

  return fetch(PROXY_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}

// --- INITIALIZATION & REFRESH RESTORATION ---
document.addEventListener("DOMContentLoaded", async () => {
  loadLocalState();
  loadAdminSession();
  initCountriesDropdown();
  renderRefereeCards();
  attachFilePreviewListeners();
  updateSocialCount();
  populateGlobalUniversitiesDatalist(FALLBACK_UNIVERSITIES);
  fetchGlobalUniversitiesDirectory();
  await restoreNavStateOnRefresh();
});

function saveNavState() {
  try {
    sessionStorage.setItem(
      NAV_STATE_KEY,
      JSON.stringify({
        currentView: state.currentView,
        currentSection: state.currentSection,
        activeEmail: state.activeEmail
      })
    );
  } catch (err) {
    console.error("Failed to save navigation state:", err);
  }
}

function loadNavState() {
  try {
    const raw = sessionStorage.getItem(NAV_STATE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

async function restoreNavStateOnRefresh() {
  const saved = loadNavState();
  if (!saved || !saved.currentView || saved.currentView === "home") {
    return;
  }

  state.activeEmail = saved.activeEmail || null;
  state.currentSection = saved.currentSection || "personal";

  if (saved.currentView === "admin") {
    navigateTo("admin", true);
    return;
  }

  if (state.activeEmail) {
    let rec = state.submissions.find(
      (s) => normalizeEmail(s.email) === normalizeEmail(state.activeEmail)
    );
    const remoteRec = await fetchSubmissionByEmailFromSupabase(state.activeEmail);
    if (remoteRec) {
      upsertLocalSubmission(remoteRec);
      rec = remoteRec;
    }

    if (saved.currentView === "temp-dashboard" && rec) {
      renderTempDashboard(rec);
      navigateTo("temp-dashboard", true);
      return;
    }

    if (saved.currentView === "otp-account") {
      const otpInput = document.getElementById("otpEmail");
      if (otpInput) otpInput.value = state.activeEmail;
      navigateTo("otp-account", true);
      return;
    }

    if (saved.currentView === "onboarding" && rec) {
      openOnboardingDashboard(rec, state.currentSection, true);
      return;
    }
  }

  if (["corps-intake", "job-intake"].includes(saved.currentView)) {
    navigateTo(saved.currentView, true);
  }
}

function loadLocalState() {
  try {
    const savedSubs = localStorage.getItem(STORAGE_KEY);
    const savedDossiers = localStorage.getItem(DOSSIERS_KEY);
    if (savedSubs) state.submissions = JSON.parse(savedSubs);
    if (savedDossiers) state.dossiers = JSON.parse(savedDossiers);
  } catch (err) {
    console.error("Failed to load local state:", err);
  }
}

function saveLocalState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.submissions));
  localStorage.setItem(DOSSIERS_KEY, JSON.stringify(state.dossiers));
}

function upsertLocalSubmission(record) {
  if (!record || !record.email) return;
  const idx = state.submissions.findIndex(
    (s) => normalizeEmail(s.email) === normalizeEmail(record.email)
  );
  if (idx >= 0) {
    state.submissions[idx] = { ...state.submissions[idx], ...record };
  } else {
    state.submissions.unshift(record);
  }
  saveLocalState();
}

function loadAdminSession() {
  try {
    const raw = sessionStorage.getItem(ADMIN_SESSION_KEY);
    if (raw) state.adminSession = JSON.parse(raw);
  } catch (err) {
    console.error("Failed to load admin session:", err);
  }
}

function saveAdminSession(sessionObj) {
  state.adminSession = sessionObj;
  if (sessionObj) {
    sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(sessionObj));
  } else {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
  }
}

function isAdminAuthenticated() {
  return Boolean(
    state.adminSession &&
      state.adminSession.access_token &&
      state.adminSession.user_id
  );
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 4200);
}

// --- COUNTRIES, STATES & LGAs ---
function buildAllCountriesList() {
  const set = new Set(FALLBACK_COUNTRIES);
  if (typeof Intl !== "undefined" && typeof Intl.DisplayNames === "function") {
    const dn = new Intl.DisplayNames(["en"], { type: "region" });
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    for (let i = 0; i < letters.length; i++) {
      for (let j = 0; j < letters.length; j++) {
        const code = letters[i] + letters[j];
        const name = dn.of(code);
        if (name && name !== code && !/^[A-Z]{2}$/.test(name)) {
          set.add(name);
        }
      }
    }
  }
  const rest = Array.from(set)
    .filter((c) => c !== "Nigeria")
    .sort((a, b) => a.localeCompare(b));
  return ["Nigeria", ...rest];
}

function initCountriesDropdown() {
  state.countries = buildAllCountriesList();
  const sel = document.getElementById("pNationality");
  if (!sel) return;

  sel.innerHTML = `<option value="">-- Select Country --</option>`;
  state.countries.forEach((country) => {
    const opt = document.createElement("option");
    opt.value = country;
    opt.textContent = country;
    sel.appendChild(opt);
  });
}

function handleNationalityChange(selectedState = "", selectedLga = "") {
  const country = document.getElementById("pNationality").value;
  const stateSel = document.getElementById("pStateOrigin");
  const lgaSel = document.getElementById("pLga");

  stateSel.innerHTML = `<option value="">-- Select State / Region --</option>`;
  lgaSel.innerHTML = `<option value="">-- Select LGA / District --</option>`;

  if (!country) return;

  if (country === "Nigeria") {
    Object.keys(NIGERIA_STATES_LGAS).forEach((st) => {
      const opt = document.createElement("option");
      opt.value = st;
      opt.textContent = st;
      stateSel.appendChild(opt);
    });
  } else {
    const genericStates = [
      `${country} — Capital / Central Region`,
      `${country} — Northern Region`,
      `${country} — Southern Region`,
      `${country} — Eastern Region`,
      `${country} — Western Region`,
      `Other (${country})`
    ];
    genericStates.forEach((st) => {
      const opt = document.createElement("option");
      opt.value = st;
      opt.textContent = st;
      stateSel.appendChild(opt);
    });
  }

  if (selectedState) {
    if (!Array.from(stateSel.options).some((o) => o.value === selectedState)) {
      const customOpt = document.createElement("option");
      customOpt.value = selectedState;
      customOpt.textContent = selectedState;
      stateSel.appendChild(customOpt);
    }
    stateSel.value = selectedState;
    handleStateChange(selectedLga);
  }
}

function handleStateChange(selectedLga = "") {
  const country = document.getElementById("pNationality").value;
  const st = document.getElementById("pStateOrigin").value;
  const lgaSel = document.getElementById("pLga");

  lgaSel.innerHTML = `<option value="">-- Select LGA / District --</option>`;
  if (!st) return;

  let lgas = [];
  if (country === "Nigeria" && NIGERIA_STATES_LGAS[st]) {
    lgas = [...NIGERIA_STATES_LGAS[st]];
  } else {
    lgas = [
      `${st} Municipal / Central District`,
      `${st} North District`,
      `${st} South District`,
      `${st} East District`,
      `${st} West District`,
      `Other LGA / District`
    ];
  }

  lgas.forEach((lga) => {
    const opt = document.createElement("option");
    opt.value = lga;
    opt.textContent = lga;
    lgaSel.appendChild(opt);
  });

  if (selectedLga) {
    if (!Array.from(lgaSel.options).some((o) => o.value === selectedLga)) {
      const customLga = document.createElement("option");
      customLga.value = selectedLga;
      customLga.textContent = selectedLga;
      lgaSel.appendChild(customLga);
    }
    lgaSel.value = selectedLga;
  }
}

// --- GLOBAL UNIVERSITIES DIRECTORY ---
async function fetchGlobalUniversitiesDirectory() {
  const statusEl = document.getElementById("uniSearchStatus");
  try {
    const res = await fetch(
      "https://raw.githubusercontent.com/Hipo/university-domains-list/master/world_universities_and_domains.json"
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const list = await res.json();
    if (Array.isArray(list) && list.length > 0) {
      const formatted = Array.from(
        new Set(
          list
            .filter((u) => u && u.name)
            .map((u) => (u.country ? `${u.name} (${u.country})` : u.name))
        )
      );
      state.globalUniversities = formatted;
      populateGlobalUniversitiesDatalist(formatted.slice(0, 250));
      if (statusEl) {
        statusEl.textContent = `${formatted.length.toLocaleString()} global universities loaded — start typing to search any university.`;
      }
      return;
    }
  } catch (err) {
    console.warn("Using fallback universities list:", err);
  }
  if (statusEl) {
    statusEl.textContent = "Global universities list ready (type any university name or pick from suggestions).";
  }
}

function populateGlobalUniversitiesDatalist(items) {
  const dl = document.getElementById("globalUniversitiesList");
  if (!dl) return;
  dl.innerHTML = items
    .slice(0, 120)
    .map((name) => `<option value="${escapeHtml(name)}"></option>`)
    .join("");
}

function searchGlobalUniversities(query) {
  const q = (query || "").trim().toLowerCase();
  const statusEl = document.getElementById("uniSearchStatus");
  if (!q) {
    populateGlobalUniversitiesDatalist(state.globalUniversities.slice(0, 120));
    return;
  }
  const matches = state.globalUniversities.filter((u) => u.toLowerCase().includes(q));
  populateGlobalUniversitiesDatalist(matches.slice(0, 100));
  if (statusEl) {
    statusEl.textContent =
      matches.length > 0
        ? `${matches.length} matching institution(s) found.`
        : "No exact directory match — you can still enter your university name.";
  }
}

// --- SOCIAL MEDIA HANDLES COUNT ---
function getSocialMediaMap() {
  return {
    facebook: val("smFacebook"),
    instagram: val("smInstagram"),
    x: val("smX"),
    whatsapp: val("smWhatsapp"),
    discord: val("smDiscord"),
    linkedin_or_other: val("smLinkedin")
  };
}

function countFilledSocialMedia() {
  const map = getSocialMediaMap();
  return Object.values(map).filter((v) => v && v.length > 0).length;
}

function updateSocialCount() {
  const count = countFilledSocialMedia();
  const el = document.getElementById("socialCountStatus");
  if (!el) return;
  el.textContent = `Filled social media handles: ${count} / 2 minimum`;
  el.style.color = count >= 2 ? "var(--nspm-green)" : "var(--nspm-danger)";
  el.style.fontWeight = "600";
}

// --- NAVIGATION ---
function navigateTo(viewName, skipScroll = false) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add("active");

  state.currentView = viewName;
  saveNavState();

  if (viewName === "admin") {
    updateAdminViewState();
  }
  if (!skipScroll) {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function handleCategoryContinue() {
  const sel = document.getElementById("applicantCategory");
  const category = sel.value;
  if (!category) {
    sel.classList.add("field-invalid");
    showToast("Please select 'Corps Member' or 'Applying for Job'.");
    return;
  }
  sel.classList.remove("field-invalid");
  if (category === "corps_member") {
    navigateTo("corps-intake");
  } else {
    navigateTo("job-intake");
  }
}

// --- DUPLICATE EMAIL CHECK & INTAKE ---
function normalizeEmail(email) {
  return (email || "").trim().toLowerCase();
}

function isDuplicateEmail(email) {
  const clean = normalizeEmail(email);
  return state.submissions.some((item) => normalizeEmail(item.email) === clean);
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve(null);
    const reader = new FileReader();
    reader.onload = () => resolve({ name: file.name, dataUrl: reader.result });
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function submitCorpsIntake(event) {
  event.preventDefault();
  const fullName = document.getElementById("corpsName").value.trim();
  const email = normalizeEmail(document.getElementById("corpsEmail").value);
  const phoneNumber = document.getElementById("corpsPhone").value.trim();
  const fileInput = document.getElementById("postingLetterFile");
  const file = fileInput.files[0];

  if (!fullName || !email || !phoneNumber || !file) {
    showToast("Please complete all required (*) fields and attach your NYSC posting letter.");
    return;
  }

  const existingRemote = await fetchSubmissionByEmailFromSupabase(email);
  if (existingRemote || isDuplicateEmail(email)) {
    showToast("This email is already registered. Duplicate accounts are not allowed.");
    return;
  }

  const fileObj = await readFileAsDataUrl(file);
  const record = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    category: "corps_member",
    full_name: fullName,
    email,
    phone_number: phoneNumber,
    posting_letter_name: fileObj.name,
    posting_letter_data: fileObj.dataUrl,
    status: "pending_review",
    otp_code: null,
    otp_verified: false,
    account_created: false,
    assigned_department: "Unassigned (Pending HR)",
    onboarding_status: "not_started",
    created_at: new Date().toISOString()
  };

  upsertLocalSubmission(record);
  state.activeEmail = email;
  saveNavState();
  const synced = await syncSubmissionToSupabase(record);

  document.getElementById("corpsIntakeForm").reset();
  renderTempDashboard(record);
  navigateTo("temp-dashboard");
  showToast(
    synced
      ? "Posting letter submitted! Awaiting HR review."
      : "Saved locally, but database sync failed."
  );
}

async function submitJobIntake(event) {
  event.preventDefault();
  const fullName = document.getElementById("jobName").value.trim();
  const email = normalizeEmail(document.getElementById("jobEmail").value);
  const phoneNumber = document.getElementById("jobPhone").value.trim();
  const jobRole = document.getElementById("jobRole").value.trim();
  const cvInput = document.getElementById("jobCvFile");
  const cvFile = cvInput.files[0];

  if (!fullName || !email || !phoneNumber || !jobRole || !cvFile) {
    showToast("Please fill in all required (*) fields and upload your CV.");
    return;
  }

  const existingRemote = await fetchSubmissionByEmailFromSupabase(email);
  if (existingRemote) {
    upsertLocalSubmission(existingRemote);
    state.activeEmail = email;
    saveNavState();
    openOnboardingDashboard(existingRemote);
    return;
  }

  if (isDuplicateEmail(email)) {
    const existing = state.submissions.find((s) => normalizeEmail(s.email) === email);
    if (existing) {
      state.activeEmail = email;
      saveNavState();
      openOnboardingDashboard(existing);
      return;
    }
  }

  const cvObj = await readFileAsDataUrl(cvFile);
  const record = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    category: "job_applicant",
    full_name: fullName,
    email,
    phone_number: phoneNumber,
    job_role: jobRole,
    posting_letter_name: `CV: ${cvObj.name}`,
    posting_letter_data: cvObj.dataUrl,
    status: "pending_review",
    otp_code: null,
    otp_verified: false,
    account_created: true,
    assigned_department: "Unassigned (Pending HR)",
    onboarding_status: "in_progress",
    created_at: new Date().toISOString()
  };

  upsertLocalSubmission(record);
  state.activeEmail = email;
  saveNavState();
  await syncSubmissionToSupabase(record);

  document.getElementById("jobIntakeForm").reset();
  openOnboardingDashboard(record);
  showToast("CV uploaded! Welcome to your NSPM Onboarding Dashboard.");
}

// --- TEMPORARY DASHBOARD & OTP ---
function renderTempDashboard(record) {
  const badge = document.getElementById("tempStatusBadge");
  const details = document.getElementById("tempDetails");
  const box = document.getElementById("tempDecisionBox");

  details.innerHTML = `
    <div class="summary-item"><small>Full Name</small><strong>${escapeHtml(record.full_name)}</strong></div>
    <div class="summary-item"><small>Email Address</small><strong>${escapeHtml(record.email)}</strong></div>
    <div class="summary-item"><small>Phone Number</small><strong>${escapeHtml(record.phone_number)}</strong></div>
    <div class="summary-item"><small>Posting Letter</small><strong>${escapeHtml(record.posting_letter_name || "Uploaded")}</strong></div>
  `;

  if (record.status === "accepted") {
    badge.textContent = "Accepted by HR";
    badge.className = "status-pill accepted";
    box.innerHTML = `
      <h3>Congratulations, ${escapeHtml(record.full_name)}!</h3>
      <p>
        Your NYSC posting letter has been <strong>accepted</strong> by Human Resources. An OTP has been assigned to your registered
        email (<strong>${escapeHtml(record.email)}</strong>) / phone (<strong>${escapeHtml(record.phone_number)}</strong>).
      </p>
      <p class="muted">Your OTP: <strong>${escapeHtml(record.otp_code || "")}</strong></p>
      <button type="button" class="btn btn-primary" onclick="goToOtpAccount('${escapeJs(record.email)}')">
        Proceed to Create Onboarding Account &rarr;
      </button>
    `;
  } else if (record.status === "rejected") {
    badge.textContent = "Rejected by HR";
    badge.className = "status-pill rejected";
    box.innerHTML = `
      <h3>Application Rejected</h3>
      <p>
        Unfortunately, your posting submission was <strong>rejected</strong> by Human Resources. Please contact NSPM Human Resources
        for further clarification.
      </p>
      <button type="button" class="btn btn-outline btn-sm" onclick="refreshTempStatus('${escapeJs(record.email)}')">
        Check Again
      </button>
    `;
  } else {
    badge.textContent = "Pending HR Review";
    badge.className = "status-pill pending";
    box.innerHTML = `
      <h3>Awaiting HR Verification</h3>
      <p>
        Your posting letter is currently under review by the Human Resources Department. Once accepted or rejected, your
        updated decision will appear here.
      </p>
      <button type="button" class="btn btn-outline btn-sm" onclick="refreshTempStatus('${escapeJs(record.email)}')">
        Check for Update
      </button>
    `;
  }
}

async function refreshTempStatus(email) {
  const cleanEmail = normalizeEmail(email);
  const remoteRec = await fetchSubmissionByEmailFromSupabase(cleanEmail);
  if (remoteRec) {
    upsertLocalSubmission(remoteRec);
    renderTempDashboard(remoteRec);
    showToast(`Status updated: ${remoteRec.status.replace("_", " ").toUpperCase()}`);
    return;
  }

  const localRec = state.submissions.find((s) => normalizeEmail(s.email) === cleanEmail);
  if (localRec) {
    renderTempDashboard(localRec);
    showToast("Status refreshed.");
  } else {
    showToast("Could not find record.");
  }
}

function goToOtpAccount(email) {
  document.getElementById("otpEmail").value = email;
  navigateTo("otp-account");
}

async function verifyOtpAndCreateAccount(event) {
  event.preventDefault();
  const email = normalizeEmail(document.getElementById("otpEmail").value);
  const otpInput = document.getElementById("otpCodeInput").value.trim();
  const password = document.getElementById("accountPassword").value;

  if (password.length < 6) {
    showToast("Password must be at least 6 characters.");
    return;
  }

  try {
    const res = await callSupabaseProxy({
      path: "/rest/v1/rpc/activate_applicant_account",
      method: "POST",
      body: { p_email: email, p_otp: otpInput }
    });
    if (res.ok) {
      const rows = await res.json();
      if (Array.isArray(rows) && rows.length > 0) {
        const updated = rows[0];
        upsertLocalSubmission(updated);
        state.activeEmail = email;
        saveNavState();
        document.getElementById("otpAccountForm").reset();
        openOnboardingDashboard(updated);
        showToast("Account created! Welcome to your Onboarding Dashboard.");
        return;
      }
    }
  } catch (err) {
    console.error("OTP activation RPC error:", err);
  }

  const rec =
    (await fetchSubmissionByEmailFromSupabase(email)) ||
    state.submissions.find((s) => normalizeEmail(s.email) === email);

  if (!rec) {
    showToast("No record found for this email.");
    return;
  }

  if (rec.status !== "accepted") {
    showToast("Your application has not been accepted by HR yet.");
    return;
  }

  if (!rec.otp_code || otpInput !== rec.otp_code) {
    showToast("Invalid One-Time Passcode (OTP). Check with HR Admin Desk.");
    return;
  }

  rec.otp_verified = true;
  rec.account_created = true;
  rec.onboarding_status = "in_progress";
  upsertLocalSubmission(rec);
  state.activeEmail = email;
  saveNavState();

  document.getElementById("otpAccountForm").reset();
  openOnboardingDashboard(rec);
  showToast("Account created! Welcome to your Onboarding Dashboard.");
}

// --- ONBOARDING DASHBOARD & STRICT VALIDATION ---
function openOnboardingDashboard(record, initialSection = "personal", skipScroll = false) {
  state.activeEmail = normalizeEmail(record.email);

  document.getElementById("activeUserBanner").textContent =
    `Applicant: ${record.full_name} (${record.email}) • Status: ${record.onboarding_status.replace("_", " ").toUpperCase()}`;

  const banner = document.getElementById("postingStatusBanner");
  if (record.onboarding_status === "submitted" || record.onboarding_status === "posted") {
    banner.classList.remove("hidden");
    banner.textContent =
      record.assigned_department && record.assigned_department !== "Unassigned (Pending HR)"
        ? `HR Internal Posting Assigned: ${record.assigned_department}`
        : "Submission Received: Pending HR Decision for Internal Department Posting.";
  } else {
    banner.classList.add("hidden");
  }

  populateOnboardingForm(record.email);
  switchOnboardingSection(initialSection, true);
  navigateTo("onboarding", skipScroll);
}

function switchOnboardingSection(sectionKey, isRestore = false) {
  document.querySelectorAll(".onboarding-section").forEach((sec) => sec.classList.remove("active"));
  const target = document.getElementById(`sec-${sectionKey}`);
  if (target) target.classList.add("active");
  document.getElementById("sectionNav").value = sectionKey;

  state.currentSection = sectionKey;
  saveNavState();

  if (sectionKey === "referee" && !state.refereePopupShownForSession && !isRestore) {
    state.refereePopupShownForSession = true;
    openRefereeWarningModal();
  }
}

function toggleExtraBlock(elementId, isChecked) {
  const el = document.getElementById(elementId);
  if (!el) return;
  if (isChecked) el.classList.remove("hidden");
  else el.classList.add("hidden");
}

function calculateAgeFromDob() {
  const dobVal = document.getElementById("pDob").value;
  const ageInput = document.getElementById("pAge");
  if (!dobVal) {
    ageInput.value = "";
    return;
  }
  const dob = new Date(dobVal);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  ageInput.value = age >= 0 ? age : "";
}

function renderRefereeCards() {
  const container = document.getElementById("refereesContainer");
  container.innerHTML = "";
  for (let i = 1; i <= 3; i++) {
    container.innerHTML += `
      <div class="referee-card">
        <h4>Referee ${i}</h4>
        <div class="grid-3">
          <div class="form-group">
            <label for="ref${i}Name">Full Name *</label>
            <input type="text" id="ref${i}Name" required />
          </div>
          <div class="form-group">
            <label for="ref${i}Occupation">Occupation *</label>
            <input type="text" id="ref${i}Occupation" required />
          </div>
          <div class="form-group">
            <label for="ref${i}Relationship">Relationship with Applicant *</label>
            <input type="text" id="ref${i}Relationship" required placeholder="e.g., Former Supervisor, Mentor" />
          </div>
          <div class="form-group">
            <label for="ref${i}Phone">Phone Number *</label>
            <input type="tel" id="ref${i}Phone" required />
          </div>
          <div class="form-group span-2">
            <label for="ref${i}Address">Address *</label>
            <input type="text" id="ref${i}Address" required />
          </div>
        </div>
      </div>
    `;
  }
}

function attachFilePreviewListeners() {
  const fileInputs = [
    ["pStateDoc", "pStateDocName"],
    ["priDoc", "priDocName"],
    ["secDoc", "secDocName"],
    ["uniDoc", "uniDocName"],
    ["fslcCertFile", "fslcCertName"],
    ["fslcTestimonialFile", "fslcTestimonialName"],
    ["fslcCertFile2", "fslcCertName2"],
    ["fslcTestimonialFile2", "fslcTestimonialName2"],
    ["secScreenDocs", "secScreenDocsName"],
    ["secScreenDocs2", "secScreenDocsName2"],
    ["terDoc", "terDocName"]
  ];

  fileInputs.forEach(([inputId, labelId]) => {
    const inp = document.getElementById(inputId);
    const lbl = document.getElementById(labelId);
    if (inp && lbl) {
      inp.addEventListener("change", () => {
        inp.classList.remove("field-invalid");
        lbl.textContent = inp.files[0] ? `Selected: ${inp.files[0].name}` : "";
        autoSaveDraftLocally();
      });
    }
  });

  document.querySelectorAll("#view-onboarding input, #view-onboarding select, #view-onboarding textarea").forEach((el) => {
    el.addEventListener("input", () => {
      el.classList.remove("field-invalid");
      autoSaveDraftLocally();
    });
    el.addEventListener("change", () => {
      el.classList.remove("field-invalid");
      autoSaveDraftLocally();
    });
  });
}

function autoSaveDraftLocally() {
  if (!state.activeEmail) return;
  const email = normalizeEmail(state.activeEmail);
  state.dossiers[email] = collectDossierData();
  saveLocalState();
}

function validateOnboardingCompleteness() {
  document.querySelectorAll(".field-invalid").forEach((el) => el.classList.remove("field-invalid"));

  const sectionOrder = [
    { key: "personal", label: "1. Personal Information" },
    { key: "education", label: "2. Educational Background" },
    { key: "referee", label: "3. Referee Information" },
    { key: "security", label: "4. Security Screening" }
  ];

  for (const sec of sectionOrder) {
    const container = document.getElementById(`sec-${sec.key}`);
    if (!container) continue;

    const requiredFields = container.querySelectorAll("input[required], select[required], textarea[required]");
    for (const field of requiredFields) {
      if (field.type === "file") {
        const labelId = {
          pStateDoc: "pStateDocName",
          priDoc: "priDocName",
          secDoc: "secDocName",
          uniDoc: "uniDocName",
          fslcCertFile: "fslcCertName",
          fslcTestimonialFile: "fslcTestimonialName",
          secScreenDocs: "secScreenDocsName",
          terDoc: "terDocName"
        }[field.id];
        const hasFile = Boolean(field.files && field.files.length > 0);
        const hasSavedLabel = Boolean(labelId && document.getElementById(labelId)?.textContent.trim());
        if (!hasFile && !hasSavedLabel) {
          switchOnboardingSection(sec.key);
          field.classList.add("field-invalid");
          field.focus();
          const labelText = field.closest(".form-group")?.querySelector("label")?.textContent || field.id;
          return { ok: false, message: `Missing required upload in ${sec.label}: ${labelText.replace("*", "").trim()}` };
        }
      } else if (!String(field.value || "").trim()) {
        switchOnboardingSection(sec.key);
        field.classList.add("field-invalid");
        field.focus();
        const labelText = field.closest(".form-group")?.querySelector("label")?.textContent || field.id;
        return { ok: false, message: `Please fill required field in ${sec.label}: ${labelText.replace("*", "").trim()}` };
      }
    }

    if (sec.key === "personal") {
      const socialCount = countFilledSocialMedia();
      if (socialCount < 2) {
        switchOnboardingSection("personal");
        const socialInputs = ["smFacebook", "smInstagram", "smX", "smWhatsapp", "smDiscord", "smLinkedin"];
        socialInputs.forEach((id) => {
          const el = document.getElementById(id);
          if (el && !el.value.trim()) el.classList.add("field-invalid");
        });
        document.getElementById("smFacebook")?.focus();
        return {
          ok: false,
          message: `Please provide at least two (2) social media handles (currently ${socialCount} filled).`
        };
      }
    }

    if (sec.key === "education") {
      const extraChecks = [
        ["priMultiple", ["pri2Name", "pri2Start", "pri2End"]],
        ["secMultiple", ["sec2Name", "sec2Start", "sec2End"]]
      ];
      for (const [chkId, ids] of extraChecks) {
        if (checked(chkId)) {
          for (const id of ids) {
            const el = document.getElementById(id);
            if (el && !el.value.trim()) {
              switchOnboardingSection("education");
              el.classList.add("field-invalid");
              el.focus();
              return { ok: false, message: "Please complete all fields for your additional school." };
            }
          }
        }
      }
    }

    if (sec.key === "security") {
      if (checked("fslcTwoSchools")) {
        for (const id of ["fslcSchool2"]) {
          const el = document.getElementById(id);
          if (el && !el.value.trim()) {
            switchOnboardingSection("security");
            el.classList.add("field-invalid");
            el.focus();
            return { ok: false, message: "Please enter the second primary school name." };
          }
        }
        for (const [fId, lId] of [["fslcCertFile2", "fslcCertName2"], ["fslcTestimonialFile2", "fslcTestimonialName2"]]) {
          const inp = document.getElementById(fId);
          const hasF = Boolean(inp?.files?.length) || Boolean(document.getElementById(lId)?.textContent.trim());
          if (!hasF) {
            switchOnboardingSection("security");
            inp?.classList.add("field-invalid");
            return { ok: false, message: "Please upload the required second school FSLC document." };
          }
        }
      }

      if (checked("secTwoSchools")) {
        for (const id of ["secScreenSchool2", "secExamBody2"]) {
          const el = document.getElementById(id);
          if (el && !el.value.trim()) {
            switchOnboardingSection("security");
            el.classList.add("field-invalid");
            el.focus();
            return { ok: false, message: "Please complete the second secondary school details." };
          }
        }
        const inp2 = document.getElementById("secScreenDocs2");
        const hasF2 = Boolean(inp2?.files?.length) || Boolean(document.getElementById("secScreenDocsName2")?.textContent.trim());
        if (!hasF2) {
          switchOnboardingSection("security");
          inp2?.classList.add("field-invalid");
          return { ok: false, message: "Please upload the second secondary school document." };
        }
      }
    }
  }

  return { ok: true };
}

function collectDossierData() {
  const referees = [];
  for (let i = 1; i <= 3; i++) {
    referees.push({
      name: val(`ref${i}Name`),
      occupation: val(`ref${i}Occupation`),
      relationship: val(`ref${i}Relationship`),
      phone: val(`ref${i}Phone`),
      address: val(`ref${i}Address`)
    });
  }

  const socialMap = getSocialMediaMap();
  const formattedSocial = Object.entries(socialMap)
    .filter(([, handle]) => handle)
    .map(([platform, handle]) => `${platform}: ${handle}`)
    .join(" | ");

  return {
    personal_info: {
      first_name: val("pFirstName"),
      surname: val("pSurname"),
      last_name: val("pLastName"),
      dob: val("pDob"),
      age: val("pAge"),
      sex: val("pSex"),
      nationality: val("pNationality"),
      state_of_origin: val("pStateOrigin"),
      lga: val("pLga"),
      state_doc_name: fileNameOrLabel("pStateDoc", "pStateDocName"),
      phone: val("pPhone"),
      email: val("pEmail"),
      social_media_handles: socialMap,
      social_media: formattedSocial,
      residence_address: val("pResidenceAddress"),
      home_address: val("pHomeAddress"),
      next_of_kin: {
        name: val("nokName"),
        sex: val("nokSex"),
        phone: val("nokPhone"),
        relationship: val("nokRelationship"),
        address: val("nokAddress")
      }
    },
    education_info: {
      primary: {
        name: val("pri1Name"),
        start_year: val("pri1Start"),
        end_year: val("pri1End"),
        multiple_schools: checked("priMultiple"),
        second_name: val("pri2Name"),
        second_start_year: val("pri2Start"),
        second_end_year: val("pri2End"),
        doc_name: fileNameOrLabel("priDoc", "priDocName")
      },
      secondary: {
        name: val("sec1Name"),
        start_year: val("sec1Start"),
        end_year: val("sec1End"),
        multiple_schools: checked("secMultiple"),
        second_name: val("sec2Name"),
        second_start_year: val("sec2Start"),
        second_end_year: val("sec2End"),
        doc_name: fileNameOrLabel("secDoc", "secDocName")
      },
      tertiary: {
        school: val("uniSchool"),
        discipline: val("uniDiscipline"),
        grade: val("uniGrade"),
        year: val("uniYear"),
        doc_name: fileNameOrLabel("uniDoc", "uniDocName")
      }
    },
    referees_info: referees,
    security_screening: {
      fslc: {
        school: val("fslcSchool"),
        cert_name: fileNameOrLabel("fslcCertFile", "fslcCertName"),
        testimonial_name: fileNameOrLabel("fslcTestimonialFile", "fslcTestimonialName"),
        two_schools: checked("fslcTwoSchools"),
        second_school: val("fslcSchool2"),
        second_cert_name: fileNameOrLabel("fslcCertFile2", "fslcCertName2"),
        second_testimonial_name: fileNameOrLabel("fslcTestimonialFile2", "fslcTestimonialName2")
      },
      secondary: {
        school: val("secScreenSchool"),
        exam_body: val("secExamBody"),
        docs_name: fileNameOrLabel("secScreenDocs", "secScreenDocsName"),
        two_schools: checked("secTwoSchools"),
        second_school: val("secScreenSchool2"),
        second_exam_body: val("secExamBody2"),
        second_docs_name: fileNameOrLabel("secScreenDocs2", "secScreenDocsName2")
      },
      tertiary: {
        school: val("terSchool"),
        start_year: val("terStartYear"),
        end_year: val("terEndYear"),
        discipline: val("terDiscipline"),
        grade: val("terGrade"),
        doc_name: fileNameOrLabel("terDoc", "terDocName")
      }
    }
  };
}

function populateOnboardingForm(email) {
  const dossier = state.dossiers[normalizeEmail(email)];
  const sub = state.submissions.find((s) => normalizeEmail(s.email) === normalizeEmail(email));

  document.querySelectorAll("#view-onboarding input[type='text'], #view-onboarding input[type='email'], #view-onboarding input[type='tel'], #view-onboarding input[type='number'], #view-onboarding input[type='date'], #view-onboarding textarea").forEach((el) => {
    el.value = "";
  });
  document.querySelectorAll("#view-onboarding select:not(#sectionNav)").forEach((el) => {
    el.selectedIndex = 0;
  });
  document.querySelectorAll("#view-onboarding input[type='checkbox']").forEach((el) => {
    el.checked = false;
  });
  document.querySelectorAll(".file-label").forEach((el) => {
    el.textContent = "";
  });
  ["priExtraBlock", "secExtraBlock", "fslcExtraBlock", "secScreenExtraBlock"].forEach((id) =>
    toggleExtraBlock(id, false)
  );
  updateSocialCount();

  if (sub) {
    setVal("pEmail", sub.email);
    setVal("pPhone", sub.phone_number);
  }

  if (!dossier) return;

  const p = dossier.personal_info || {};
  setVal("pFirstName", p.first_name);
  setVal("pSurname", p.surname);
  setVal("pLastName", p.last_name);
  setVal("pDob", p.dob);
  setVal("pAge", p.age);
  setVal("pSex", p.sex);

  if (p.nationality) {
    const natSel = document.getElementById("pNationality");
    if (natSel && !Array.from(natSel.options).some((o) => o.value === p.nationality)) {
      const opt = document.createElement("option");
      opt.value = p.nationality;
      opt.textContent = p.nationality;
      natSel.appendChild(opt);
    }
    setVal("pNationality", p.nationality);
    handleNationalityChange(p.state_of_origin || "", p.lga || "");
  } else {
    setVal("pStateOrigin", p.state_of_origin);
    setVal("pLga", p.lga);
  }

  setLabel("pStateDocName", p.state_doc_name);
  setVal("pPhone", p.phone || (sub ? sub.phone_number : ""));
  setVal("pEmail", p.email || (sub ? sub.email : ""));

  const sm = p.social_media_handles || {};
  setVal("smFacebook", sm.facebook || "");
  setVal("smInstagram", sm.instagram || "");
  setVal("smX", sm.x || "");
  setVal("smWhatsapp", sm.whatsapp || "");
  setVal("smDiscord", sm.discord || "");
  setVal("smLinkedin", sm.linkedin_or_other || "");
  updateSocialCount();

  setVal("pResidenceAddress", p.residence_address);
  setVal("pHomeAddress", p.home_address);

  const nok = p.next_of_kin || {};
  setVal("nokName", nok.name);
  setVal("nokSex", nok.sex);
  setVal("nokPhone", nok.phone);
  setVal("nokRelationship", nok.relationship);
  setVal("nokAddress", nok.address);

  const e = dossier.education_info || {};
  if (e.primary) {
    setVal("pri1Name", e.primary.name);
    setVal("pri1Start", e.primary.start_year);
    setVal("pri1End", e.primary.end_year);
    setChecked("priMultiple", Boolean(e.primary.multiple_schools));
    toggleExtraBlock("priExtraBlock", Boolean(e.primary.multiple_schools));
    setVal("pri2Name", e.primary.second_name);
    setVal("pri2Start", e.primary.second_start_year);
    setVal("pri2End", e.primary.second_end_year);
    setLabel("priDocName", e.primary.doc_name);
  }
  if (e.secondary) {
    setVal("sec1Name", e.secondary.name);
    setVal("sec1Start", e.secondary.start_year);
    setVal("sec1End", e.secondary.end_year);
    setChecked("secMultiple", Boolean(e.secondary.multiple_schools));
    toggleExtraBlock("secExtraBlock", Boolean(e.secondary.multiple_schools));
    setVal("sec2Name", e.secondary.second_name);
    setVal("sec2Start", e.secondary.second_start_year);
    setVal("sec2End", e.secondary.second_end_year);
    setLabel("secDocName", e.secondary.doc_name);
  }
  if (e.tertiary) {
    setVal("uniSchool", e.tertiary.school);
    setVal("uniDiscipline", e.tertiary.discipline);
    setVal("uniGrade", e.tertiary.grade);
    setVal("uniYear", e.tertiary.year);
    setLabel("uniDocName", e.tertiary.doc_name);
  }

  (dossier.referees_info || []).forEach((ref, idx) => {
    const n = idx + 1;
    setVal(`ref${n}Name`, ref.name);
    setVal(`ref${n}Occupation`, ref.occupation);
    setVal(`ref${n}Relationship`, ref.relationship);
    setVal(`ref${n}Phone`, ref.phone);
    setVal(`ref${n}Address`, ref.address);
  });

  const s = dossier.security_screening || {};
  if (s.fslc) {
    setVal("fslcSchool", s.fslc.school);
    setLabel("fslcCertName", s.fslc.cert_name);
    setLabel("fslcTestimonialName", s.fslc.testimonial_name);
    setChecked("fslcTwoSchools", Boolean(s.fslc.two_schools));
    toggleExtraBlock("fslcExtraBlock", Boolean(s.fslc.two_schools));
    setVal("fslcSchool2", s.fslc.second_school);
    setLabel("fslcCertName2", s.fslc.second_cert_name);
    setLabel("fslcTestimonialName2", s.fslc.second_testimonial_name);
  }
  if (s.secondary) {
    setVal("secScreenSchool", s.secondary.school);
    setVal("secExamBody", s.secondary.exam_body);
    setLabel("secScreenDocsName", s.secondary.docs_name);
    setChecked("secTwoSchools", Boolean(s.secondary.two_schools));
    toggleExtraBlock("secScreenExtraBlock", Boolean(s.secondary.two_schools));
    setVal("secScreenSchool2", s.secondary.second_school);
    setVal("secExamBody2", s.secondary.second_exam_body);
    setLabel("secScreenDocsName2", s.secondary.second_docs_name);
  }
  if (s.tertiary) {
    setVal("terSchool", s.tertiary.school);
    setVal("terStartYear", s.tertiary.start_year);
    setVal("terEndYear", s.tertiary.end_year);
    setVal("terDiscipline", s.tertiary.discipline);
    setVal("terGrade", s.tertiary.grade);
    setLabel("terDocName", s.tertiary.doc_name);
  }
}

async function saveAndContinueLater() {
  if (!state.activeEmail) {
    showToast("No active applicant session.");
    return;
  }
  const email = normalizeEmail(state.activeEmail);

  const data = collectDossierData();
  state.dossiers[email] = data;

  const sub = state.submissions.find((s) => normalizeEmail(s.email) === email);
  if (sub && sub.onboarding_status === "not_started") {
    sub.onboarding_status = "in_progress";
  }

  saveLocalState();
  saveNavState();
  if (sub) {
    await syncDossierToSupabase(sub.id, data, false);
  }
  showToast("Progress saved! You can return anytime to continue.");
}

async function submitFinalOnboarding() {
  if (!state.activeEmail) {
    showToast("No active applicant session.");
    return;
  }

  const check = validateOnboardingCompleteness();
  if (!check.ok) {
    showToast(check.message);
    return;
  }

  const email = normalizeEmail(state.activeEmail);

  const data = collectDossierData();
  state.dossiers[email] = data;

  const sub = state.submissions.find((s) => normalizeEmail(s.email) === email);
  if (sub) {
    sub.onboarding_status = "submitted";
    await syncDossierToSupabase(sub.id, data, true);
  }

  saveLocalState();
  saveNavState();

  const banner = document.getElementById("postingStatusBanner");
  banner.classList.remove("hidden");
  banner.textContent =
    sub && sub.assigned_department && sub.assigned_department !== "Unassigned (Pending HR)"
      ? `HR Internal Posting Assigned: ${sub.assigned_department}`
      : "Dossier Submitted! Your posting decision is pending with the Human Resources Department.";

  showToast("Onboarding dossier submitted for HR internal posting!");
}

// --- SECURE HR ADMIN DESK ---
async function updateAdminViewState() {
  const loginCard = document.getElementById("adminLoginCard");
  const dashCard = document.getElementById("adminDashboardCard");
  const banner = document.getElementById("adminSessionBanner");
  const tbody = document.getElementById("adminTableBody");

  if (!isAdminAuthenticated()) {
    if (tbody) tbody.innerHTML = "";
    loginCard.classList.remove("hidden");
    dashCard.classList.add("hidden");
    return;
  }

  loginCard.classList.add("hidden");
  dashCard.classList.remove("hidden");
  banner.textContent = `Signed in as HR Admin: ${state.adminSession.email}`;
  await refreshAdminTable();
}

async function handleAdminLogin(event) {
  event.preventDefault();
  const email = normalizeEmail(document.getElementById("adminEmail").value);
  const password = document.getElementById("adminPassword").value;

  try {
    const authRes = await callSupabaseProxy({
      path: "/auth/v1/token?grant_type=password",
      method: "POST",
      body: { email, password }
    });

    const authData = await authRes.json().catch(() => ({}));
    if (!authRes.ok || !authData.access_token || !authData.user) {
      const reason =
        authData.error_description ||
        authData.msg ||
        authData.error ||
        `HTTP ${authRes.status}`;
      showToast(`HR Admin login failed: ${reason}`);
      return;
    }

    state.adminSession = {
      access_token: authData.access_token,
      user_id: authData.user.id,
      email
    };

    const adminCheckRes = await callSupabaseProxy({
      path: `/rest/v1/hr_admins?user_id=eq.${encodeURIComponent(authData.user.id)}&select=user_id,email`,
      method: "GET",
      useAdminToken: true
    });

    const adminRows = await adminCheckRes.json().catch(() => []);
    if (!adminCheckRes.ok || !Array.isArray(adminRows) || adminRows.length === 0) {
      saveAdminSession(null);
      showToast("Access denied: Account is not registered in hr_admins table.");
      return;
    }

    saveAdminSession({
      access_token: authData.access_token,
      user_id: authData.user.id,
      email: adminRows[0].email || email
    });

    document.getElementById("adminLoginForm").reset();
    showToast("HR Admin authenticated.");
    await updateAdminViewState();
  } catch (err) {
    saveAdminSession(null);
    console.error("Admin login error:", err);
    showToast("Unable to complete HR Admin sign-in.");
  }
}

function handleAdminLogout() {
  saveAdminSession(null);
  const tbody = document.getElementById("adminTableBody");
  if (tbody) tbody.innerHTML = "";
  showToast("Signed out of HR Admin Desk.");
  updateAdminViewState();
}

async function refreshAdminTable() {
  if (!isAdminAuthenticated()) {
    updateAdminViewState();
    return;
  }

  try {
    const res = await callSupabaseProxy({
      path: "/rest/v1/corps_submissions?order=created_at.desc",
      method: "GET",
      useAdminToken: true
    });

    if (res.ok) {
      const rows = await res.json();
      state.submissions = Array.isArray(rows) ? rows : [];
      saveLocalState();
    } else if (res.status === 401) {
      saveAdminSession(null);
      updateAdminViewState();
      showToast("Admin session expired. Please sign in again.");
      return;
    } else {
      const errBody = await res.text();
      console.error("Admin read failed:", res.status, errBody);
      showToast("Database denied read access. Verify HR Admin RLS policies.");
    }
  } catch (err) {
    console.error("Admin table fetch error:", err);
    showToast("Failed to load records from database.");
  }

  renderAdminTable();
}

function renderAdminTable() {
  const tbody = document.getElementById("adminTableBody");
  if (!tbody) return;
  tbody.innerHTML = "";

  if (!isAdminAuthenticated()) {
    return;
  }

  if (!state.submissions.length) {
    tbody.innerHTML = `<tr><td colspan="7" class="muted">No records in database yet.</td></tr>`;
    return;
  }

  state.submissions.forEach((rec) => {
    const deptOptions = DEPARTMENTS.map(
      (d) => `<option value="${escapeHtml(d)}" ${rec.assigned_department === d ? "selected" : ""}>${escapeHtml(d)}</option>`
    ).join("");

    const docLink = rec.posting_letter_data
      ? `<a href="${rec.posting_letter_data}" download="${escapeHtml(rec.posting_letter_name || "document")}">${escapeHtml(rec.posting_letter_name || "Download")}</a>`
      : escapeHtml(rec.posting_letter_name || "N/A");

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>
        <strong>${escapeHtml(rec.full_name)}</strong><br/>
        <small class="muted">Onboarding: ${escapeHtml(rec.onboarding_status)}</small>
      </td>
      <td>${rec.category === "corps_member" ? "Corps Member" : "Job Applicant"}</td>
      <td>${escapeHtml(rec.email)}<br/><small>${escapeHtml(rec.phone_number)}</small></td>
      <td>${docLink}</td>
      <td>
        <span class="status-pill ${rec.status === "accepted" ? "accepted" : rec.status === "rejected" ? "rejected" : "pending"}">
          ${escapeHtml(rec.status)}
        </span><br/>
        <small>OTP: <strong>${escapeHtml(rec.otp_code || "—")}</strong></small>
      </td>
      <td>
        <select onchange="assignDepartment('${escapeJs(rec.id)}', this.value)">
          ${deptOptions}
        </select>
      </td>
      <td>
        <div class="button-group">
          <button type="button" class="btn btn-primary btn-sm" onclick="adminAccept('${escapeJs(rec.id)}')">Accept &amp; OTP</button>
          <button type="button" class="btn btn-outline btn-sm" onclick="adminReject('${escapeJs(rec.id)}')">Reject</button>
        </div>
      </td>
    `;
    tbody.appendChild(row);
  });
}

async function adminAccept(id) {
  if (!isAdminAuthenticated()) {
    showToast("Only authenticated HR Admins can approve submissions.");
    return;
  }
  const rec = state.submissions.find((s) => s.id === id);
  if (!rec) return;

  const nextOtp = rec.otp_code || String(Math.floor(100000 + Math.random() * 900000));

  const res = await callSupabaseProxy({
    path: `/rest/v1/corps_submissions?id=eq.${encodeURIComponent(id)}`,
    method: "PATCH",
    body: { status: "accepted", otp_code: nextOtp },
    useAdminToken: true,
    prefer: "return=representation"
  });

  if (!res.ok) {
    showToast("Database rejected approval update. Check HR Admin permissions.");
    return;
  }

  rec.status = "accepted";
  rec.otp_code = nextOtp;
  saveLocalState();
  renderAdminTable();
  showToast(`Approved ${rec.full_name} in database. OTP: ${nextOtp}`);
}

async function adminReject(id) {
  if (!isAdminAuthenticated()) {
    showToast("Only authenticated HR Admins can reject submissions.");
    return;
  }
  const rec = state.submissions.find((s) => s.id === id);
  if (!rec) return;

  const res = await callSupabaseProxy({
    path: `/rest/v1/corps_submissions?id=eq.${encodeURIComponent(id)}`,
    method: "PATCH",
    body: { status: "rejected" },
    useAdminToken: true,
    prefer: "return=representation"
  });

  if (!res.ok) {
    showToast("Database rejected status update. Check HR Admin permissions.");
    return;
  }

  rec.status = "rejected";
  saveLocalState();
  renderAdminTable();
  showToast(`Rejected ${rec.full_name} in database.`);
}

async function assignDepartment(id, department) {
  if (!isAdminAuthenticated()) {
    showToast("Only authenticated HR Admins can assign departments.");
    return;
  }
  const rec = state.submissions.find((s) => s.id === id);
  if (!rec) return;

  const nextStatus =
    department !== "Unassigned (Pending HR)" && rec.onboarding_status === "submitted"
      ? "posted"
      : rec.onboarding_status;

  const res = await callSupabaseProxy({
    path: `/rest/v1/corps_submissions?id=eq.${encodeURIComponent(id)}`,
    method: "PATCH",
    body: {
      assigned_department: department,
      onboarding_status: nextStatus
    },
    useAdminToken: true,
    prefer: "return=representation"
  });

  if (!res.ok) {
    showToast("Database rejected department assignment.");
    return;
  }

  rec.assigned_department = department;
  rec.onboarding_status = nextStatus;
  saveLocalState();
  showToast(`Assigned ${department} to ${rec.full_name}.`);
}

// --- MODALS & LOOKUP ---
function openRefereeWarningModal() {
  document.getElementById("refereeWarningModal").classList.remove("hidden");
}

function openLookupModal() {
  const inp = document.getElementById("lookupEmailInput");
  if (inp) inp.value = "";
  document.getElementById("lookupModal").classList.remove("hidden");
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.add("hidden");
}

async function lookupRecordByEmail() {
  const email = normalizeEmail(document.getElementById("lookupEmailInput").value);
  if (!email) {
    showToast("Please enter your registered email address.");
    return;
  }

  let rec = await fetchSubmissionByEmailFromSupabase(email);
  if (rec) {
    upsertLocalSubmission(rec);
  } else {
    rec = state.submissions.find((s) => normalizeEmail(s.email) === email);
  }

  if (!rec) {
    showToast("No record found for that email address.");
    return;
  }

  closeModal("lookupModal");
  state.activeEmail = email;
  saveNavState();

  if (rec.category === "corps_member" && !rec.account_created) {
    renderTempDashboard(rec);
    navigateTo("temp-dashboard");
  } else {
    openOnboardingDashboard(rec);
  }
}

// --- SUPABASE PROXY WRAPPERS ---
async function fetchSubmissionByEmailFromSupabase(email) {
  if (!email) return null;
  try {
    const res = await callSupabaseProxy({
      path: "/rest/v1/rpc/lookup_submission_by_email",
      method: "POST",
      body: { p_email: normalizeEmail(email) }
    });
    if (!res.ok) {
      const errText = await res.text();
      console.error("Supabase lookup RPC failed:", res.status, errText);
      return null;
    }
    const rows = await res.json();
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  } catch (err) {
    console.error("Supabase lookup error:", err);
    return null;
  }
}

async function syncSubmissionToSupabase(record) {
  try {
    const res = await callSupabaseProxy({
      path: "/rest/v1/corps_submissions",
      method: "POST",
      body: record,
      prefer: "return=minimal"
    });
    if (!res.ok) {
      const errText = await res.text();
      console.error("Supabase submission sync failed:", res.status, errText);
      return false;
    }
    return true;
  } catch (err) {
    console.error("Supabase sync error:", err);
    return false;
  }
}

async function syncDossierToSupabase(submissionId, dossierData, isFinal) {
  try {
    const payload = {
      submission_id: submissionId,
      personal_info: dossierData.personal_info,
      education_info: dossierData.education_info,
      referees_info: dossierData.referees_info,
      security_screening: dossierData.security_screening,
      last_saved_at: new Date().toISOString(),
      submitted_at: isFinal ? new Date().toISOString() : null
    };
    const res = await callSupabaseProxy({
      path: "/rest/v1/onboarding_dossiers?on_conflict=submission_id",
      method: "POST",
      body: payload,
      prefer: "resolution=merge-duplicates,return=minimal"
    });
    if (!res.ok) {
      const errText = await res.text();
      console.error("Supabase dossier sync failed:", res.status, errText);
      return false;
    }
    return true;
  } catch (err) {
    console.error("Supabase dossier sync error:", err);
    return false;
  }
}

// --- HELPERS ---
function val(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : "";
}
function setVal(id, v) {
  const el = document.getElementById(id);
  if (el && v !== undefined && v !== null) el.value = v;
}
function checked(id) {
  const el = document.getElementById(id);
  return el ? Boolean(el.checked) : false;
}
function setChecked(id, b) {
  const el = document.getElementById(id);
  if (el) el.checked = Boolean(b);
}
function setLabel(id, text) {
  const el = document.getElementById(id);
  if (el && text) el.textContent = text;
}
function fileNameOrLabel(inputId, labelId) {
  const inp = document.getElementById(inputId);
  if (inp && inp.files && inp.files[0]) return inp.files[0].name;
  const lbl = document.getElementById(labelId);
  return lbl ? lbl.textContent : "";
}
function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function escapeJs(str) {
  return String(str || "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
}