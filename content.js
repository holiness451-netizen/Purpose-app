// Questions, vocabularies, tests and other content. No UI code here.
import { LANG, setLang, t, tf, L, SW } from "./i18n.js";

export const DIMS = [
  { k: "role", en: "Role", sw: "Nafasi", ask: { en: "Who you are in this", sw: "Wewe ni nani katika hili" }, hint: { en: "teacher, builder, mentor", sw: "mwalimu, mjenzi, mshauri" } },
  { k: "domain", en: "Domain", sw: "Eneo", ask: { en: "Where it happens", sw: "Inapotokea wapi" }, hint: { en: "education, health, business", sw: "elimu, afya, biashara" } },
  { k: "strength", en: "Strength", sw: "Nguvu", ask: { en: "What you do", sw: "Unachofanya" }, hint: { en: "teaching, organising, listening", sw: "kufundisha, kuratibu, kusikiliza" } },
  { k: "people", en: "People", sw: "Watu", ask: { en: "Who it serves", sw: "Inawahudumia nani" }, hint: { en: "young people, farmers, families", sw: "vijana, wakulima, familia" } },
  { k: "contribution", en: "Contribution", sw: "Mchango", ask: { en: "The difference it makes", sw: "Tofauti inayoleta" }, hint: { en: "confidence, access, healing", sw: "kujiamini, fursa, uponyaji" } },
];
export const dimLabel = (d) => L(d);

export const G = (id, en, sw, items, faith) => ({
  id, en, sw, faith: !!faith,
  items: items.map((s) => { const [e, w] = s.split("|"); return [e.toLowerCase(), e, w]; }),
});

// Groups follow your lists. Faith and ministry groups are hidden unless the
// Christian pathway is chosen or the user taps "Show faith and ministry options".
export const GROUPS = {
  role: [
    G("lead", "Leadership and direction", "Uongozi na mwelekeo", ["Leader|Kiongozi", "Vision carrier|Mbeba maono", "Strategist|Mwanamikakati", "Decision maker|Mfanya maamuzi", "Reformer|Mwanamageuzi", "Pioneer|Mwanzilishi", "Policy shaper|Mchagiza sera", "Coordinator|Mratibu", "Organizer|Mwandalizi", "Governor|Gavana"]),
    G("teach", "Teaching and guiding", "Kufundisha na kuongoza", ["Teacher|Mwalimu", "Mentor|Mshauri", "Coach|Kocha", "Trainer|Mkufunzi", "Educator|Mwelimishaji", "Facilitator|Mwezeshaji", "Guide|Mwongozaji", "Instructor|Mwelekezi", "Knowledge sharer|Mwenezaji wa maarifa", "Curriculum designer|Mbunifu wa mitaala"]),
    G("build", "Building and creating", "Kujenga na kubuni", ["Builder|Mjenzi", "Creator|Mbunifu", "Innovator|Mvumbuzi", "Designer|Msanifu", "Developer|Msanidi", "Architect|Mbunifu wa majengo", "Maker|Mtengenezaji", "Producer|Mzalishaji", "Engineer|Mhandisi", "Inventor|Mgunduzi", "Problem-solver|Mtatuzi wa matatizo"]),
    G("care", "Caring and protecting", "Kujali na kulinda", ["Healer|Mponyaji", "Caregiver|Mlezi", "Counselor|Mshauri nasaha", "Nurse|Muuguzi", "Social worker|Mfanyakazi wa ustawi wa jamii", "Protector|Mlinzi", "Advocate|Mtetezi", "Supporter|Msaidizi", "Listener|Msikilizaji", "Comforter|Mfariji", "Encourager|Mtia moyo"]),
    G("comm", "Communicating", "Kuwasiliana", ["Communicator|Mwasilishaji", "Writer|Mwandishi", "Speaker|Mzungumzaji", "Storyteller|Msimulizi wa hadithi", "Journalist|Mwandishi wa habari", "Media creator|Mtengeneza maudhui", "Influencer|Mshawishi", "Translator|Mfasiri", "Negotiator|Mjadiliano", "Messenger|Mjumbe", "Connector|Mwunganishi"]),
    G("manage", "Managing and organizing", "Kusimamia na kupanga", ["Administrator|Msimamizi wa utawala", "Manager|Meneja", "Analyst|Mchambuzi", "Auditor|Mkaguzi", "Planner|Mpangaji", "Supervisor|Msimamizi", "Operator|Mwendeshaji", "Controller|Mdhibiti", "Accountant|Mhasibu", "Monitor|Mfuatiliaji"]),
    G("faith", "Faith and ministry", "Imani na huduma ya kiroho", ["Pastor/Minister|Mchungaji/Mhudumu", "Spiritual guide|Mwongozaji wa kiroho", "Intercessor|Mwombezi", "Disciple maker|Mfanya wanafunzi", "Ethical leader|Kiongozi mwadilifu", "Prophet (visionary voice)|Nabii (sauti ya maono)", "Worship leader|Kiongozi wa ibada", "Counselor of faith|Mshauri wa imani", "Moral teacher|Mwalimu wa maadili", "Revivalist|Mhuishaji wa imani"], true),
  ],
  domain: [
    G("core", "Core sectors", "Sekta kuu", ["Education|Elimu", "Health|Afya", "Agriculture|Kilimo", "Business & Trade|Biashara", "Technology|Teknolojia", "Government & Public service|Serikali na huduma kwa umma", "Community development|Maendeleo ya jamii", "Environment & conservation|Mazingira na uhifadhi", "Infrastructure|Miundombinu", "Energy|Nishati"]),
    G("social", "Family and social", "Familia na jamii", ["Family services|Huduma za familia", "Youth development|Maendeleo ya vijana", "Child welfare|Ustawi wa watoto", "Elder care|Utunzaji wa wazee", "Disability support|Msaada kwa wenye ulemavu", "Gender development|Maendeleo ya jinsia", "Social justice|Haki ya kijamii", "Human rights|Haki za binadamu", "Crime prevention|Kuzuia uhalifu", "Rehabilitation|Urekebishaji tabia"]),
    G("econ", "Economy and enterprise", "Uchumi na ujasiriamali", ["Entrepreneurship|Ujasiriamali", "Finance & banking|Fedha na benki", "Manufacturing|Utengenezaji bidhaa", "Retail|Biashara ya rejareja", "Logistics & transport|Usafirishaji na vifaa", "Tourism & hospitality|Utalii na ukarimu", "Real estate|Mali isiyohamishika", "Mining|Madini", "Fisheries|Uvuvi", "Creative economy|Uchumi wa ubunifu"]),
    G("know", "Knowledge and technology", "Maarifa na teknolojia", ["Research|Utafiti", "Science|Sayansi", "Artificial intelligence|Akili bandia", "Data & analytics|Data na uchambuzi", "Engineering|Uhandisi", "Design industry|Sekta ya usanifu", "Media & communication|Vyombo vya habari na mawasiliano", "Publishing|Uchapishaji", "Film & entertainment|Filamu na burudani", "Information systems|Mifumo ya taarifa"]),
    G("culture", "Culture, arts and values", "Utamaduni, sanaa na maadili", ["Arts & music|Sanaa na muziki", "Cultural heritage|Urithi wa utamaduni", "Traditional leadership|Uongozi wa jadi", "Ethics and philosophy|Maadili na falsafa", "Community rituals|Matambiko ya jamii", "Interfaith work|Kazi baina ya dini", "Peacebuilding|Kujenga amani", "Values education|Elimu ya maadili"]),
    G("faith", "Faith and ministry", "Imani na huduma ya kiroho", ["Religion|Dini", "Ministry|Huduma ya kiroho"], true),
  ],
  strength: [
    G("think", "Thinking and analysis", "Kufikiri na kuchambua", ["Thinking|Kufikiri", "Planning|Kupanga", "Analyzing|Kuchambua", "Evaluating|Kutathmini", "Problem solving|Kutatua matatizo", "Decision making|Kufanya maamuzi", "Designing|Kubuni", "Researching|Kufanya utafiti", "Interpreting|Kufasiri", "Strategizing|Kuweka mikakati"]),
    G("make", "Building and making", "Kujenga na kutengeneza", ["Building|Kujenga", "Creating|Kuunda", "Producing|Kuzalisha", "Developing|Kuendeleza", "Implementing|Kutekeleza", "Executing|Kutimiza", "Constructing|Kufanya ujenzi", "Assembling|Kuunganisha vipande", "Designing systems|Kubuni mifumo", "Improving systems|Kuboresha mifumo"]),
    G("relate", "Teaching and relating", "Kufundisha na kuhusiana", ["Teaching|Kufundisha", "Training|Kutoa mafunzo", "Mentoring|Kushauri na kulea", "Counseling|Kutoa ushauri nasaha", "Motivating|Kuhamasisha", "Advising|Kushauri", "Listening|Kusikiliza", "Negotiating|Kujadiliana", "Mediating|Kupatanisha", "Networking|Kujenga mtandao wa watu"]),
    G("organize", "Organizing and managing", "Kupanga na kusimamia", ["Organizing|Kuandaa", "Coordinating|Kuratibu", "Supervising|Kusimamia", "Delegating|Kukasimu majukumu", "Scheduling|Kupanga ratiba", "Monitoring|Kufuatilia", "Reporting|Kuripoti", "Budgeting|Kupanga bajeti", "Controlling resources|Kudhibiti rasilimali", "Evaluating performance|Kutathmini utendaji"]),
    G("comm", "Communicating", "Kuwasiliana", ["Speaking|Kuzungumza", "Writing|Kuandika", "Presenting|Kuwasilisha", "Broadcasting|Kutangaza", "Marketing|Masoko", "Advocacy|Kutetea", "Translating|Kutafsiri", "Documenting|Kuandika kumbukumbu"]),
    G("help", "Helping and caring", "Kusaidia na kujali", ["Helping|Kusaidia", "Caring|Kujali", "Healing|Kuponya", "Protecting|Kulinda", "Serving|Kuhudumia", "Supporting|Kuunga mkono", "Assisting|Kusaidia katika kazi", "Guiding|Kuongoza", "Feeding|Kulisha", "Comforting|Kufariji"]),
  ],
  people: [
    G("learn", "Learning and mentoring", "Kujifunza na kuongozwa", ["Teachers|Walimu", "Students|Wanafunzi", "Mentors|Washauri", "Mentee|Anayeshauriwa", "Coaches|Makocha", "Players|Wachezaji", "Trainers|Wakufunzi", "Trainees|Wanaofunzwa", "Guide|Mwongozaji", "Followers|Wafuasi", "Educators|Waelimishaji", "Learners|Wanaojifunza", "Purpose seekers|Wanaotafuta kusudi"]),
    G("work", "Work and leadership", "Kazi na uongozi", ["Leaders|Viongozi", "Teams|Timu", "Supervisors|Wasimamizi", "Workers|Wafanyakazi", "Employers|Waajiri", "Employees|Walioajiriwa", "Managers|Mameneja", "Staff|Wafanyakazi wa taasisi", "Consultants|Washauri wa kitaalamu", "Clients|Wateja", "Lawyers|Mawakili"]),
    G("family", "Family and community", "Familia na jamii", ["Parents|Wazazi", "Children|Watoto", "Siblings|Ndugu", "Friends|Marafiki", "Neighbors|Majirani", "Partners|Wenza", "Community members|Wanajamii", "Citizens|Raia", "Community|Jamii", "Volunteers|Wajitoleaji", "Helpers|Wasaidizi", "Young people|Vijana", "Families|Familia", "Women|Wanawake", "Elderly people|Wazee", "Communities|Jamii mbalimbali"]),
    G("health", "Health and care", "Afya na malezi", ["Doctors|Madaktari", "Patients|Wagonjwa", "Counselors|Washauri nasaha", "Caregivers|Walezi", "Dependents|Wategemezi", "Recipients|Wanaopokea msaada", "Advocates|Watetezi", "Vulnerable groups|Makundi hatarishi", "Special groups|Makundi maalum", "Protector|Mlinzi"]),
    G("trade", "Business and trade", "Biashara", ["Suppliers|Wasambazaji", "Buyers|Wanunuzi", "Producers|Wazalishaji", "Consumer|Mtumiaji", "Entrepreneurs|Wajasiriamali", "Farmers|Wakulima"]),
    G("media", "Media and the public", "Vyombo vya habari na umma", ["Writers|Waandishi", "Readers|Wasomaji", "Media|Vyombo vya habari", "Public|Umma", "Audience|Hadhira", "Influencer|Mshawishi"]),
    G("faith", "Faith and seeking", "Imani na utafutaji wa kiroho", ["Believers|Waumini", "Non-believers|Wasioamini", "Spiritual seekers|Wanaotafuta kiroho", "Ministers|Wahudumu", "Congregation|Jumuiya ya waumini"], true),
  ],
  contribution: [
    G("self", "Personal growth", "Ukuaji binafsi", ["Growth|Ukuaji", "Awareness|Uelewa", "Transformation|Mabadiliko", "Confidence building|Kujenga kujiamini", "Skill development|Kukuza ujuzi", "Self reliance|Kujitegemea", "Independence|Uhuru wa kujisimamia", "Identity formation|Kujenga utambulisho", "Empowerment|Uwezeshaji"]),
    G("society", "Community and society", "Jamii na taifa", ["Community upliftment|Kuinua jamii", "Poverty reduction|Kupunguza umaskini", "Unity and cooperation|Umoja na ushirikiano", "Peace building|Kujenga amani", "Justice and fairness|Haki na usawa", "Reduced inequality|Kupunguza ukosefu wa usawa", "Stronger families|Familia imara", "Fulfillment|Kutosheka", "Stronger communities|Jamii imara"]),
    G("econ", "Economy and livelihoods", "Uchumi na maisha", ["Job creation|Kutengeneza ajira", "Wealth generation|Kuzalisha utajiri", "Innovation growth|Ukuaji wa ubunifu", "Productivity increase|Kuongeza tija", "Market expansion|Kupanua masoko", "Sustainable livelihoods|Maisha endelevu", "Financial stability|Utulivu wa kifedha", "Stability|Utulivu", "Prosperity|Ufanisi", "Opportunity|Fursa"]),
    G("learn", "Learning and leadership", "Kujifunza na uongozi", ["Knowledge transfer|Kuhamisha maarifa", "Literacy improvement|Kuboresha kusoma na kuandika", "Critical thinking development|Kukuza fikra makini", "Capacity building|Kujenga uwezo", "Talent discovery|Kugundua vipaji", "Leadership development|Kukuza uongozi", "Lifelong learning|Kujifunza maisha yote"]),
    G("health", "Health and wellbeing", "Afya na ustawi", ["Healing|Uponyaji", "Disease reduction|Kupunguza magonjwa", "Mental wellness|Afya ya akili", "Improved lifestyle|Mtindo bora wa maisha", "Care support|Msaada wa malezi", "Health awareness|Uelewa wa afya", "Human vitality|Nguvu ya maisha"]),
    G("values", "Values and meaning", "Maadili na maana", ["Value formation|Kujenga maadili", "Moral guidance|Mwongozo wa kimaadili", "Hope restoration|Kurejesha matumaini", "Purpose discovery|Kugundua kusudi", "Ethical living|Maisha ya uadilifu", "Vision formation|Kujenga maono", "Beauty|Uzuri"]),
    G("env", "Environment", "Mazingira", ["Conservation|Uhifadhi", "Sustainability|Uendelevu", "Climate protection|Kulinda hali ya hewa", "Resource preservation|Kuhifadhi rasilimali", "Ecosystem restoration|Kurejesha mifumo ya ikolojia", "Clean environment creation|Kuunda mazingira safi"]),
    G("faith", "Faith and spiritual life", "Imani na maisha ya kiroho", ["Faith strengthening|Kuimarisha imani", "Holiness|Utakatifu", "Righteousness|Haki ya kiimani", "Spiritual growth|Ukuaji wa kiroho"], true),
  ],
};

// Flat list per dimension (first occurrence of a key wins)
export const VOCAB = {};
DIMS.forEach((d) => {
  const seen = new Set();
  VOCAB[d.k] = [];
  GROUPS[d.k].forEach((g) => g.items.forEach((it) => { if (!seen.has(it[0])) { seen.add(it[0]); VOCAB[d.k].push(it); } }));
});
export const VMAP = {};
DIMS.forEach((d) => { VMAP[d.k] = {}; VOCAB[d.k].forEach(([k, en, sw]) => { VMAP[d.k][k] = { en, sw }; }); });

// Older saved keys and British spellings that now map to a new key
export const ALIAS = {
  role: { organiser: "organizer" },
  domain: { "health care": "health", business: "business & trade", government: "government & public service", family: "family services", "arts and media": "media & communication", environment: "environment & conservation" },
  strength: { organising: "organizing", counselling: "counseling", "solving problems": "problem solving" },
  people: {},
  contribution: { confidence: "confidence building", skills: "skill development", justice: "justice and fairness", hope: "hope restoration", knowledge: "knowledge transfer" },
};

export const isCustom = (e) => typeof e === "string" && e.charAt(0) === "~";
export const D = (dim, e) => {
  if (!e) return "";
  if (isCustom(e)) return e.slice(1);
  const v = VMAP[dim][e];
  return v ? L(v) : e;
};
export const nk = (s) => (s || "").toLowerCase();
export const clean = (s) => s.trim().replace(/\s+/g, " ");
export const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
export const lc = (s) => (s ? s.toLowerCase() : s);
export const sp = (s) => nk(s).replace(/organis/g, "organiz").replace(/counsell/g, "counsel");

// Typed text becomes a language-neutral key when it matches a suggestion in
// either language (British spellings included). Otherwise it is kept as "~text".
export function toEntry(dim, raw) {
  const c = clean(raw || "");
  if (!c) return "";
  const al = ALIAS[dim] && ALIAS[dim][nk(c)];
  if (al && VMAP[dim][al]) return al;
  const n = sp(c);
  const hit = VOCAB[dim].find(([k, en, sw]) => k === nk(c) || sp(en) === n || sp(sw) === n);
  return hit ? hit[0] : "~" + cap(c);
}
// Repair entries saved by earlier versions
export function fixEntry(dim, e) {
  if (!e) return e;
  if (isCustom(e) || VMAP[dim][e]) return e;
  const al = ALIAS[dim] && ALIAS[dim][nk(e)];
  if (al && VMAP[dim][al]) return al;
  return toEntry(dim, e);
}

export const CATS = {
  internal: { en: "Who you naturally are", sw: "Jinsi ulivyo kwa asili" },
  emotional: { en: "What moves you", sw: "Kinachokugusa moyo" },
  ability: { en: "What you do well", sw: "Unachofanya vizuri" },
  experience: { en: "What life has taught you", sw: "Yale maisha yamekufundisha" },
  opportunity: { en: "Where doors open", sw: "Milango inapofunguka" },
  relationship: { en: "Who you are close to", sw: "Watu walio karibu nawe" },
  contribution: { en: "The impact you want", sw: "Athari unayotaka kuleta" },
  direction: { en: "Where your life points", sw: "Maisha yako yanapoelekea" },
  need: { en: "Needs that concern you", sw: "Mahitaji yanayokuhusu" },
  divine: { en: "Faith guidance", sw: "Mwongozo wa imani" },
  environment: { en: "Where you are placed", sw: "Mahali ulipowekwa" },
  value: { en: "What you will not compromise", sw: "Usichoweza kukiachia" },
  achievement: { en: "Where you produce results", sw: "Unapozalisha matokeo" },
  influence: { en: "How you affect others", sw: "Jinsi unavyowaathiri wengine" },
  legacy: { en: "What you would leave behind", sw: "Unachotaka kuacha nyuma" },
};

export const GROUP_META = [
  { id: "personal", title: { en: "Personal clues", sw: "Vidokezo vya binafsi" }, sub: { en: "Who you are inside", sw: "Wewe ni nani ndani" } },
  { id: "journey", title: { en: "Life journey clues", sw: "Vidokezo vya safari ya maisha" }, sub: { en: "Where life has taken you", sw: "Maisha yamekupeleka wapi" } },
  { id: "service", title: { en: "Service and calling clues", sw: "Vidokezo vya huduma na wito" }, sub: { en: "Who and what you are drawn to serve", sw: "Unayevutwa kumhudumia na unachovutwa kukihudumia" } },
];

export const CATEGORIES = [
  { id: "internal", group: "personal", title: { en: "Internal clues", sw: "Vidokezo vya ndani" }, why: { en: "Patterns in who you naturally are show up in how you feel, choose and act.", sw: "Mielekeo ya jinsi ulivyo kwa asili huonekana katika jinsi unavyohisi, kuchagua na kutenda." } },
  { id: "emotional", group: "personal", title: { en: "Emotional clues", sw: "Vidokezo vya hisia" }, why: { en: "What moves you can point to what matters, though feelings alone are not proof.", sw: "Kinachokugusa kinaweza kuashiria kinachokuhusu, ingawa hisia pekee si ushahidi." } },
  { id: "ability", group: "personal", title: { en: "Ability clues", sw: "Vidokezo vya uwezo" }, why: { en: "Strengths you can show with examples are more reliable than general claims.", sw: "Nguvu unazoweza kuonyesha kwa mifano zinaaminika zaidi kuliko madai ya jumla." } },
  { id: "achievement", group: "personal", title: { en: "Achievement clues", sw: "Vidokezo vya mafanikio" }, why: { en: "Repeated results show where your effort bears fruit.", sw: "Matokeo yanayojirudia yanaonyesha juhudi zako zinapozaa matunda." } },
  { id: "value", group: "personal", title: { en: "Value clues", sw: "Vidokezo vya maadili" }, why: { en: "Your values set the boundaries for any direction we suggest.", sw: "Maadili yako huweka mipaka ya mwelekeo wowote tunaopendekeza." } },
  { id: "experience", group: "journey", title: { en: "Experience clues", sw: "Vidokezo vya uzoefu" }, why: { en: "Experiences leave lessons. You choose what to share, and painful events are never required.", sw: "Uzoefu huacha mafunzo. Unachagua cha kushiriki, na matukio yenye maumivu hayahitajiki kamwe." } },
  { id: "opportunity", group: "journey", title: { en: "Opportunity clues", sw: "Vidokezo vya fursa" }, why: { en: "Recurring openings can show where you are needed, but not every open door is for you.", sw: "Fursa zinazojirudia zinaweza kuonyesha unapohitajika, lakini si kila mlango uliofunguka ni wako." } },
  { id: "environment", group: "journey", title: { en: "Environmental clues", sw: "Vidokezo vya mazingira" }, why: { en: "Context shapes purpose. Your limits are part of the picture, not a failure.", sw: "Mazingira huathiri kusudi. Mipaka yako ni sehemu ya picha, si kushindwa." } },
  { id: "direction", group: "journey", title: { en: "Directional clues", sw: "Vidokezo vya mwelekeo" }, why: { en: "Direction shows up as a pattern that repeats across seasons of life.", sw: "Mwelekeo huonekana kama mtindo unaojirudia katika vipindi vya maisha." } },
  { id: "influence", group: "journey", title: { en: "Influence clues", sw: "Vidokezo vya ushawishi" }, why: { en: "How others experience your presence is a clue, though not the whole picture.", sw: "Jinsi wengine wanavyouona uwepo wako ni kidokezo, ingawa si picha nzima." } },
  { id: "need", group: "service", title: { en: "Need clues", sw: "Vidokezo vya mahitaji" }, why: { en: "Purpose often sits where a real need meets your ability. A need can still be larger than your capacity.", sw: "Kusudi mara nyingi hupatikana hitaji halisi linapokutana na uwezo wako. Hitaji linaweza kuwa kubwa kuliko uwezo wako." } },
  { id: "divine", group: "service", pathway: "christian", title: { en: "Divine revelation clues", sw: "Vidokezo vya ufunuo wa kiungu" }, why: { en: "This category appears because you chose the Christian pathway. Faith-based impressions are tested like any other clue, and the app does not judge them for you.", sw: "Kundi hili linaonekana kwa sababu ulichagua njia ya Kikristo. Hisia za kiimani hujaribiwa kama kidokezo kingine chochote, na programu haizihukumu kwa niaba yako." } },
  { id: "relationship", group: "service", title: { en: "Relationship clues", sw: "Vidokezo vya mahusiano" }, why: { en: "The people you feel drawn to serve are part of purpose.", sw: "Watu unaovutwa kuwahudumia ni sehemu ya kusudi." } },
  { id: "contribution", group: "service", title: { en: "Contribution clues", sw: "Vidokezo vya mchango" }, why: { en: "This describes the outcome you want for others, separate from a job title.", sw: "Hili linaeleza matokeo unayotaka kwa wengine, tofauti na cheo cha kazi." } },
  { id: "legacy", group: "service", title: { en: "Legacy clues", sw: "Vidokezo vya urithi" }, why: { en: "A hoped-for legacy is a clue, not a promise.", sw: "Urithi unaoutarajia ni kidokezo, si ahadi." } },
];

// One line per clue: [*]Clue|Kidokezo|Question|Swali   (* = included in the short route)
export const RAW = {
  internal: `*Personality|Haiba|How would you describe your personality, and how do people usually experience you?|Ungeelezeaje haiba yako, na watu huwaonaje kwa kawaida?
Temperament|Hali ya moyo|How do you usually react under pressure, and how do you recover afterwards?|Kwa kawaida unaitikiaje ukiwa katika shinikizo, na unajirejeshaje baadaye?
Character|Tabia njema|Which qualities of character do you work hardest to protect, even when it costs you?|Ni sifa zipi za tabia unazojitahidi zaidi kuzilinda, hata inapokugharimu?
Natural interests|Mapendeleo ya asili|What topics or activities have drawn your attention for as long as you can remember?|Ni mada au shughuli zipi zimevutia umakini wako tangu ukumbukapo?
*Passions|Shauku|What are you passionate about, to the point that you would do it without being paid or praised?|Una shauku ya nini, kiasi cha kukifanya bila kulipwa wala kusifiwa?
Desires|Tamaa njema|What do you deeply want for your life, apart from what others expect of you?|Unataka nini kwa kina kwa ajili ya maisha yako, tofauti na wanavyotarajia wengine?
Dreams|Ndoto|What dream about your future keeps returning, even after setbacks?|Ni ndoto gani kuhusu maisha yako ya baadaye inayoendelea kurudi, hata baada ya vikwazo?
Values|Maadili|Which values show up most clearly in the way you spend your time and money?|Ni maadili yapi yanaonekana wazi zaidi katika jinsi unavyotumia muda na pesa zako?
Convictions|Imani thabiti|What do you believe so firmly that you would stand by it even if you stood alone?|Unaamini nini kwa uthabiti kiasi cha kulisimamia hata ukisimama peke yako?
Identity|Utambulisho|When you say "this is who I am", what do you include, and what do you refuse to include?|Unaposema "huyu ndiye mimi", unajumuisha nini, na unakataa kujumuisha nini?
Motivations|Vichocheo|What gets you out of bed and keeps you going when the work is hard?|Ni nini kinakuamsha na kukuweka mbele wakati kazi ni ngumu?
Aspirations|Matarajio|Who or what do you aspire to become over the next ten years?|Unatamani kuwa nani au nini katika miaka kumi ijayo?
Sense of meaning|Hisia ya maana|When do you feel that what you are doing really matters?|Ni lini unahisi kwamba unachofanya kina maana kweli?
Inner calling|Wito wa ndani|Is there something you feel inwardly pulled toward, even if you cannot yet explain it?|Je, kuna jambo unalovutwa nalo moyoni, hata kama bado huwezi kulieleza?
*Source of joy|Chanzo cha furaha|What activities or moments bring you lasting joy, not just a quick thrill?|Ni shughuli au nyakati zipi hukuletea furaha ya kudumu, si msisimko wa muda mfupi tu?`,
  emotional: `*Excitement|Msisimko|When did you last feel real excitement about something you were doing or planning?|Ni lini mara ya mwisho ulihisi msisimko wa kweli kuhusu jambo ulilokuwa ukifanya au kupanga?
Enthusiasm|Hamasa|What do you talk about with energy, even when you are tired?|Unazungumzia nini kwa nguvu hata ukiwa umechoka?
*Compassion|Huruma|Whose situation moves you to want to help, and what do you notice about it?|Hali ya nani inakusukuma kutaka kusaidia, na unaona nini kuihusu?
Burden|Mzigo moyoni|What concern do you carry in your heart that you cannot easily set aside?|Ni jambo gani unalibeba moyoni ambalo huwezi kuliweka kando kwa urahisi?
Anger at injustice|Hasira dhidi ya dhuluma|What unfairness makes you angry enough to want to act? (Share only what you wish.)|Ni dhuluma ipi inakukasirisha hadi kutaka kuchukua hatua? (Shiriki tu unachopenda.)
Deep concern|Wasiwasi mkubwa|What problem do you worry about for others more than for yourself?|Ni tatizo gani unalolihangaikia kwa ajili ya wengine kuliko kwa ajili yako?
Satisfaction|Kuridhika|After which kind of work do you feel quietly satisfied?|Ni baada ya kazi ya aina gani unajisikia kuridhika kimya kimya?
Fulfillment|Kutosheka|When have you felt deeply fulfilled, and what were you doing?|Ni lini ulihisi kutosheka kwa kina, na ulikuwa unafanya nini?
Inspiration|Msukumo|Whose life or work inspires you, and what exactly inspires you about it?|Maisha au kazi ya nani inakutia msukumo, na ni nini hasa kinachokutia msukumo?
Empathy|Kuelewa hisia za wengine|When do you easily sense what another person is feeling, and what do you do with that?|Ni lini unahisi kwa urahisi mtu mwingine anachohisi, na unafanya nini na hilo?
Grief for suffering|Huzuni kwa mateso|What suffering do you find hard to see without wanting to respond? (Optional.)|Ni mateso gani unayoona vigumu kuyaona bila kutaka kuitikia? (Si lazima.)
*Persistent emotional attraction|Mvuto wa kihisia wa kudumu|What cause, place or kind of person keeps pulling at you over the years?|Ni jambo, mahali au aina ya watu gani inaendelea kukuvuta kwa miaka mingi?`,
  ability: `*Talents|Vipaji|What comes to you more easily than it does to most people around you?|Ni nini kinakujia kwa urahisi zaidi kuliko kwa watu wengi wanaokuzunguka?
*Skills|Ujuzi|Which skills have you practised long enough to do well?|Ni ujuzi gani umeufanyia mazoezi kwa muda mrefu hadi ukaufanya vizuri?
Gifts|Karama|What do others say you do in a way that is special or uplifting?|Wengine husema unafanya nini kwa namna ya pekee au inayotia moyo?
*Strengths|Nguvu|What are your three greatest strengths, with an example of each in action?|Nguvu zako tatu kuu ni zipi, pamoja na mfano wa kila moja ikitumika?
Competencies|Umahiri|What tasks could you be trusted with from start to finish?|Ni kazi zipi ungeweza kukabidhiwa kuanzia mwanzo hadi mwisho?
Expertise|Utaalamu|In what area do people treat you as the person who knows?|Katika eneo gani watu wanakuchukulia kama mtu anayejua?
Knowledge|Maarifa|What do you know deeply because you studied it or lived it?|Unajua nini kwa kina kwa sababu uliisomea au uliishi?
Aptitudes|Uwezo wa kuzaliwa|What kinds of problems do you find yourself solving naturally?|Ni aina gani ya matatizo unayojikuta ukiyatatua kwa asili?
Learning ability|Uwezo wa kujifunza|What have you learned quickly, and how do you learn best?|Ni nini umejifunza haraka, na unajifunza vizuri zaidi kwa njia gani?
Leadership capacity|Uwezo wa kuongoza|When have people looked to you to organise or lead, formally or informally?|Ni lini watu wamekutegemea kupanga au kuongoza, rasmi au isivyo rasmi?`,
  achievement: `*Major accomplishments|Mafanikio makubwa|What is the accomplishment you are proudest of, and what did it take?|Ni mafanikio gani unajivunia zaidi, na yalihitaji nini?
Recognized strengths|Nguvu zinazotambuliwa|What have others formally or informally recognised you for?|Wengine wamekutambua kwa nini, rasmi au isivyo rasmi?
Awards|Tuzo|Which awards, certificates or honours have you received, and what were they for?|Ni tuzo, vyeti au heshima zipi umepokea, na zilikuwa za nini?
Positive feedback|Maoni chanya|What good feedback do you hear again and again?|Ni maoni mazuri gani unayoyasikia tena na tena?
*Consistent results|Matokeo ya kudumu|Where do you reliably produce good results, year after year?|Ni wapi unazalisha matokeo mazuri kwa uhakika, mwaka baada ya mwaka?
Successful projects|Miradi iliyofanikiwa|Which projects succeeded because of your contribution?|Ni miradi ipi ilifanikiwa kwa sababu ya mchango wako?
*Measurable impact|Athari inayopimika|What changed for people in a way you could count or describe, because of your work?|Ni nini kilibadilika kwa watu kwa namna unayoweza kuhesabu au kuelezea, kwa sababu ya kazi yako?`,
  value: `*Service|Huduma|When did serving others guide a real choice you made?|Ni lini kuwahudumia wengine kuliongoza uamuzi halisi uliofanya?
Excellence|Ubora|Where do you refuse to settle for less than your best, and why?|Ni wapi unakataa kuridhika na chini ya uwezo wako, na kwa nini?
*Integrity|Uadilifu|When did you stay honest at a cost to yourself?|Ni lini ulibaki mwaminifu hata ikakugharimu?
Compassion|Huruma|When did compassion change what you decided to do?|Ni lini huruma ilibadilisha uliyoamua kufanya?
Justice|Haki|What does fairness mean to you in practice, and when have you defended it?|Haki inamaanisha nini kwako kivitendo, na ni lini umeitetea?
Faith|Imani|What role, if any, does faith or a deeper belief play in your decisions? (Optional.)|Imani au itikadi ya ndani inachukua nafasi gani, kama ipo, katika maamuzi yako? (Si lazima.)
Freedom|Uhuru|What kind of freedom do you protect in your own life or for others?|Ni uhuru wa aina gani unaoulinda katika maisha yako au kwa ajili ya wengine?
Equality|Usawa|When have you treated or stood up for people as equals when others did not?|Ni lini umewachukulia watu au kuwasimamia kama sawa wakati wengine hawakufanya hivyo?
Stewardship|Uwakili|What have you been trusted to look after, and how do you care for it?|Umeaminiwa kutunza nini, na unakitunzaje?
Growth|Ukuaji|In what area are you determined to keep growing?|Ni katika eneo gani umedhamiria kuendelea kukua?
Learning|Kujifunza|What do you most love to learn, and what do you do with what you learn?|Unapenda zaidi kujifunza nini, na unafanya nini na unachojifunza?
Family|Familia|How do your family responsibilities and relationships shape your choices?|Majukumu na mahusiano yako ya kifamilia yanaathirije maamuzi yako?
*Community|Jamii|What do you owe to your community, and what do you feel it owes you?|Unadaiwa nini na jamii yako, na unahisi jamii inakudai nini?`,
  experience: `Childhood experiences|Uzoefu wa utotoni|Optional: What from your childhood shaped what you care about today?|Si lazima: Ni nini kutoka utotoni mwako kilichounda unachojali leo?
Family background|Malezi ya familia|Optional: What did your family background teach you about work, people or faith?|Si lazima: Malezi ya familia yako yalikufundisha nini kuhusu kazi, watu au imani?
Education|Elimu|What did you study or learn, formally or informally, that still shapes your path?|Ulisomea au ulijifunza nini, rasmi au isivyo rasmi, kinachoendelea kuathiri njia yako?
*Work experiences|Uzoefu wa kazi|Which work experiences taught you the most, and what did you learn?|Ni uzoefu gani wa kazi ulikufundisha zaidi, na ulijifunza nini?
Ministry experiences|Uzoefu wa huduma|What service, volunteering or ministry experiences have you had, and what did they show you?|Umepata uzoefu gani wa huduma, kujitolea au huduma ya kiroho, na ulikuonyesha nini?
Successes|Mafanikio|Which success taught you something about how you work best?|Ni mafanikio gani yalikufundisha jambo kuhusu jinsi unavyofanya kazi vizuri zaidi?
Failures|Kushindwa|What setback taught you something useful, and what did you change afterwards?|Ni kikwazo gani kilikufundisha jambo la maana, na ulibadilisha nini baadaye?
Challenges|Changamoto|What difficulty have you worked through, and what strength did it reveal?|Ni ugumu gani umeushinda, na ulionyesha nguvu gani?
Suffering|Mateso|Optional: Has a painful season taught you something you now use to help others? Share only what you wish.|Si lazima: Je, kipindi chenye maumivu kimekufundisha jambo unalolitumia sasa kuwasaidia wengine? Shiriki tu unachopenda.
*Turning points|Mageuzi ya maisha|What was a turning point after which your direction changed?|Ni nini kilikuwa kipindi cha mabadiliko baada ya hapo mwelekeo wako ulibadilika?
Defining moments|Nyakati za kuamua|What moment showed you clearly who you are?|Ni wakati gani ulikuonyesha wazi wewe ni nani?
*Lessons learned|Mafunzo uliyopata|What are the three most important lessons your life has taught you so far?|Ni mafunzo matatu muhimu zaidi ambayo maisha yamekufundisha hadi sasa ni yapi?`,
  opportunity: `*Open doors|Milango iliyofunguka|What doors have opened for you, sometimes without you pushing?|Ni milango gani imekufunguka, wakati mwingine bila wewe kusukuma?
*Invitations|Mialiko|What invitations to serve, lead or contribute have you received?|Umepokea mialiko gani ya kuhudumu, kuongoza au kuchangia?
*Available resources|Rasilimali zilizopo|What people, skills, tools or money could you use right now if you chose to?|Ni watu, ujuzi, zana au pesa zipi ungeweza kutumia sasa hivi ukichagua?
Strategic connections|Mahusiano ya kimkakati|Who do you know who could open a door or advise you on a direction?|Unamjua nani anayeweza kukufungulia mlango au kukushauri kuhusu mwelekeo?
Emerging trends|Mwelekeo mpya|What trend in your field or community do you see before others do?|Ni mwelekeo gani katika fani au jamii yako unaouona kabla ya wengine?
Market gaps|Mapengo sokoni|What need or service is missing around you that you could help fill?|Ni hitaji au huduma gani haipo karibu nawe ambayo unaweza kusaidia kuijaza?
Community opportunities|Fursa za jamii|What programmes or projects in your community could use your help?|Ni programu au miradi gani katika jamii yako inayoweza kutumia msaada wako?
Scholarships|Udhamini wa masomo|What scholarships, courses or training are open to you?|Ni udhamini, kozi au mafunzo gani yako wazi kwako?
Job opportunities|Fursa za ajira|What jobs or income opportunities are realistically available to you?|Ni ajira au fursa za kipato zipi zinapatikana kwako kwa uhalisia?
Leadership opportunities|Fursa za uongozi|Where could you step into leadership, even in a small way?|Ni wapi ungeweza kuingia kwenye uongozi, hata kwa njia ndogo?`,
  environment: `Geographic location|Mahali ulipo|How does where you live make some paths easier and others harder?|Mahali unapoishi kunarahisisha njia gani na kuzifanya nyingine kuwa ngumu zaidi?
*Community context|Mazingira ya jamii|What does your community need and expect of people like you?|Jamii yako inahitaji na kutarajia nini kutoka kwa watu kama wewe?
*Available resources|Rasilimali ulizo nazo|What resources of time, money, tools or space do you realistically have?|Una rasilimali gani za muda, pesa, zana au nafasi kwa uhalisia?
Cultural background|Asili ya utamaduni|How do your culture and language shape how you serve and lead?|Utamaduni na lugha yako vinaathirije jinsi unavyohudumu na kuongoza?
Economic conditions|Hali ya kiuchumi|How do current economic conditions limit or open your options?|Hali ya sasa ya kiuchumi inapunguza au kufungua chaguo zako vipi?
Social networks|Mitandao ya kijamii|Which groups or networks support you, and which do you support?|Ni makundi au mitandao gani inakusaidia, na ni ipi unaisaidia?
Institutional affiliations|Taasisi unazohusiana nazo|Which organisations, congregations or institutions are you part of?|Ni mashirika, jumuiya au taasisi zipi wewe ni sehemu yake?
*Current responsibilities|Majukumu ya sasa|What responsibilities must you carry now, and how much room do they leave for something new?|Ni majukumu gani lazima ubebe sasa, na yanaacha nafasi kiasi gani kwa jambo jipya?`,
  direction: `*Recurring themes|Mada zinazojirudia|Which themes keep reappearing across the different seasons of your life?|Ni mada zipi zinaendelea kujitokeza katika vipindi tofauti vya maisha yako?
Repeated opportunities|Fursa zinazojirudia|What kind of opportunity keeps finding you?|Ni aina gani ya fursa inaendelea kukutafuta?
Long-term patterns|Mielekeo ya muda mrefu|What pattern do you see when you look back over ten years or more?|Unaona mtindo gani ukiangalia nyuma miaka kumi au zaidi?
Emerging interests|Mapendeleo yanayoibuka|What new interest has been growing in you recently?|Ni hamu gani mpya imekuwa ikikua ndani yako hivi karibuni?
Increasing effectiveness|Ufanisi unaoongezeka|In what area are you getting noticeably better each year?|Katika eneo gani unazidi kuwa bora dhahiri kila mwaka?
Growing influence|Ushawishi unaokua|Where is your influence growing, and among whom?|Ushawishi wako unakua wapi, na miongoni mwa nani?
*Future vision|Maono ya baadaye|Picture your life five years from now going well. What are you doing?|Fikiria maisha yako miaka mitano ijayo yakiwa mazuri. Unafanya nini?
Strategic positioning|Nafasi ya kimkakati|Where could your mix of skills and experience be unusually useful?|Ni wapi mchanganyiko wako wa ujuzi na uzoefu unaweza kuwa wa manufaa kupita kawaida?
*Life trajectory|Mwelekeo wa maisha|If nothing changed, where is your current path leading, and do you want that?|Kama hakuna kitu kingebadilika, njia yako ya sasa inaelekea wapi, na je unataka hivyo?`,
  influence: `*People seek your advice|Watu hutafuta ushauri wako|What do people come to you for advice about?|Watu huja kwako kwa ushauri kuhusu nini?
People follow your leadership|Watu hufuata uongozi wako|When have people chosen to follow your lead, and why do you think they did?|Ni lini watu wamechagua kufuata uongozi wako, na unadhani ni kwa nini?
People learn from you|Watu hujifunza kutoka kwako|What have people learned from you, with or without you teaching them?|Watu wamejifunza nini kutoka kwako, kwa kufundishwa au bila kufundishwa?
*People trust you|Watu hukuamini|What do people trust you with, and what does that trust tell you?|Watu wanakuamini kwa nini, na uaminifu huo unakuambia nini?
People are inspired by you|Watu hutiwa moyo na wewe|Who has said you inspired them, and what did they point to?|Ni nani amesema umemtia moyo, na alitaja nini?
*People are helped by your work|Watu hunufaika na kazi yako|Whose life is better because of something you did, and how?|Maisha ya nani ni bora kwa sababu ya ulichofanya, na vipi?`,
  need: `*Social problems|Matatizo ya kijamii|Which social problem concerns you most, and why?|Ni tatizo gani la kijamii linalokuhusu zaidi, na kwa nini?
*Community needs|Mahitaji ya jamii|What does your community most need that is not being met?|Jamii yako inahitaji nini zaidi ambacho hakijatimizwa?
*Human suffering|Mateso ya binadamu|What kind of human suffering do you most want to reduce?|Ni mateso ya binadamu ya aina gani unayotaka zaidi kuyapunguza?
Poverty|Umaskini|How have you seen poverty affect people close to you, and what might help?|Umeona umaskini ukiwaathiri vipi watu walio karibu nawe, na nini kinaweza kusaidia?
Illiteracy|Kutojua kusoma na kuandika|Where do you see a lack of reading, writing or basic skills holding people back?|Unaona wapi ukosefu wa kusoma, kuandika au ujuzi wa msingi ukiwarudisha watu nyuma?
Injustice|Dhuluma|What injustice do you see that others seem to overlook?|Ni dhuluma gani unayoiona ambayo wengine wanaonekana kuipuuza?
Unemployment|Ukosefu wa ajira|How does unemployment show up around you, and what could help?|Ukosefu wa ajira unaonekanaje karibu nawe, na nini kingesaidia?
Health challenges|Changamoto za afya|What health challenge in your community would you most like to see improved?|Ni changamoto gani ya afya katika jamii yako ungependa zaidi kuona ikiboreshwa?
Environmental challenges|Changamoto za mazingira|What environmental problem near you worries you most?|Ni tatizo gani la mazingira karibu nawe linalokuhangaisha zaidi?
Spiritual needs|Mahitaji ya kiroho|What spiritual or moral needs do you notice in people around you?|Ni mahitaji gani ya kiroho au kimaadili unayoyaona kwa watu wanaokuzunguka?`,
  divine: `*Prayer impressions|Hisia za sala|In prayer or quiet reflection, what impressions keep returning about your direction?|Katika sala au tafakari ya utulivu, ni hisia zipi zinaendelea kurudi kuhusu mwelekeo wako?
*Calling|Wito|What do you sense you are called to, and how has that sense developed?|Unahisi unaitwa kufanya nini, na hisia hiyo imekuaje?
Spiritual gifts|Karama za kiroho|Which spiritual gifts do you or others recognise in you, and how are they used?|Ni karama gani za kiroho wewe au wengine mnazitambua kwako, na zinatumikaje?
Prophetic words|Maneno ya kinabii|Optional: Has anyone spoken words over your life that you are still weighing? How are you testing them?|Si lazima: Je, kuna aliyesema maneno juu ya maisha yako ambayo bado unayapima? Unayajaribuje?
Divine encounters|Mikutano ya kiungu|Optional: Have you had an experience you understand as an encounter with God? What did it point toward?|Si lazima: Je, umepata uzoefu unaouelewa kama kukutana na Mungu? Ulielekeza wapi?
Scripture insights|Mwanga kutoka Maandiko|What passages of Scripture have spoken to your direction, and how do you understand them?|Ni vifungu gani vya Maandiko vimezungumza na mwelekeo wako, na unavielewaje?
Visions|Maono|Optional: Have you had a picture or vision of the future that stays with you? How are you testing it?|Si lazima: Je, umepata taswira au maono ya siku zijazo yanayobaki nawe? Unayajaribuje?
Dreams|Ndoto za usiku|Optional: Have any dreams seemed meaningful to your direction? What did you do with them?|Si lazima: Je, kuna ndoto zilizoonekana na maana kwa mwelekeo wako? Ulifanya nini nazo?
Inner conviction|Hakika ya ndani|What conviction do you hold inwardly that has stayed steady over time?|Una hakika gani moyoni ambayo imebaki thabiti kwa muda?
*Peace about a direction|Amani kuhusu mwelekeo|About which direction do you feel settled peace, and does wise counsel agree?|Kuhusu mwelekeo gani unahisi amani thabiti, na je, ushauri wa hekima unakubaliana?`,
  relationship: `*Children|Watoto|What draws you to children, and what would you want to do for them?|Ni nini kinakuvutia kwa watoto, na ungependa kuwafanyia nini?
*Youth|Vijana|What do you want young people to have that you wish you had?|Unataka vijana wawe na nini ambacho ungetamani ungekuwa nacho?
Women|Wanawake|What do you notice about the lives of women around you that you would like to help improve?|Unaona nini kuhusu maisha ya wanawake wanaokuzunguka ambacho ungependa kusaidia kuboresha?
Men|Wanaume|What do you notice about the lives of men around you that you would like to help improve?|Unaona nini kuhusu maisha ya wanaume wanaokuzunguka ambacho ungependa kusaidia kuboresha?
Families|Familia|What do families around you need, and what could you offer?|Familia zinazokuzunguka zinahitaji nini, na unaweza kutoa nini?
*Communities|Jamii|Which community do you feel most responsible for, and what does it need?|Ni jamii ipi unahisi kuwa na wajibu nayo zaidi, na inahitaji nini?
Elderly people|Wazee|How could you serve or learn from elderly people?|Ungewezaje kuwahudumia au kujifunza kutoka kwa wazee?
People with disabilities|Watu wenye ulemavu|What do you see that could make life fairer for people with disabilities?|Unaona nini kinachoweza kufanya maisha kuwa ya haki zaidi kwa watu wenye ulemavu?
Students|Wanafunzi|What do students you know struggle with, and how could you help?|Wanafunzi unaowajua wanahangaika na nini, na ungewezaje kusaidia?
Entrepreneurs|Wajasiriamali|What do small business owners around you need that you could provide?|Wamiliki wa biashara ndogo wanaokuzunguka wanahitaji nini ambacho ungeweza kutoa?
Farmers|Wakulima|What would help farmers you know, and what could you contribute?|Nini kingewasaidia wakulima unaowajua, na ungechangia nini?
Leaders|Viongozi|What would help leaders you know lead better, and what could you offer?|Nini kingewasaidia viongozi unaowajua kuongoza vizuri zaidi, na ungetoa nini?
Churches|Makanisa|Which churches or other faith communities do you feel drawn to serve, and how?|Ni makanisa au jumuiya nyingine za imani zipi unavutwa kuzihudumia, na kwa njia gani?
Nations|Mataifa|Optional: Is there a nation or region you feel drawn to serve? What draws you?|Si lazima: Je, kuna taifa au eneo unalovutwa kulihudumia? Ni nini kinakuvuta?`,
  contribution: `Transformation|Mabadiliko|What kind of change would you most like to help bring about in people's lives?|Ni mabadiliko ya aina gani ungependa zaidi kusaidia kuyaleta katika maisha ya watu?
*Empowerment|Uwezeshaji|How could you help people do more for themselves?|Ungewezaje kuwasaidia watu kujifanyia zaidi wao wenyewe?
Healing|Uponyaji|What kind of healing, physical, emotional or social, could you help with?|Ni uponyaji wa aina gani, wa kimwili, kihisia au kijamii, ungeweza kusaidia?
Development|Maendeleo|What would you like to see developed or built in your community?|Ungependa kuona nini kikiendelezwa au kujengwa katika jamii yako?
*Education|Elimu|What would you like people to learn, and how would you help them learn it?|Ungependa watu wajifunze nini, na ungewasaidiaje kukijifunza?
Restoration|Urejesho|What has been broken or lost that you would like to help restore?|Ni nini kimevunjika au kupotea ambacho ungependa kusaidia kukirejesha?
Innovation|Ubunifu|What new idea or solution would you like to bring into being?|Ni wazo au suluhisho gani jipya ungependa kulileta?
Justice|Haki|How could you contribute to fairness in your community or workplace?|Ungewezaje kuchangia haki katika jamii au mahali pako pa kazi?
Poverty reduction|Kupunguza umaskini|How could your work help people earn, save or build a stable livelihood?|Kazi yako ingewezaje kuwasaidia watu kupata kipato, kuweka akiba au kujenga maisha thabiti?
*Leadership development|Kukuza uongozi|Whom could you help grow into a leader, and how?|Ungeweza kumsaidia nani kukua kuwa kiongozi, na vipi?
Discipleship|Kuwafanya wanafunzi|Optional: Whom do you help grow in faith or character, and how?|Si lazima: Unamsaidia nani kukua katika imani au tabia, na vipi?
Economic growth|Ukuaji wa uchumi|How could your work help create jobs or grow the local economy?|Kazi yako ingewezaje kusaidia kutengeneza ajira au kukuza uchumi wa eneo lako?`,
  legacy: `*Desired legacy|Urithi unaoutaka|What would you like people to say you helped them with, years from now?|Ungependa watu waseme ulikusaidia nini, miaka kadhaa ijayo?
*Life mission|Dhamira ya maisha|If you wrote one sentence about your life mission today, what would it say?|Kama ungeandika sentensi moja kuhusu dhamira ya maisha yako leo, ingesema nini?
Long-term contribution|Mchango wa muda mrefu|What contribution do you want to still be making in twenty years?|Ni mchango gani ungependa uendelee kuutoa miaka ishirini ijayo?
Historical impact|Athari ya kihistoria|What would you like to be remembered for in your family or community?|Ungependa kukumbukwa kwa nini katika familia au jamii yako?
Generational influence|Ushawishi wa vizazi|What would you like to pass to the next generation?|Ungependa kuwarithisha nini kizazi kijacho?
*Enduring change|Mabadiliko ya kudumu|What lasting change would you be glad to have helped bring about?|Ni mabadiliko gani ya kudumu ungefurahi kuwa ulisaidia kuyaleta?`,
};

// The one tag type that fits each question best, in question order.
// R = Role, D = Domain, S = Strength, P = People, C = Contribution
export const BEST_TAG = {
  internal: "RRRDDCCRRRCRCDS",
  emotional: "DDPDCPSSRSCD",
  ability: "SSSSSDDSSR",
  achievement: "SSDSDDC",
  value: "CSRPCRCPDSDPP",
  experience: "RRDSDSRSCDRR",
  opportunity: "DRSPDCDDRR",
  environment: "DPSRDPDR",
  direction: "DRDDSPRDC",
  influence: "DRSRSP",
  need: "DPCCDCPDDP",
  divine: "DRSRCCCDRD",
  relationship: "PPPPPPPPPPPPDD",
  contribution: "CCCDDCSCCPPD",
  legacy: "CRCRPC",
};
export const TAG_LETTER = { R: "role", D: "domain", S: "strength", P: "people", C: "contribution" };

export const QUESTIONS = [];
CATEGORIES.forEach((c) => {
  RAW[c.id].split("\n").forEach((line, i) => {
    const short = line.charAt(0) === "*";
    const [ce, cs, qe, qw] = (short ? line.slice(1) : line).split("|");
    QUESTIONS.push({ id: `${c.id}-${String(i + 1).padStart(2, "0")}`, cat: c.id, kind: "text", short, dim: TAG_LETTER[BEST_TAG[c.id].charAt(i)], pathway: c.pathway, clue: { en: ce, sw: cs }, q: { en: qe, sw: qw } });
  });
});
export const VALUES = [
  { en: "Service", sw: "Huduma" }, { en: "Excellence", sw: "Ubora" }, { en: "Integrity", sw: "Uadilifu" }, { en: "Compassion", sw: "Huruma" },
  { en: "Justice", sw: "Haki" }, { en: "Faith", sw: "Imani" }, { en: "Freedom", sw: "Uhuru" }, { en: "Equality", sw: "Usawa" },
  { en: "Stewardship", sw: "Uwakili" }, { en: "Growth", sw: "Ukuaji" }, { en: "Learning", sw: "Kujifunza" }, { en: "Family", sw: "Familia" }, { en: "Community", sw: "Jamii" },
];
export const valLabel = (v) => { const f = VALUES.find((x) => x.en === v); return f ? L(f) : v; };
QUESTIONS.push({ id: "value-pick", cat: "value", kind: "values", short: true, clue: { en: "Your top values", sw: "Maadili yako makuu" }, q: { en: "Of these, choose up to three values that matter most in your decisions.", sw: "Kati ya haya, chagua hadi maadili matatu yanayokuhusu zaidi katika maamuzi yako." } });

// Answers saved by earlier versions keep feeding the evidence counts
export const LEGACY_CAT = { q03: "internal", q04: "internal", q05: "experience", q06: "experience", q07: "ability", q08: "ability", q09: "achievement", q10: "influence", q11: "emotional", q12: "value", q13: "value", q14: "emotional", q15: "value", q16: "experience", q17: "value", q18: "divine", q19: "divine", q20: "relationship", q21: "need", q22: "need", q23: "contribution", q24: "legacy", q25: "opportunity", q26: "environment", q27: "direction" };
export const QMAP = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]));
Object.entries(LEGACY_CAT).forEach(([id, cat]) => { QMAP[id] = { id, cat, legacy: true }; });

export const TESTS = [
  { k: "consistency", label: { en: "Consistency", sw: "Uthabiti" }, q: { en: "Has this shown up across different periods of your life?", sw: "Je, hili limejitokeza katika vipindi tofauti vya maisha yako?" } },
  { k: "alignment", label: { en: "Alignment", sw: "Mlingano" }, q: { en: "Does it fit your deepest values and convictions?", sw: "Je, linaendana na maadili na imani zako za ndani kabisa?" } },
  { k: "fruit", label: { en: "Fruit", sw: "Matunda" }, q: { en: "Has pursuing it produced real benefit for you or others?", sw: "Je, kulifuatilia kumeleta manufaa halisi kwako au kwa wengine?" } },
  { k: "confirmation", label: { en: "Confirmation", sw: "Uthibitisho" }, q: { en: "Do people you trust independently notice this in you?", sw: "Je, watu unaowaamini huliona hili kwako bila kuambiwa?" } },
  { k: "endurance", label: { en: "Endurance", sw: "Uvumilivu" }, q: { en: "Does it last through difficulty, failure or criticism?", sw: "Je, linadumu katika magumu, kushindwa au ukosoaji?" } },
];

export const SIX = [
  { k: "clarity", label: { en: "Clarity", sw: "Uwazi" }, q: { en: "Could someone unfamiliar with your life understand it?", sw: "Je, mtu asiyejua maisha yako anaweza kuelewa?" } },
  { k: "authenticity", label: { en: "Authenticity", sw: "Uhalisia" }, q: { en: "Does it sound like your voice and your values?", sw: "Je, linasikika kama sauti na maadili yako?" } },
  { k: "alignment", label: { en: "Alignment", sw: "Mlingano" }, q: { en: "Does it fit the main clues in your life?", sw: "Je, linaendana na vidokezo vikuu vya maisha yako?" } },
  { k: "energy", label: { en: "Energy", sw: "Nguvu mpya" }, q: { en: "Do you feel energised reading it?", sw: "Je, unahisi kutiwa nguvu unapolisoma?" } },
  { k: "service", label: { en: "Service", sw: "Huduma" }, q: { en: "Does it benefit others, not only you?", sw: "Je, linawafaidi wengine, si wewe peke yako?" } },
  { k: "sustain", label: { en: "Sustainability", sw: "Uendelevu" }, q: { en: "Could you keep this up for many years?", sw: "Je, unaweza kuendelea nalo kwa miaka mingi?" } },
];

export const CAUTIONS = {
  emotional: { en: "Feelings are useful clues, but they are not always accurate. Check them against your other evidence.", sw: "Hisia ni vidokezo vya msaada, lakini si sahihi kila wakati. Zilinganishe na ushahidi wako mwingine." },
  influence: { en: "Praise can be polite or shaped by culture. Look for people who repeat it unprompted.", sw: "Sifa zinaweza kuwa za adabu au za kiutamaduni. Tafuta watu wanaorudia kusema bila kusukumwa." },
  need: { en: "A need can be bigger than your calling or your capacity. Choose a part you can realistically serve.", sw: "Hitaji linaweza kuwa kubwa kuliko wito au uwezo wako. Chagua sehemu unayoweza kuihudumia kwa uhalisia." },
  legacy: { en: "A hoped-for legacy may not match what you can sustain. Test it with small steps.", sw: "Urithi unaoutarajia huenda usilingane na unachoweza kudumisha. Ujaribu kwa hatua ndogo." },
};

export const SEASONS = [
  { k: "Preparation", en: "Preparation", sw: "Maandalizi", d: { en: "Building skills, character and readiness.", sw: "Kujenga ujuzi, tabia na utayari." } },
  { k: "Growth", en: "Growth", sw: "Ukuaji", d: { en: "Learning fast and widening your reach.", sw: "Kujifunza haraka na kupanua wigo." } },
  { k: "Testing", en: "Testing", sw: "Kujaribiwa", d: { en: "Meeting difficulty that shows what holds.", sw: "Kukutana na magumu yanayoonyesha kinachosimama." } },
  { k: "Increase", en: "Increase", sw: "Kuongezeka", d: { en: "Taking on more responsibility or influence.", sw: "Kubeba majukumu au ushawishi zaidi." } },
  { k: "Pruning", en: "Pruning", sw: "Kupogoa", d: { en: "Letting go of what no longer fits.", sw: "Kuachilia yasiyofaa tena." } },
  { k: "Legacy", en: "Legacy", sw: "Urithi", d: { en: "Passing on what you have learned.", sw: "Kuwarithisha wengine ulichojifunza." } },
];

export const DAILY = [
  { en: "Which role am I mainly serving in today?", sw: "Leo nahudumu hasa katika nafasi gani?" },
  { en: "Who am I here to help today?", sw: "Leo niko hapa kumsaidia nani?" },
  { en: "What kind of work is most needed from me today?", sw: "Ni kazi ya aina gani inahitajika zaidi kutoka kwangu leo?" },
  null,
  { en: "How can I make my best contribution today?", sw: "Ninawezaje kutoa mchango wangu bora leo?" },
];
export const WHERE_CORE = { en: "Where am I positioned to help today?", sw: "Leo nimewekwa wapi niweze kusaidia?" };
export const WHERE_CHR = { en: "Where has God placed me today?", sw: "Leo Mungu ameniweka wapi?" };

export const TRUSTED_Q = [
  { en: "What do you see me doing well, again and again?", sw: "Unaniona nikifanya nini vizuri tena na tena?" },
  { en: "When have you seen me make a real difference to someone?", sw: "Ni lini umeniona nikileta tofauti halisi kwa mtu?" },
  { en: "Which roles do you picture me in, and why?", sw: "Unaniwazia katika nafasi zipi, na kwa nini?" },
  { en: "What do you think I should be careful about?", sw: "Unadhani nichukue tahadhari kuhusu nini?" },
];

export const FORMULAS = [
  { n: 1, name: { en: "Formula 1", sw: "Fomula 1" }, f: { en: (v) => `My purpose is to use ${v.strength} to serve ${v.people} within ${v.domain}, as a ${v.role}, toward ${v.contribution}.`, sw: (v) => `Kusudi langu ni kutumia ${v.strength} kuwahudumia ${v.people} katika ${v.domain}, kama ${v.role}, kuelekea ${v.contribution}.` } },
  { n: 2, name: { en: "Formula 2", sw: "Fomula 2" }, f: { en: (v) => `I want to be a ${v.role} who uses ${v.strength} to support ${v.people}, contributing ${v.contribution}.`, sw: (v) => `Ninataka kuwa ${v.role} anayetumia ${v.strength} kuwasaidia ${v.people}, nikichangia ${v.contribution}.` } },
  { n: 3, name: { en: "Formula 3", sw: "Fomula 3" }, f: { en: (v) => `My purpose is to use my gifts and experience in ${v.strength} so that ${v.people} can experience ${v.contribution}.`, sw: (v) => `Kusudi langu ni kutumia vipawa na uzoefu wangu katika ${v.strength} ili ${v.people} wapate ${v.contribution}.` } },
];

export const CRISIS = /(suicid|kill myself|end my life|want to die|self[- ]?harm|hurt myself|no reason to live|better off dead|kujiua|nijiue|kujiumiza|kujidhuru|nataka kufa|sitaki kuishi|bora nife)/i;
export const SAFETY_MSG = {
  en: "What you are going through matters more than any purpose question right now. If you might act on thoughts of harming yourself, please contact your local emergency services now, or reach someone you trust and ask them to stay with you. I am an AI and cannot replace human support. When you are ready, I am here to talk.",
  sw: "Unachopitia ni muhimu zaidi kuliko swali lolote la kusudi kwa sasa. Ikiwa unaweza kuchukua hatua ya kujidhuru, tafadhali wasiliana na huduma za dharura za eneo lako sasa, au mtafute mtu unayemwamini umwombe awe nawe. Mimi ni AI na siwezi kuchukua nafasi ya msaada wa binadamu. Ukiwa tayari, niko hapa kuzungumza.",
};

