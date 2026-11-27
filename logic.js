// Evidence mapping, clusters, labels and data migration.
import { LANG, setLang, t, tf, L, SW } from "./i18n.js";
import { DIMS, dimLabel, G, GROUPS, VOCAB, VMAP, ALIAS, isCustom, D, nk, clean, cap, lc, sp, toEntry, fixEntry, CATS, GROUP_META, CATEGORIES, RAW, BEST_TAG, TAG_LETTER, QUESTIONS, VALUES, valLabel, LEGACY_CAT, QMAP, TESTS, SIX, CAUTIONS, SEASONS, DAILY, WHERE_CORE, WHERE_CHR, TRUSTED_Q, FORMULAS, CRISIS, SAFETY_MSG } from "./content.js";

export const STORE_KEY = "purpose:state:v1";
/* ------------------------------- LOGIC --------------------------------- */

export const todayStr = () => new Date().toISOString().slice(0, 10);
export const uid = () => Math.random().toString(36).slice(2, 9);
export const aan = (s) => (/^[aeiou]/i.test(s || "") ? "an" : "a");
export const daysBetween = (a, b) => Math.floor((new Date(b) - new Date(a)) / 86400000);
export const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x.toISOString().slice(0, 10); };

export const INITIAL = {
  v: 4, route: "short", lang: "en", onboarded: false, name: "", pathway: "core", goals: [], personalize: false,
  answers: {}, values: [], clusters: [], statement: { formula: 1, text: "", six: {}, versions: [] },
  experiment: null, pastExperiments: [], reflections: [], weekly: [], trusted: [], season: null,
  events: [], corrections: {}, chat: [], reports: [],
};

export function migrate(saved) {
  const d = { ...INITIAL, ...saved };
  if (!saved.v || saved.v < 3) {
    const ans = {};
    Object.entries(d.answers || {}).forEach(([id, a]) => {
      const ent = {};
      DIMS.forEach((m) => { ent[m.k] = ((a.entries && a.entries[m.k]) || []).map((x) => fixEntry(m.k, x)); });
      ans[id] = { ...a, entries: ent };
    });
    d.answers = ans;
    d.clusters = (d.clusters || []).map((c) => {
      const vals = {};
      DIMS.forEach((m) => { vals[m.k] = fixEntry(m.k, c.vals && c.vals[m.k]) || ""; });
      return { ...c, vals };
    });
    d.v = 3;
  }
  if (!d.lang) d.lang = "en";
  if (!d.route) d.route = "short";
  d.v = 4;
  return d;
}

export function computeEvidence(answers) {
  const ev = {};
  DIMS.forEach((d) => { ev[d.k] = {}; });
  const cooc = {};
  Object.entries(answers).forEach(([qid, a]) => {
    if (a.status !== "answered") return;
    const q = QMAP[qid];
    if (!q || !q.cat) return;
    const items = [];
    DIMS.forEach((d) => {
      ((a.entries && a.entries[d.k]) || []).forEach((e) => {
        const k = nk(e);
        if (!ev[d.k][k]) ev[d.k][k] = { label: e, answers: new Set(), cats: new Set() };
        ev[d.k][k].answers.add(qid);
        ev[d.k][k].cats.add(q.cat);
        items.push(d.k + "|" + k);
      });
    });
    for (let i = 0; i < items.length; i++) {
      for (let j = 0; j < items.length; j++) {
        if (i !== j) { const kk = items[i] + ">" + items[j]; cooc[kk] = (cooc[kk] || 0) + 1; }
      }
    }
  });
  return { ev, cooc };
}

export function tally(ev, dim, n = 5) {
  return Object.values(ev[dim])
    .sort((a, b) => b.answers.size - a.answers.size || b.cats.size - a.cats.size || a.label.localeCompare(b.label))
    .slice(0, n);
}

export function suggestClusters(ev, cooc) {
  let seedDim = "role";
  let seeds = tally(ev, "role", 3);
  if (!seeds.length) { seedDim = "strength"; seeds = tally(ev, "strength", 3); }
  const out = [];
  const seen = new Set();
  seeds.forEach((s) => {
    const sk = nk(s.label);
    const vals = { role: "", domain: "", strength: "", people: "", contribution: "" };
    vals[seedDim] = s.label;
    DIMS.forEach((d) => {
      if (d.k === seedDim) return;
      let best = null;
      let bs = -1;
      Object.entries(ev[d.k]).forEach(([k, slot]) => {
        const sc = (cooc[seedDim + "|" + sk + ">" + d.k + "|" + k] || 0) * 2 + slot.answers.size;
        if (sc > bs) { bs = sc; best = slot.label; }
      });
      if (best) vals[d.k] = best;
    });
    const sig = DIMS.map((d) => nk(vals[d.k])).join("|");
    if (!seen.has(sig) && Object.values(vals).filter(Boolean).length >= 3) { seen.add(sig); out.push(vals); }
  });
  return out;
}

export function clusterStats(c, ev) {
  const cats = new Set();
  const ans = new Set();
  DIMS.forEach((d) => {
    const v = c.vals[d.k];
    if (!v) return;
    const s = ev[d.k][nk(v)];
    if (s) { s.cats.forEach((x) => cats.add(x)); s.answers.forEach((x) => ans.add(x)); }
  });
  return { cats: cats.size, answers: ans.size };
}

export function evidenceLabel(c, ev) {
  const { cats } = clusterStats(c, ev);
  const yes = TESTS.filter((x) => c.tests && c.tests[x.k] && c.tests[x.k].a === "yes").length;
  const conf = c.tests && c.tests.confirmation && c.tests.confirmation.a === "yes";
  if (yes >= 4 && cats >= 3 && conf) return { id: "strong", text: "Well supported by your answers" };
  if (yes >= 3 && cats >= 3) return { id: "emerging", text: "Emerging pattern" };
  if (yes >= 2 && cats >= 2) return { id: "worth", text: "Worth exploring" };
  return { id: "none", text: "Not enough evidence yet" };
}

export function clusterName(c) {
  const r = D("role", c.vals.role), d = D("domain", c.vals.domain), s = D("strength", c.vals.strength);
  const inn = LANG === "sw" ? "katika" : "in";
  if (r && d) return `${r} ${inn} ${lc(d)}`;
  if (r) return r;
  if (s && d) return `${s} ${inn} ${lc(d)}`;
  return s || d || (LANG === "sw" ? "Mwelekeo usio na jina" : "Untitled direction");
}

export function hypothesisText(c, values, experiment) {
  const v = {
    role: D("role", c.vals.role), domain: D("domain", c.vals.domain), strength: D("strength", c.vals.strength),
    people: D("people", c.vals.people), contribution: D("contribution", c.vals.contribution),
  };
  const vs = (values || []).map((x) => lc(valLabel(x)));
  if (LANG === "sw") {
    let s = "Mwelekeo unaowezekana wa kuchunguza ni ";
    s += v.role ? `kufanya kazi kama ${lc(v.role)}` : "kutumia nguvu zangu";
    if (v.domain) s += ` katika ${lc(v.domain)}`;
    if (v.strength) s += `, nikitumia au kukuza ${lc(v.strength)}`;
    if (v.people) s += ` kwa ajili ya ${lc(v.people)}`;
    if (v.contribution) s += `, kuelekea ${lc(v.contribution)}`;
    if (vs.length) s += `, kwa njia inayoheshimu ${vs.join(", ")}`;
    s += ".";
    if (experiment && experiment.action) s += ` Ninataka kujaribu hili kwa kufanya: ${lc(experiment.action)}, na kupitia nilichojifunza tarehe ${experiment.reviewDate}.`;
    return s;
  }
  let s = "A possible direction for me to explore is ";
  s += v.role ? `working as ${aan(v.role)} ${lc(v.role)}` : "using my strengths";
  if (v.domain) s += ` in ${lc(v.domain)}`;
  if (v.strength) s += `, using or developing ${lc(v.strength)}`;
  if (v.people) s += ` in service of ${lc(v.people)}`;
  if (v.contribution) s += `, toward ${lc(v.contribution)}`;
  if (vs.length) s += `, in a way that respects ${vs.join(", ")}`;
  s += ".";
  if (experiment && experiment.action) s += ` I want to test this by ${lc(experiment.action)} and review what I learn on ${experiment.reviewDate}.`;
  return s;
}

export function catProg(c, data, qs) {
  const list = qs.filter((q) => q.cat === c.id);
  if (!list.length) return 1;
  const done = list.filter((q) => ["answered", "skipped", "unsure"].includes(data.answers[q.id] && data.answers[q.id].status)).length;
  return done / list.length;
}
export const visibleCats = (pathway) => CATEGORIES.filter((c) => !c.pathway || c.pathway === pathway);

