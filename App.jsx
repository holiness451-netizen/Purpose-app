import { useState, useEffect, useMemo, useRef } from "react";
import {
  Home, Compass, Sprout, MessageCircle, User, Check, ChevronRight, ChevronLeft,
  Plus, X, Download, Trash2, ShieldCheck, Send, Flag, ArrowUp, ArrowDown, Copy,
} from "lucide-react";
import { Capacitor } from "@capacitor/core";
import { App as CapApp } from "@capacitor/app";
import { LANG, setLang, t, tf, L, SW } from "./i18n.js";
import { DIMS, dimLabel, G, GROUPS, VOCAB, VMAP, ALIAS, isCustom, D, nk, clean, cap, lc, sp, toEntry, fixEntry, CATS, GROUP_META, CATEGORIES, RAW, BEST_TAG, TAG_LETTER, QUESTIONS, VALUES, valLabel, LEGACY_CAT, QMAP, TESTS, SIX, CAUTIONS, SEASONS, DAILY, WHERE_CORE, WHERE_CHR, TRUSTED_Q, FORMULAS, CRISIS, SAFETY_MSG } from "./content.js";
import { STORE_KEY, todayStr, uid, aan, daysBetween, addDays, INITIAL, migrate, computeEvidence, tally, suggestClusters, clusterStats, evidenceLabel, clusterName, hypothesisText, catProg, visibleCats } from "./logic.js";
import { store } from "./storage.js";

// Address of the companion proxy (see server/companion-proxy.js). Empty = no AI.
const COMPANION_URL = import.meta.env.VITE_COMPANION_URL || "";

/* ------------------------------ UI ATOMS ------------------------------- */

function Evidence({ id, text }) { return <span className={`badge b-${id}`}>{t(text)}</span>; }
function Bar({ value }) { return <div className="bar" aria-hidden="true"><i style={{ width: `${Math.round(value * 100)}%` }} /></div>; }

function Seg({ items, value, onChange }) {
  return (
    <div className="pills" role="tablist">
      {items.map(([k, label]) => (
        <button key={k} role="tab" aria-selected={value === k} className={`pill ${value === k ? "on" : ""}`} onClick={() => onChange(k)}>{label}</button>
      ))}
    </div>
  );
}

function LangSwitch({ lang, setLang }) {
  return (
    <div>
      <div className="langrow" role="group" aria-label={t("Language")}>
        <button className={`chip ${lang === "en" ? "on" : ""}`} onClick={() => setLang("en")}>English</button>
        <button className={`chip ${lang === "sw" ? "on" : ""}`} onClick={() => setLang("sw")}>Kiswahili</button>
      </div>
      {lang === "sw" && <p className="small" style={{ marginTop: -6 }}>{t("Draft translation. A native Kiswahili speaker has not reviewed it yet.")}</p>}
    </div>
  );
}

/* ---------------------------- TAG EDITOR ------------------------------- */

function TagEditor({ entries, onChange, pathway, only }) {
  const [draft, setDraft] = useState({});
  const [openG, setOpenG] = useState({});
  const [faith, setFaith] = useState({});
  const add = (dim, raw) => {
    const e = toEntry(dim, raw || "");
    if (!e) return;
    const cur = entries[dim] || [];
    if (cur.some((x) => nk(x) === nk(e)) || cur.length >= 3) return;
    onChange({ ...entries, [dim]: [...cur, e] });
    setDraft((d) => ({ ...d, [dim]: "" }));
  };
  const remove = (dim, e) => onChange({ ...entries, [dim]: (entries[dim] || []).filter((x) => x !== e) });
  return (
    <div>
      {DIMS.filter((d) => !only || d.k === only).map((d) => {
        const cur = entries[d.k] || [];
        const q = clean(draft[d.k] || "");
        const showFaith = pathway === "christian" || faith[d.k];
        const groups = GROUPS[d.k].filter((g) => showFaith || !g.faith);
        const hasHiddenFaith = GROUPS[d.k].some((g) => g.faith) && !showFaith;
        const matches = q ? VOCAB[d.k].filter(([k, en, sw]) => !cur.includes(k) && (sp(en).includes(sp(q)) || sp(sw).includes(sp(q)))).slice(0, 8) : [];
        const gid = openG[d.k];
        const grp = groups.find((g) => g.id === gid);
        const full = cur.length >= 3;
        return (
          <div key={d.k} style={{ marginBottom: 16 }}>
            <label className="lbl" htmlFor={`tag-${d.k}`} style={{ marginTop: 4 }}>{dimLabel(d)} <span className="small" style={{ fontWeight: 400 }}>{L(d.ask)}</span></label>
            <div>
              {cur.map((x) => (
                <button key={x} className="chip tag" onClick={() => remove(d.k, x)} aria-label={`${t("Remove")} ${D(d.k, x)}`}>{D(d.k, x)} <X size={13} /></button>
              ))}
            </div>
            {!full && (
              <input
                id={`tag-${d.k}`} type="text" placeholder={t("Search or type your own")} value={draft[d.k] || ""}
                onChange={(e) => {
                  const v = e.target.value;
                  if (v.endsWith(",")) add(d.k, v.slice(0, -1)); else setDraft({ ...draft, [d.k]: v });
                }}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(d.k, draft[d.k]); } }}
              />
            )}
            {!full && q && (
              <div style={{ marginTop: 6 }}>
                {matches.map(([k, en, sw]) => <button key={k} className="chip" onClick={() => add(d.k, k)}>{LANG === "sw" ? sw : en}</button>)}
                <button className="chip tag" onClick={() => add(d.k, q)}>{tf("Add \"{x}\"", { x: q })}</button>
              </div>
            )}
            {!full && !q && (
              <div style={{ marginTop: 6 }}>
                <button className="btn quiet" style={{ padding: "4px 0" }} onClick={() => setOpenG({ ...openG, [d.k]: gid ? "" : groups[0].id })}>{gid ? t("Hide options") : t("Browse options")}</button>
                {gid && (
                  <div>
                    <div className="pills">
                      {groups.map((g) => <button key={g.id} className={`pill ${gid === g.id ? "on" : ""}`} onClick={() => setOpenG({ ...openG, [d.k]: g.id })}>{L(g)}</button>)}
                    </div>
                    {grp && grp.items.map(([k, en, sw]) => (
                      <button key={k} className={`chip ${cur.includes(k) ? "tag" : ""}`} disabled={cur.includes(k)} onClick={() => add(d.k, k)}>{LANG === "sw" ? sw : en}</button>
                    ))}
                    {hasHiddenFaith && <div><button className="btn quiet" style={{ padding: "4px 0" }} onClick={() => setFaith({ ...faith, [d.k]: true })}>{t("Show faith and ministry options")}</button></div>}
                  </div>
                )}
              </div>
            )}
            {full && <p className="small" style={{ margin: "4px 0 0" }}>{t("Three is the limit for each box. Remove one to add another.")}</p>}
          </div>
        );
      })}
    </div>
  );
}

/* ----------------------------- ONBOARDING ------------------------------ */

function Onboarding({ lang, setLang, onDone }) {
  const [step, setStep] = useState(0);
  const [adult, setAdult] = useState(false);
  const [limits, setLimits] = useState(false);
  const [save, setSave] = useState(false);
  const [personalize, setPersonalize] = useState(false);
  const [pathway, setPathway] = useState("core");
  const [goals, setGoals] = useState([]);
  const [name, setName] = useState("");
  const areas = ["Self-understanding", "Career direction", "Relationships", "Faith", "Contribution", "Something else"];
  return (
    <div className="scroll">
      <LangSwitch lang={lang} setLang={setLang} />
      {step === 0 && (
        <div>
          <div className="hero"><h1>PURPOSE</h1><p>{t("Discover. Develop. Fulfil.")}</p></div>
          <h2 className="t2">{t("A guided way to explore what matters to you")}</h2>
          <p>{t("You answer short questions in your own words. PURPOSE shows you patterns in what you said, suggests possible directions, and helps you test one with a small action.")}</p>
          <div className="card"><h3 className="t3">{t("What PURPOSE can do")}</h3><p className="small" style={{ margin: 0 }}>{t("Help you notice patterns, compare possible directions and plan a 30-day experiment.")}</p></div>
          <div className="card plum"><h3 className="t3">{t("What it cannot do")}</h3><p className="small" style={{ margin: 0, color: "var(--ink)" }}>{t("It cannot tell you your destiny, diagnose anything, or replace a counsellor, doctor or emergency service. Results are tentative and you can correct them.")}</p></div>
          <button className="btn block" onClick={() => setStep(1)}>{t("Get started")}</button>
        </div>
      )}
      {step === 1 && (
        <div>
          <h1 className="t1">{t("Before you begin")}</h1>
          <p className="sub">{t("Two confirmations are needed. The third is your choice.")}</p>
          <label className="check"><input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} /><span>{t("I am 18 or older.")}</span></label>
          <label className="check"><input type="checkbox" checked={limits} onChange={(e) => setLimits(e.target.checked)} /><span>{t("I understand PURPOSE is a reflection tool. It is not therapy, diagnosis or emergency help, and its results are tentative.")}</span></label>
          <label className="check"><input type="checkbox" checked={save} onChange={(e) => setSave(e.target.checked)} /><span>{t("Save my answers in this app so I can pause and return.")}</span></label>
          <label className="check"><input type="checkbox" checked={personalize} onChange={(e) => setPersonalize(e.target.checked)} /><span>{t("Optional: let the AI companion use my answers to personalise replies. I can turn this off any time in Me.")}</span></label>
          <button className="btn block" disabled={!(adult && limits && save)} onClick={() => setStep(2)}>{t("Continue")}</button>
        </div>
      )}
      {step === 2 && (
        <div>
          <h1 className="t1">{t("Choose your pathway")}</h1>
          <p className="sub">{t("The core journey has no religious content. You can add a faith pathway now or later.")}</p>
          {[["core", "Universal", "Questions and examples that do not assume any belief."], ["christian", "Christian pathway", "Adds reflection questions drawn from Christian teaching about calling. The app never claims to know what God wants."]].map(([k, ti, de]) => (
            <button key={k} className="card" onClick={() => setPathway(k)} style={{ width: "100%", textAlign: "left", font: "inherit", cursor: "pointer", borderColor: pathway === k ? "var(--lake)" : "var(--line)", borderWidth: pathway === k ? 2 : 1 }}>
              <h3 className="t3">{t(ti)}</h3><span className="small">{t(de)}</span>
            </button>
          ))}
          <label className="lbl" htmlFor="nm">{t("What should we call you? (optional)")}</label>
          <input id="nm" type="text" value={name} onChange={(e) => setName(e.target.value)} />
          <label className="lbl">{t("What do you most want help with?")}</label>
          <div>{areas.map((a) => <button key={a} className={`chip ${goals.includes(a) ? "on" : ""}`} onClick={() => setGoals(goals.includes(a) ? goals.filter((x) => x !== a) : [...goals, a])}>{t(a)}</button>)}</div>
          <div className="row" style={{ marginTop: 14 }}>
            <button className="btn ghost" onClick={() => setStep(1)}><ChevronLeft size={16} />{t("Back")}</button>
            <button className="btn block" onClick={() => onDone({ pathway, goals, name: clean(name), personalize })}>{t("Start my journey")}</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------- DISCOVER ------------------------------ */

function CategoryFlow({ cat, qs, data, setAnswer, setData, onExit, onPatterns, onNext, nextTitle }) {
  const list = qs.filter((q) => q.cat === cat.id);
  const firstOpen = list.findIndex((q) => !["answered", "skipped", "unsure"].includes(data.answers[q.id] && data.answers[q.id].status));
  const [idx, setIdx] = useState(firstOpen === -1 ? list.length : firstOpen);
  const [showTags, setShowTags] = useState(false);
  const [custom, setCustom] = useState("");
  const q = list[idx];
  const a = q ? data.answers[q.id] || { entries: {} } : null;
  const caution = CAUTIONS[cat.id];

  if (!q) {
    return (
      <div>
        <h1 className="t1">{tf("{title} complete", { title: L(cat.title) })}</h1>
        <p className="sub">{t("You can return and change any answer. Your patterns update when you do.")}</p>
        {onNext && <button className="btn block" onClick={onNext}>{tf("Next: {title}", { title: nextTitle })}<ChevronRight size={16} /></button>}
        <button className="btn ghost block" style={{ marginTop: 10 }} onClick={onPatterns}>{t("Review my patterns")}</button>
        <button className="btn quiet block" style={{ marginTop: 6 }} onClick={onExit}>{t("Back to the journey")}</button>
      </div>
    );
  }

  const hasText = a.text && clean(a.text).length > 0;
  const next = () => { setShowTags(false); setCustom(""); setIdx(idx + 1); };
  const mark = (status) => { setAnswer(q.id, { status }); next(); };
  const toggleValue = (v) => {
    const cur = data.values;
    const nextVals = cur.includes(v) ? cur.filter((x) => x !== v) : cur.length < 3 ? [...cur, v] : cur;
    setData((d) => ({ ...d, values: nextVals, answers: { ...d.answers, [q.id]: { ...(d.answers[q.id] || { entries: {} }), text: nextVals.join(", "), status: nextVals.length ? "answered" : undefined } } }));
  };
  const tagCount = Object.values(a.entries || {}).reduce((n, x) => n + x.length, 0);
  const allVals = [...VALUES.map((v) => v.en), ...data.values.filter((v) => !VALUES.some((x) => x.en === v))];

  return (
    <div>
      <div className="row between"><span className="small">{tf("{stage} · question {i} of {n}", { stage: L(cat.title), i: idx + 1, n: list.length })}</span><button className="btn quiet" onClick={onExit}>{t("Pause")}</button></div>
      <Bar value={idx / list.length} />
      {idx === 0 && caution && <div className="card plum" style={{ marginTop: 12 }}><p className="small" style={{ margin: 0, color: "var(--ink)" }}><b>{t("Keep in mind")}:</b> {L(caution)}</p></div>}
      <div style={{ marginTop: 14 }}><span className="badge b-said">{t("Clue")}: {L(q.clue)}</span></div>
      <h1 className="t1" style={{ marginTop: 8, fontSize: 23 }}>{L(q.q)}</h1>
      <p className="small" style={{ marginTop: 0 }}>{t("Why we ask:")} {L(cat.why)}</p>

      {q.kind === "text" && (
        <textarea aria-label={t("Your answer")} value={a.text || ""} placeholder={t("Write in your own words")} onChange={(e) => setAnswer(q.id, { text: e.target.value, status: e.target.value.trim() ? "answered" : undefined })} />
      )}
      {q.kind === "values" && (
        <div>
          {allVals.map((v) => <button key={v} className={`chip ${data.values.includes(v) ? "on" : ""}`} onClick={() => toggleValue(v)}>{valLabel(v)}</button>)}
          <div className="row" style={{ marginTop: 6 }}>
            <input type="text" aria-label={t("Add your own word")} placeholder={t("Add your own word")} value={custom} onChange={(e) => setCustom(e.target.value)} />
            <button className="btn ghost sm" onClick={() => { const v = cap(clean(custom)); if (v && data.values.length < 3 && !data.values.includes(v)) { toggleValue(v); setCustom(""); } }}>{t("Add")}</button>
          </div>
          <p className="small">{tf("{n} of 3 chosen", { n: data.values.length })}</p>
        </div>
      )}

      {q.kind === "text" && (
        <div className="card flat">
          <h3 className="t3" style={{ marginBottom: 2 }}>{t("Add a tag (optional)")}</h3>
          <p className="small" style={{ marginTop: 0 }}>{t("Pick the tag that fits this question best. It helps PURPOSE find what repeats across your answers.")}</p>
          <TagEditor entries={a.entries || {}} pathway={data.pathway} only={q.dim} onChange={(entries) => setAnswer(q.id, { entries })} />
        </div>
      )}

      <button className="btn block" style={{ marginTop: 14 }} disabled={q.kind === "values" ? data.values.length === 0 : !hasText} onClick={next}>{t("Save and continue")}<ChevronRight size={16} /></button>
      <div className="row between" style={{ marginTop: 6 }}>
        <button className="btn quiet" disabled={idx === 0} onClick={() => { setShowTags(false); setIdx(idx - 1); }}>{t("Back")}</button>
        <button className="btn quiet" onClick={() => mark("unsure")}>{t("Not sure")}</button>
        <button className="btn quiet" onClick={() => mark("skipped")}>{t("Skip")}</button>
      </div>
    </div>
  );
}

function PatternReview({ data, setData, ev, cooc, onExit }) {
  const [sec, setSec] = useState("repeats");
  const [open, setOpen] = useState(null);
  const answeredCats = new Set(Object.entries(data.answers).filter(([id, a]) => a.status === "answered" && QMAP[id] && QMAP[id].cat).map(([id]) => QMAP[id].cat));
  const total = DIMS.reduce((n, d) => n + Object.keys(ev[d.k]).length, 0);
  const blank = () => ({ id: uid(), vals: { role: "", domain: "", strength: "", people: "", contribution: "" }, tests: {}, coherence: null, response: null });

  const addSuggested = () => {
    const have = new Set(data.clusters.map((c) => DIMS.map((d) => nk(c.vals[d.k])).join("|")));
    const fresh = suggestClusters(ev, cooc).filter((v) => !have.has(DIMS.map((d) => nk(v[d.k])).join("|")));
    if (!fresh.length) return;
    setData((d) => ({ ...d, clusters: [...d.clusters, ...fresh.map((vals) => ({ ...blank(), vals }))].slice(0, 5) }));
  };
  const addBlank = () => setData((d) => ({ ...d, clusters: d.clusters.length >= 5 ? d.clusters : [...d.clusters, blank()] }));
  const patch = (id, fn) => setData((d) => ({ ...d, clusters: d.clusters.map((c) => (c.id === id ? fn(c) : c)) }));
  const move = (i, dir) => setData((d) => { const a = [...d.clusters]; const j = i + dir; if (j < 0 || j >= a.length) return d; [a[i], a[j]] = [a[j], a[i]]; return { ...d, clusters: a }; });
  const del = (id) => setData((d) => ({ ...d, clusters: d.clusters.filter((c) => c.id !== id) }));
  const yn = [["yes", t("Yes")], ["partly", t("Partly")], ["no", t("No")], ["unsure", t("Not sure")]];

  return (
    <div>
      <button className="btn quiet" style={{ padding: 0 }} onClick={onExit}><ChevronLeft size={16} />{t("Back to the journey")}</button>
      <h1 className="t1" style={{ marginTop: 8 }}>{t("Your patterns")}</h1>
      <p className="sub">{t("Counted from the tags on your answers. Nothing here is a score.")}</p>
      <Seg items={[["repeats", t("What repeats")], ["matrix", t("Mapping matrix")], ["clusters", t("Clusters")]]} value={sec} onChange={setSec} />

      {sec === "repeats" && (
        <div>
          {total === 0 && <div className="card flat"><p style={{ margin: 0 }}>{t("No tags yet. When you answer a question, open \"Tag what this points to\" and add what it suggests. Patterns appear here once the same tag shows up more than once.")}</p></div>}
          {DIMS.map((d) => {
            const tl = tally(ev, d.k);
            return (
              <div className="card" key={d.k}>
                <h3 className="t3">{dimLabel(d)} <span className="small" style={{ fontWeight: 400 }}>{L(d.ask)}</span></h3>
                {tl.length === 0 && <p className="small" style={{ margin: 0 }}>{t("Not enough evidence yet.")}</p>}
                {tl.map((x) => (
                  <div key={x.label} className="row between" style={{ padding: "5px 0", borderTop: "1px solid var(--mist)" }}>
                    <span>{D(d.k, x.label)}</span>
                    <span className="small">{tf(x.answers.size === 1 ? "{n} answer" : "{n} answers", { n: x.answers.size })} · {tf(x.cats.size === 1 ? "{n} kind of clue" : "{n} kinds of clue", { n: x.cats.size })}</span>
                  </div>
                ))}
              </div>
            );
          })}
          {Object.keys(CAUTIONS).filter((c) => answeredCats.has(c)).length > 0 && (
            <div className="card plum">
              <h3 className="t3">{t("Keep in mind")}</h3>
              {Object.keys(CAUTIONS).filter((c) => answeredCats.has(c)).map((c) => <p key={c} className="small" style={{ color: "var(--ink)", margin: "4px 0" }}><b>{L(CATS[c])}:</b> {L(CAUTIONS[c])}</p>)}
            </div>
          )}
        </div>
      )}

      {sec === "matrix" && (
        <div>
          <p className="small">{t("Each row is a kind of clue. Each column shows what that clue suggested for that part of your direction.")}</p>
          <div className="scrollx">
            <table className="mx">
              <thead><tr><th>{t("Clue")}</th>{DIMS.map((d) => <th key={d.k}>{dimLabel(d)}</th>)}</tr></thead>
              <tbody>
                {Object.keys(CATS).filter((c) => DIMS.some((d) => Object.values(ev[d.k]).some((s) => s.cats.has(c)))).map((c) => (
                  <tr key={c}>
                    <td><b>{L(CATS[c])}</b></td>
                    {DIMS.map((d) => <td key={d.k}>{Object.values(ev[d.k]).filter((s) => s.cats.has(c)).map((s) => D(d.k, s.label)).join(", ")}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {total === 0 && <p className="small">{t("The matrix fills in as you tag your answers.")}</p>}
        </div>
      )}

      {sec === "clusters" && (
        <div>
          <p className="small">{t("A cluster is a combination of the five parts that keeps appearing together. Keep two to five, ranked, and test each one.")}</p>
          <div className="row wrap">
            <button className="btn sm" onClick={addSuggested} disabled={total === 0}>{t("Suggest clusters")}</button>
            <button className="btn ghost sm" onClick={addBlank}><Plus size={14} />{t("Build my own")}</button>
          </div>
          {data.clusters.length === 0 && <div className="card flat"><p style={{ margin: 0 }}>{t("No clusters yet. Tag a few answers, then choose \"Suggest clusters\". You can edit every suggestion.")}</p></div>}
          {data.clusters.map((c, i) => {
            const label = evidenceLabel(c, ev);
            const st = clusterStats(c, ev);
            return (
              <div className="card" key={c.id}>
                <div className="row between">
                  <h3 className="t3" style={{ margin: 0 }}>{i + 1}. {clusterName(c)}</h3>
                  <div className="row" style={{ gap: 2 }}>
                    <button className="btn quiet" aria-label={t("Move up")} onClick={() => move(i, -1)}><ArrowUp size={16} /></button>
                    <button className="btn quiet" aria-label={t("Move down")} onClick={() => move(i, 1)}><ArrowDown size={16} /></button>
                    <button className="btn quiet" aria-label={t("Delete cluster")} onClick={() => del(c.id)}><Trash2 size={16} /></button>
                  </div>
                </div>
                <div style={{ margin: "6px 0 10px" }}><Evidence {...label} /> <span className="small">{tf(st.cats === 1 ? "{n} kind of clue" : "{n} kinds of clue", { n: st.cats })}</span></div>
                {DIMS.map((d) => (
                  <div key={d.k} className="row" style={{ marginBottom: 6 }}>
                    <span className="small" style={{ width: 92 }}>{dimLabel(d)}</span>
                    <select aria-label={dimLabel(d)} value={c.vals[d.k]} onChange={(e) => patch(c.id, (x) => ({ ...x, vals: { ...x.vals, [d.k]: e.target.value } }))}>
                      <option value="">{t("None yet")}</option>
                      {Object.values(ev[d.k]).map((s) => <option key={s.label} value={s.label}>{D(d.k, s.label)}</option>)}
                    </select>
                  </div>
                ))}
                <button className="btn ghost sm" style={{ marginTop: 6 }} onClick={() => setOpen(open === c.id ? null : c.id)}>{open === c.id ? t("Hide the five tests") : t("Test this cluster")}</button>
                {open === c.id && (
                  <div style={{ marginTop: 10 }}>
                    {TESTS.map((x) => {
                      const cur = (c.tests && c.tests[x.k]) || {};
                      return (
                        <div key={x.k} style={{ marginBottom: 12 }}>
                          <b>{L(x.label)}.</b> {L(x.q)}
                          <div style={{ marginTop: 6 }}>
                            {yn.map(([k, l]) => <button key={k} className={`chip ${cur.a === k ? "on" : ""}`} onClick={() => patch(c.id, (z) => ({ ...z, tests: { ...z.tests, [x.k]: { ...cur, a: k } } }))}>{l}</button>)}
                          </div>
                          <input type="text" aria-label={t("An example (optional)")} placeholder={t("An example (optional)")} value={cur.ex || ""} onChange={(e) => patch(c.id, (z) => ({ ...z, tests: { ...z.tests, [x.k]: { ...cur, ex: e.target.value } } }))} />
                        </div>
                      );
                    })}
                    <div>
                      <b>{t("Coherence")}.</b> {t("Do these five parts fit together naturally?")}
                      <div style={{ marginTop: 6 }}>
                        {yn.slice(0, 3).map(([k, l]) => <button key={k} className={`chip ${c.coherence === k ? "on" : ""}`} onClick={() => patch(c.id, (z) => ({ ...z, coherence: k }))}>{l}</button>)}
                      </div>
                    </div>
                    <p className="small">{t("Your answers are self-reported. The label reflects them and is not a measurement.")}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function DiscoverTab({ data, setData, setAnswer, qs, view, setView, ev, cooc, goto }) {
  const cats = visibleCats(data.pathway);
  if (view && view.type === "cat") {
    const cat = CATEGORIES.find((c) => c.id === view.id);
    const i = cats.findIndex((c) => c.id === cat.id);
    const nxt = cats[i + 1];
    return <CategoryFlow key={cat.id} cat={cat} qs={qs} data={data} setAnswer={setAnswer} setData={setData} onExit={() => setView(null)} onPatterns={() => setView({ type: "patterns" })} onNext={nxt ? () => setView({ type: "cat", id: nxt.id }) : null} nextTitle={nxt ? L(nxt.title) : ""} />;
  }
  if (view && view.type === "patterns") return <PatternReview data={data} setData={setData} ev={ev} cooc={cooc} onExit={() => setView(null)} />;
  const route = data.route || "short";
  return (
    <div>
      <h1 className="t1">{t("Discover")}</h1>
      <p className="sub">{t("Fifteen kinds of clue in three groups. Pause any time, skip anything, change any answer.")}</p>
      <div>
        <button className={`chip ${route === "short" ? "on" : ""}`} onClick={() => setData((d) => ({ ...d, route: "short" }))}>{t("Short route")}</button>
        <button className={`chip ${route === "full" ? "on" : ""}`} onClick={() => setData((d) => ({ ...d, route: "full" }))}>{t("Full route")}</button>
      </div>
      <p className="small" style={{ marginTop: 0 }}>{route === "short" ? t("Short route: about three questions per category.") : t("Full route: every clue in every category.")}</p>
      {GROUP_META.map((g) => (
        <div key={g.id}>
          <h2 className="t2">{L(g.title)}</h2>
          <p className="small" style={{ marginTop: -4 }}>{L(g.sub)}</p>
          {CATEGORIES.filter((c) => c.group === g.id).map((c) => {
            if (c.pathway && c.pathway !== data.pathway) {
              return (
                <div key={c.id} className="card flat">
                  <h3 className="t3" style={{ margin: 0 }}>{L(c.title)}</h3>
                  <p className="small" style={{ margin: "4px 0 8px" }}>{t("Part of the Christian pathway. Turn it on in Me to explore it.")}</p>
                  <button className="btn ghost sm" onClick={() => goto("me")}>{t("Open Me")}</button>
                </div>
              );
            }
            const list = qs.filter((q) => q.cat === c.id);
            const done = list.filter((q) => ["answered", "skipped", "unsure"].includes(data.answers[q.id] && data.answers[q.id].status)).length;
            const p = catProg(c, data, qs);
            return (
              <button key={c.id} className="card" onClick={() => setView({ type: "cat", id: c.id })} style={{ width: "100%", textAlign: "left", font: "inherit", cursor: "pointer" }}>
                <div className="row between"><h3 className="t3" style={{ margin: 0 }}>{L(c.title)}</h3>{p >= 1 ? <Check size={18} color="var(--ok)" /> : <ChevronRight size={18} color="var(--muted)" />}</div>
                <p className="small" style={{ margin: "4px 0 8px" }}>{L(CATS[c.id])} · {tf("{n} of {m} answered", { n: done, m: list.length })}</p>
                <Bar value={p} />
              </button>
            );
          })}
        </div>
      ))}
      <h2 className="t2">{t("Then")}</h2>
      <button className="btn ghost block" onClick={() => setView({ type: "patterns" })}>{t("Review my patterns")}</button>
      <button className="btn ghost block" style={{ marginTop: 8 }} onClick={() => goto("growth", "experiment")}>{t("Plan a 30-day experiment")}</button>
    </div>
  );
}

/* ------------------------------ MY PURPOSE ----------------------------- */

function CompassFigure({ ev, cluster, top }) {
  const cx = 180, cy = 160, R = 80;
  const pts = DIMS.map((d, i) => {
    const ang = ((-90 + 72 * i) * Math.PI) / 180;
    const entry = cluster ? cluster.vals[d.k] : top[d.k] ? top[d.k].label : "";
    const slot = entry ? ev[d.k][nk(entry)] : null;
    const n = slot ? slot.answers.size : 0;
    const r = R * (entry ? 0.4 + 0.6 * Math.min(1, n / 4) : 0.28);
    return { d, ang, label: entry ? D(d.k, entry) : "", has: !!entry, x: cx + r * Math.cos(ang), y: cy + r * Math.sin(ang), lx: cx + (R + 14) * Math.cos(ang), ly: cy + (R + 14) * Math.sin(ang) };
  });
  const ring = (f) => DIMS.map((d, i) => { const a = ((-90 + 72 * i) * Math.PI) / 180; return `${cx + R * f * Math.cos(a)},${cy + R * f * Math.sin(a)}`; }).join(" ");
  const shape = pts.map((p) => `${p.x},${p.y}`).join(" ");
  return (
    <svg viewBox="0 0 360 320" role="img" aria-label={t("Where your answers repeat across the five parts of your direction")} style={{ width: "100%", height: "auto" }}>
      {[1 / 3, 2 / 3, 1].map((f) => <polygon key={f} points={ring(f)} fill="none" stroke="#D2DDD9" strokeWidth="1" />)}
      {pts.map((p) => <line key={p.d.k} x1={cx} y1={cy} x2={cx + R * Math.cos(p.ang)} y2={cy + R * Math.sin(p.ang)} stroke="#D2DDD9" strokeWidth="1" />)}
      <polygon points={shape} fill="rgba(184,131,42,0.18)" stroke="#B8832A" strokeWidth="2" strokeLinejoin="round" />
      {pts.map((p) => {
        const c = Math.cos(p.ang);
        const anchor = Math.abs(c) < 0.3 ? "middle" : c > 0 ? "start" : "end";
        const txt = p.has ? (p.label.length > 13 ? p.label.slice(0, 12) + "…" : p.label) : t("Not yet");
        return (
          <g key={p.d.k}>
            <circle cx={p.x} cy={p.y} r={p.has ? 5 : 4} fill={p.has ? "#0F4C5C" : "#fff"} stroke="#0F4C5C" strokeWidth="1.5" />
            <text x={p.lx} y={p.ly} textAnchor={anchor}>
              <tspan x={p.lx} dy="-9" fontSize="11" fill="#5A6C70">{dimLabel(p.d)}</tspan>
              <tspan x={p.lx} dy="15" fontSize="13" fontWeight="650" fill={p.has ? "#17262B" : "#8A9A9D"}>{txt}</tspan>
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function PurposeTab({ data, setData, ev, qs, goto }) {
  const [sub, setSub] = useState("map");
  const [sel, setSel] = useState(null);
  const top = useMemo(() => Object.fromEntries(DIMS.map((d) => [d.k, tally(ev, d.k, 1)[0]])), [ev]);
  const have = Object.values(data.answers).some((a) => a.status === "answered");
  const cluster = data.clusters.find((c) => c.id === sel) || null;
  const topCluster = data.clusters[0] || null;

  if (!have) {
    return (
      <div>
        <h1 className="t1">{t("My purpose")}</h1>
        <div className="card flat"><p style={{ marginTop: 0 }}>{t("Your Purpose Map starts with your first answers. It is a living summary, never a final verdict.")}</p><button className="btn" onClick={() => goto("discover")}>{t("Answer a few questions")}</button></div>
      </div>
    );
  }
  return (
    <div>
      <h1 className="t1">{t("My purpose")}</h1>
      <Seg items={[["map", t("Map")], ["directions", t("Directions")], ["statement", t("Statement")], ["report", t("Report")]]} value={sub} onChange={setSub} />
      {sub === "map" && <MapView data={data} ev={ev} top={top} cluster={cluster} sel={sel} setSel={setSel} goto={goto} />}
      {sub === "directions" && <Directions data={data} setData={setData} ev={ev} goto={goto} />}
      {sub === "statement" && <Statement data={data} setData={setData} topCluster={topCluster} />}
      {sub === "report" && <Report data={data} setData={setData} ev={ev} qs={qs} />}
    </div>
  );
}

function MapView({ data, ev, top, cluster, sel, setSel, goto }) {
  const lab = (dim) => (top[dim] ? D(dim, top[dim].label) : "");
  const panels = [
    ["What matters to me", data.values.length ? data.values.map(valLabel).join(", ") : lab("role")],
    ["What draws my interest", lab("domain")],
    ["What I can contribute", lab("strength")],
    ["Who or what I care about", lab("people")],
    ["What gives meaning", lab("contribution")],
    ["What I can do next", data.experiment ? data.experiment.action : ""],
  ];
  return (
    <div>
      <p className="sub">{t("Where your answers repeat across the five parts of a direction. Distance from the centre shows how often an entry appears, not how good it is.")}</p>
      {data.clusters.length > 0 && (
        <div style={{ marginBottom: 4 }}>
          <button className={`chip ${!sel ? "on" : ""}`} onClick={() => setSel(null)}>{t("Most repeated")}</button>
          {data.clusters.map((c, i) => <button key={c.id} className={`chip ${sel === c.id ? "on" : ""}`} onClick={() => setSel(c.id)}>{i + 1}. {clusterName(c)}</button>)}
        </div>
      )}
      <CompassFigure ev={ev} cluster={cluster} top={top} />
      <div style={{ marginTop: 4 }}>
        {panels.map(([ti, v]) => (
          <div className="card" key={ti} style={{ margin: "8px 0", padding: "11px 14px" }}>
            <div className="small">{t(ti)}</div>
            <div style={{ fontWeight: 600 }}>{v || <span className="small" style={{ fontWeight: 400 }}>{t("Not enough evidence yet")}</span>}</div>
          </div>
        ))}
      </div>
      <button className="btn ghost block" onClick={() => goto("discover", { type: "patterns" })}>{t("Edit my tags and clusters")}</button>
    </div>
  );
}

function Directions({ data, setData, ev, goto }) {
  const setResp = (id, r) => setData((d) => ({ ...d, clusters: d.clusters.map((c) => (c.id === id ? { ...c, response: r } : c)) }));
  if (!data.clusters.length) {
    return <div className="card flat"><p style={{ marginTop: 0 }}>{t("Directions come from your clusters. Tag your answers, then build clusters in the pattern review.")}</p><button className="btn" onClick={() => goto("discover", { type: "patterns" })}>{t("Review my patterns")}</button></div>;
  }
  return (
    <div>
      <p className="sub">{t("These are possibilities to test, not conclusions. Tell us how each one feels.")}</p>
      {data.clusters.slice(0, 3).map((c, i) => {
        const label = evidenceLabel(c, ev);
        return (
          <div className="card" key={c.id}>
            <div className="row between"><h3 className="t3" style={{ margin: 0 }}>{tf("Direction {n}", { n: i + 1 })}</h3><Evidence {...label} /></div>
            <p className="quote">{hypothesisText(c, data.values, data.experiment && data.experiment.clusterId === c.id ? data.experiment : null)}</p>
            <div>
              {[["resonates", t("Feels right")], ["unsure", t("Not sure")], ["rejected", t("Not for me")]].map(([k, l]) => <button key={k} className={`chip ${c.response === k ? "on" : ""}`} onClick={() => setResp(c.id, k)}>{l}</button>)}
            </div>
            {label.id === "none" && <p className="small" style={{ margin: 0 }}>{t("Test this cluster in the pattern review to add evidence.")}</p>}
          </div>
        );
      })}
      <div className="card flat"><h3 className="t3">{t("Still exploring")}</h3><p className="small" style={{ margin: 0 }}>{t("It is fine to hold several directions at once. People often serve through several connected roles over a lifetime.")}</p></div>
      <button className="btn block" onClick={() => goto("growth", "experiment")}>{t("Plan a 30-day experiment")}</button>
    </div>
  );
}

function Statement({ data, setData, topCluster }) {
  const st = data.statement;
  const set = (patch) => setData((d) => ({ ...d, statement: { ...d.statement, ...patch } }));
  const fill = () => {
    const v = {};
    DIMS.forEach((d) => { v[d.k] = topCluster && topCluster.vals[d.k] ? lc(D(d.k, topCluster.vals[d.k])) : `[${lc(dimLabel(d))}]`; });
    const f = FORMULAS[st.formula - 1].f;
    set({ text: (LANG === "sw" ? f.sw : f.en)(v) });
  };
  const save = () => {
    if (!clean(st.text)) return;
    setData((d) => ({ ...d, statement: { ...d.statement, versions: [{ id: uid(), date: todayStr(), text: d.statement.text }, ...d.statement.versions] }, events: [{ id: uid(), date: todayStr(), type: "statement", text: "Saved a working purpose statement." }, ...d.events] }));
  };
  const yn3 = [["yes", t("Yes")], ["partly", t("Partly")], ["no", t("No")]];
  return (
    <div>
      <p className="sub">{t("A working statement is a compass, not a contract. Aim for direction, not perfect wording. You can change it any time.")}</p>
      <Seg items={FORMULAS.map((f) => [f.n, L(f.name)])} value={st.formula} onChange={(n) => set({ formula: n })} />
      <button className="btn ghost sm" onClick={fill}>{t("Draft from my top cluster")}</button>
      <label className="lbl" htmlFor="stm">{t("Your working statement")}</label>
      <textarea id="stm" value={st.text} onChange={(e) => set({ text: e.target.value })} />
      <h2 className="t2">{t("Six questions to test it")}</h2>
      {SIX.map((s) => (
        <div key={s.k} style={{ marginBottom: 10 }}>
          <b>{L(s.label)}.</b> {L(s.q)}
          <div style={{ marginTop: 5 }}>{yn3.map(([k, l]) => <button key={k} className={`chip ${st.six[s.k] === k ? "on" : ""}`} onClick={() => set({ six: { ...st.six, [s.k]: k } })}>{l}</button>)}</div>
        </div>
      ))}
      <button className="btn block" onClick={save} disabled={!clean(st.text)}>{t("Save this version")}</button>
      {st.versions.length > 0 && (
        <div>
          <h2 className="t2">{t("Saved versions")}</h2>
          {st.versions.map((v) => <div className="card" key={v.id}><div className="small">{v.date}</div><div>{v.text}</div></div>)}
        </div>
      )}
    </div>
  );
}

function Report({ data, setData, ev, qs }) {
  const answered = qs.filter((q) => data.answers[q.id] && data.answers[q.id].status === "answered").length;
  const sectionsLeft = visibleCats(data.pathway).filter((c) => catProg(c, data, qs) < 1).map((c) => L(c.title));
  const tt = (dim, n) => tally(ev, dim, n);
  const strengths = tt("strength", 3), domains = tt("domain", 3), people = tt("people", 3), contribs = tt("contribution", 3), roles = tt("role", 3);
  const excerpt = (cats) => {
    const hit = Object.entries(data.answers).find(([id, a]) => a.status === "answered" && QMAP[id] && cats.includes(QMAP[id].cat) && clean(a.text || ""));
    if (!hit) return null;
    const x = clean(hit[1].text);
    return x.length > 150 ? x.slice(0, 150) + "…" : x;
  };
  const kind = (x) => (x.answers.size >= 2 && x.cats.size >= 2 ? "pattern" : "said");
  const typeLabel = { said: "You said", pattern: "Repeated pattern", possible: "Possible interpretation", try: "Try this", none: "Not enough evidence yet" };
  const Item = ({ ty, text }) => <p style={{ margin: "6px 0" }}><span className={`badge b-${ty}`}>{t(typeLabel[ty])}</span> {text}</p>;
  const lowEv = (arr, what) => (arr.length ? null : <Item ty="none" text={tf("There is not enough information yet to see a pattern in {what}.", { what: t(what) })} />);
  const topC = data.clusters[0];
  const tryText = topC && topC.vals.strength
    ? (topC.vals.people ? tf("Pick one small action that uses {s} with {p}, do it within two weeks and ask for feedback.", { s: lc(D("strength", topC.vals.strength)), p: lc(D("people", topC.vals.people)) }) : tf("Pick one small action that uses {s}, do it within two weeks and ask for feedback.", { s: lc(D("strength", topC.vals.strength)) }))
    : t("Pick one small, low-risk action related to a direction above and set a date to review it.");
  const secs = [
    ["journey", "Journey summary", (
      <div>
        <Item ty="said" text={tf("You answered {n} of {m} questions.", { n: answered, m: qs.length })} />
        {sectionsLeft.length > 0 && <Item ty="none" text={tf("Still open: {list}.", { list: sectionsLeft.join(", ") })} />}
      </div>)],
    ["profile", "Self-described profile", (
      <div>
        {data.values.length > 0 && <Item ty="said" text={tf("You chose these values: {v}.", { v: data.values.map(valLabel).join(", ") })} />}
        {roles.map((r) => <Item key={r.label} ty={kind(r)} text={tf("{x} appears in {n} of your answers.", { x: D("role", r.label), n: r.answers.size })} />)}
        {lowEv(roles, "roles")}
      </div>)],
    ["strengths", "Strengths and developing abilities", (
      <div>
        {strengths.map((s) => <Item key={s.label} ty={kind(s)} text={tf("{x} appears in {n} of your answers.", { x: D("strength", s.label), n: s.answers.size })} />)}
        {excerpt(["ability", "achievement"]) && <p className="quote">{excerpt(["ability", "achievement"])}</p>}
        {lowEv(strengths, "strengths")}
        <p className="small">{t("Strengths shown here come from your examples. A skill you want to develop is listed separately once you tag it.")}</p>
      </div>)],
    ["interests", "Interests and motivations", (
      <div>
        {domains.map((s) => <Item key={s.label} ty={kind(s)} text={tf("{x} keeps drawing your attention ({n} answers).", { x: D("domain", s.label), n: s.answers.size })} />)}
        {excerpt(["emotional"]) && <p className="quote">{excerpt(["emotional"])}</p>}
        {lowEv(domains, "interests")}
      </div>)],
    ["meaning", "Values and sources of meaning", (
      <div>
        {data.values.length > 0 ? <Item ty="said" text={tf("Your chosen values are {v}.", { v: data.values.map(valLabel).join(", ") })} /> : <Item ty="none" text={t("You have not chosen values yet.")} />}
        {excerpt(["value", "experience"]) && <p className="quote">{excerpt(["value", "experience"])}</p>}
      </div>)],
    ["directions", "Purpose hypotheses", (
      <div>
        {data.clusters.slice(0, 3).map((c) => <div key={c.id}><Item ty="possible" text={hypothesisText(c, data.values, null)} /><div style={{ margin: "0 0 8px" }}><Evidence {...evidenceLabel(c, ev)} /></div></div>)}
        {!data.clusters.length && <Item ty="none" text={t("No clusters yet, so there are no hypotheses to show.")} />}
        <p className="small">{t("These are possibilities. Other explanations may fit your answers equally well.")}</p>
      </div>)],
    ["contribution", "Contribution possibilities", (
      <div>
        {people.map((s) => <Item key={s.label} ty={kind(s)} text={tf("You keep coming back to {x}.", { x: lc(D("people", s.label)) })} />)}
        {contribs.map((s) => <Item key={s.label} ty={kind(s)} text={tf("The difference you describe: {x}.", { x: lc(D("contribution", s.label)) })} />)}
        {lowEv(people.concat(contribs), "who you want to serve")}
      </div>)],
    ["experiments", "Practical experiments", (
      <div>
        {data.experiment ? <Item ty="said" text={tf("Your current experiment: {a} (review on {d}).", { a: data.experiment.action, d: data.experiment.reviewDate })} /> : null}
        <Item ty="try" text={tryText} />
      </div>)],
  ];
  return (
    <div>
      <p className="sub">{t("Every line is labelled by what it is. You can add a correction to any section.")}</p>
      {secs.map(([k, title, body]) => (
        <div className="card" key={k}>
          <h3 className="t3">{t(title)}</h3>
          {body}
          <label className="lbl small" htmlFor={`cor-${k}`} style={{ fontWeight: 500 }}>{t("Correct this or add context")}</label>
          <input id={`cor-${k}`} type="text" value={data.corrections[k] || ""} placeholder={t("Anything we got wrong or missed?")} onChange={(e) => setData((d) => ({ ...d, corrections: { ...d.corrections, [k]: e.target.value } }))} />
        </div>
      ))}
    </div>
  );
}

/* -------------------------------- GROWTH ------------------------------- */

function GrowthTab({ data, setData, sub, setSub }) {
  return (
    <div>
      <h1 className="t1">{t("Growth")}</h1>
      <Seg items={[["experiment", t("Experiment")], ["daily", t("Daily")], ["review", t("Review")], ["people", t("Trusted people")], ["timeline", t("Timeline")]]} value={sub} onChange={setSub} />
      {sub === "experiment" && <Experiment data={data} setData={setData} />}
      {sub === "daily" && <Daily data={data} setData={setData} />}
      {sub === "review" && <ReviewTab data={data} setData={setData} />}
      {sub === "people" && <Trusted data={data} setData={setData} />}
      {sub === "timeline" && <Timeline data={data} />}
    </div>
  );
}

function Experiment({ data, setData }) {
  const ex = data.experiment;
  const [f, setF] = useState({ clusterId: "", action: "", doBy: addDays(todayStr(), 14), support: "" });
  const [note, setNote] = useState("");
  const [fin, setFin] = useState({ learned: "", next: "" });
  const ev1 = (type, text) => ({ id: uid(), date: todayStr(), type, text });
  const nexts = [["Continue", t("Continue ")], ["Modify", t("Modify")], ["Pause", t("Pause ")], ["Try another direction", t("Try another direction")]];

  if (!ex) {
    return (
      <div>
        <p className="sub">{t("Small experiments give you evidence. Choose one direction to test, safely and cheaply.")}</p>
        {data.pastExperiments.length > 0 && <div className="card flat small">{tf("You have completed {n} experiment(s).", { n: data.pastExperiments.length })}</div>}
        <label className="lbl" htmlFor="ex-c">{t("Which direction do you want to test?")}</label>
        <select id="ex-c" value={f.clusterId} onChange={(e) => setF({ ...f, clusterId: e.target.value })}>
          <option value="">{t("Still exploring (a general experiment)")}</option>
          {data.clusters.map((c, i) => <option key={c.id} value={c.id}>{i + 1}. {clusterName(c)}</option>)}
        </select>
        <label className="lbl" htmlFor="ex-a">{t("What small action will you try?")}</label>
        <input id="ex-a" type="text" placeholder={t("e.g. offer one short skills session to a friend")} value={f.action} onChange={(e) => setF({ ...f, action: e.target.value })} />
        <label className="lbl" htmlFor="ex-d">{t("Do it by")}</label>
        <input id="ex-d" type="date" value={f.doBy} onChange={(e) => setF({ ...f, doBy: e.target.value })} />
        <label className="lbl" htmlFor="ex-s">{t("What support or resources do you need?")}</label>
        <input id="ex-s" type="text" value={f.support} onChange={(e) => setF({ ...f, support: e.target.value })} />
        <button className="btn block" style={{ marginTop: 14 }} disabled={!clean(f.action)} onClick={() => setData((d) => ({ ...d, experiment: { id: uid(), clusterId: f.clusterId, action: clean(f.action), doBy: f.doBy, support: f.support, startDate: todayStr(), reviewDate: addDays(todayStr(), 30), status: "active", notes: [], learned: "", next: "" }, events: [ev1("experiment", tf("Started an experiment: {a}", { a: clean(f.action) })), ...d.events] }))}>{t("Start my 30-day cycle")}</button>
      </div>
    );
  }

  const day = Math.min(30, Math.max(1, daysBetween(ex.startDate, todayStr()) + 1));
  const phase = day <= 7 ? t("Review your Purpose Map and pick one direction.") : day <= 14 ? t("Prepare: set the date and line up support.") : day <= 21 ? t("Carry out the experiment and record what happens.") : t("Reflect, update your map and choose a next step.");
  return (
    <div>
      <div className="card gold">
        <div className="small">{tf("Day {n} of 30", { n: day })}</div>
        <Bar value={day / 30} />
        <p style={{ margin: "8px 0 0" }}>{phase}</p>
      </div>
      <div className="card">
        <h3 className="t3">{ex.action}</h3>
        <p className="small" style={{ margin: 0 }}>{tf("Do it by {d} · review on {r}", { d: ex.doBy, r: ex.reviewDate })}{ex.support ? ` · ${tf("support: {s}", { s: ex.support })}` : ""}</p>
      </div>
      {ex.status === "active" && (
        <div>
          <label className="lbl" htmlFor="ex-n">{t("What happened? How did you feel before, during and after?")}</label>
          <textarea id="ex-n" value={note} onChange={(e) => setNote(e.target.value)} />
          <button className="btn ghost block" style={{ marginTop: 8 }} disabled={!clean(note)} onClick={() => { setData((d) => ({ ...d, experiment: { ...d.experiment, notes: [{ id: uid(), date: todayStr(), text: clean(note) }, ...d.experiment.notes] } })); setNote(""); }}>{t("Add observation")}</button>
          {ex.notes.map((n) => <div className="card flat" key={n.id}><div className="small">{n.date}</div>{n.text}</div>)}
          <h2 className="t2">{t("Finish and review")}</h2>
          <label className="lbl" htmlFor="ex-l">{t("What did this teach you? What is still uncertain?")}</label>
          <textarea id="ex-l" value={fin.learned} onChange={(e) => setFin({ ...fin, learned: e.target.value })} />
          <label className="lbl">{t("Next step")}</label>
          <div>{nexts.map(([k, l]) => <button key={k} className={`chip ${fin.next === k ? "on" : ""}`} onClick={() => setFin({ ...fin, next: k })}>{l}</button>)}</div>
          <button className="btn block" style={{ marginTop: 10 }} disabled={!clean(fin.learned) || !fin.next} onClick={() => setData((d) => ({ ...d, experiment: { ...d.experiment, status: "reviewed", learned: clean(fin.learned), next: fin.next }, events: [ev1("review", tf("Reviewed an experiment ({n}).", { n: fin.next.toLowerCase() })), ...d.events] }))}>{t("Save my review")}</button>
        </div>
      )}
      {ex.status === "reviewed" && (
        <div>
          <div className="card"><h3 className="t3">{t("What you learned")}</h3><p style={{ margin: 0 }}>{ex.learned}</p><p className="small">{tf("Next step: {n}. Changing direction is a valid result.", { n: (nexts.find(([k]) => k === ex.next) || [0, ex.next])[1] })}</p></div>
          <button className="btn block" onClick={() => setData((d) => ({ ...d, pastExperiments: [d.experiment, ...d.pastExperiments], experiment: null }))}>{t("Start the next 30-day cycle")}</button>
        </div>
      )}
    </div>
  );
}

function Daily({ data, setData }) {
  const day = Math.floor(Date.now() / 86400000);
  const raw = DAILY[day % DAILY.length];
  const qo = raw || (data.pathway === "christian" ? WHERE_CHR : WHERE_CORE);
  const q = L(qo);
  const today = data.reflections.find((r) => r.date === todayStr());
  const [txt, setTxt] = useState(today ? today.text : "");
  const save = () => setData((d) => ({ ...d, reflections: [{ id: uid(), date: todayStr(), q, text: clean(txt) }, ...d.reflections.filter((r) => r.date !== todayStr())] }));
  return (
    <div>
      <div className="card gold"><p className="serif" style={{ fontSize: 19, margin: 0 }}>{q}</p></div>
      <textarea aria-label={t("Today's reflection")} value={txt} onChange={(e) => setTxt(e.target.value)} placeholder={t("A sentence is enough.")} />
      <button className="btn block" style={{ marginTop: 8 }} disabled={!clean(txt)} onClick={save}>{today ? t("Update today's reflection") : t("Save today's reflection")}</button>
      {data.reflections.filter((r) => r.date !== todayStr()).slice(0, 3).map((r) => <div className="card flat" key={r.id}><div className="small">{r.date} · {r.q}</div>{r.text}</div>)}
    </div>
  );
}

function ReviewTab({ data, setData }) {
  const [w, setW] = useState({ tried: "", learned: "", change: "" });
  const save = () => setData((d) => ({ ...d, weekly: [{ id: uid(), date: todayStr(), ...w }, ...d.weekly], events: [{ id: uid(), date: todayStr(), type: "review", text: "Completed a review." }, ...d.events] }));
  const setSeason = (s) => setData((d) => ({ ...d, season: s.k, events: [{ id: uid(), date: todayStr(), type: "season", text: tf("Season: {s}.", { s: L(s) }) }, ...d.events] }));
  return (
    <div>
      <h2 className="t2" style={{ marginTop: 4 }}>{t("Weekly review")}</h2>
      {[["tried", "What did I try?"], ["learned", "What did I learn?"], ["change", "What do I want to change?"]].map(([k, l]) => (
        <div key={k}><label className="lbl" htmlFor={`w-${k}`}>{t(l)}</label><input id={`w-${k}`} type="text" value={w[k]} onChange={(e) => setW({ ...w, [k]: e.target.value })} /></div>
      ))}
      <button className="btn block" style={{ marginTop: 12 }} disabled={!(clean(w.tried) || clean(w.learned) || clean(w.change))} onClick={() => { save(); setW({ tried: "", learned: "", change: "" }); }}>{t("Save review")}</button>
      {data.weekly.slice(0, 2).map((r) => <div className="card flat" key={r.id}><div className="small">{r.date}</div><div>{t("Tried:")} {r.tried || "—"}</div><div>{t("Learned:")} {r.learned || "—"}</div><div>{t("Change:")} {r.change || "—"}</div></div>)}
      <h2 className="t2">{t("Season of life")}</h2>
      <p className="small">{t("Your Role and the difference you want to make tend to stay steady. Where you serve, what you do and who you serve often change by season.")}</p>
      {SEASONS.map((s) => (
        <button key={s.k} className="card" onClick={() => setSeason(s)} style={{ width: "100%", textAlign: "left", font: "inherit", cursor: "pointer", margin: "6px 0", borderColor: data.season === s.k ? "var(--lake)" : "var(--line)", borderWidth: data.season === s.k ? 2 : 1 }}>
          <b>{L(s)}</b> <span className="small">{L(s.d)}</span>
        </button>
      ))}
    </div>
  );
}

function Trusted({ data, setData }) {
  const [n, setN] = useState({ who: "", qi: 0, said: "" });
  const [copied, setCopied] = useState("");
  const all = TRUSTED_Q.map((q, i) => `${i + 1}. ${L(q)}`).join("\n");
  const copy = async () => { try { await navigator.clipboard.writeText(t("Could you help me reflect? Please answer honestly:") + "\n" + all); setCopied(t("Copied.")); } catch (e) { setCopied(t("Copying is blocked here. Select the text and copy it.")); } };
  return (
    <div>
      <p className="sub">{t("Other people often see what we miss. Ask a few people you trust, outside the app, then record what they said.")}</p>
      <div className="card flat" style={{ whiteSpace: "pre-wrap" }}>{all}</div>
      <button className="btn ghost sm" onClick={copy}><Copy size={14} />{t("Copy these questions")}</button> <span className="small">{copied}</span>
      <h2 className="t2">{t("Record what you heard")}</h2>
      <label className="lbl" htmlFor="tw">{t("Who said it? (a label, no contact details)")}</label>
      <input id="tw" type="text" placeholder={t("e.g. a mentor")} value={n.who} onChange={(e) => setN({ ...n, who: e.target.value })} />
      <label className="lbl" htmlFor="tq">{t("Question")}</label>
      <select id="tq" value={n.qi} onChange={(e) => setN({ ...n, qi: Number(e.target.value) })}>{TRUSTED_Q.map((q, i) => <option key={i} value={i}>{L(q)}</option>)}</select>
      <label className="lbl" htmlFor="ts">{t("What they said")}</label>
      <textarea id="ts" value={n.said} onChange={(e) => setN({ ...n, said: e.target.value })} />
      <button className="btn block" style={{ marginTop: 8 }} disabled={!clean(n.said)} onClick={() => { setData((d) => ({ ...d, trusted: [{ id: uid(), date: todayStr(), who: n.who, qi: n.qi, said: n.said }, ...d.trusted] })); setN({ who: "", qi: 0, said: "" }); }}>{t("Save note")}</button>
      {data.trusted.map((x) => <div className="card flat" key={x.id}><div className="small">{x.date} · {x.who || t("Someone I trust")} · {L(TRUSTED_Q[x.qi || 0])}</div>{x.said}</div>)}
    </div>
  );
}

function Timeline({ data }) {
  const items = [...data.events, ...data.reflections.map((r) => ({ id: r.id, date: r.date, type: "reflection", text: r.text }))].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <div>
      <p className="sub">{t("Your Purpose Evolution Map: goals, reflections and changes over time.")}</p>
      {items.length === 0 && <div className="card flat">{t("Nothing here yet. Start an experiment or save a reflection and it will appear.")}</div>}
      {items.map((e) => <div key={e.id} className="card" style={{ margin: "8px 0", padding: "10px 14px" }}><div className="small">{e.date} · {t(e.type)}</div>{t(e.text)}</div>)}
    </div>
  );
}

/* ------------------------------- COMPANION ----------------------------- */

function CompanionTab({ data, setData, ev, qs }) {
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const end = useRef(null);
  useEffect(() => { if (end.current && end.current.scrollIntoView) end.current.scrollIntoView({ block: "end" }); }, [data.chat.length, busy]);

  const buildSystem = () => {
    let s = "You are the PURPOSE companion, a guided reflection and planning assistant in a purpose-discovery app for adults in Tanzania and elsewhere. " +
      `Reply in the language the user writes in (English or Kiswahili); if they mix the two, mirror their mix. The app language is currently ${data.lang === "sw" ? "Kiswahili" : "English"}. ` +
      "Ask one useful question at a time and keep replies under 120 words. Reflect the user's own words and ask whether the summary feels accurate. " +
      "Offer more than one possible interpretation, call interpretations provisional, and never declare a fixed calling or destiny. " +
      "Suggest small, safe, realistic experiments. Do not diagnose, and do not act as a therapist, doctor, financial adviser or spiritual authority. " +
      "Never speak for God or claim to know divine will. Never infer the user's religion. Do not pressure the user toward career, relationship, money or purchase decisions, and make no income promises. " +
      "Cautions to raise when relevant: feelings can mislead, praise can be polite, a need can exceed capacity, a hoped-for legacy may not match a real calling. " +
      "If the user shows distress or risk of harm, stop purpose analysis, respond warmly, encourage contacting local emergency services and a trusted person now, and give no phone numbers. " +
      `The user's chosen pathway is: ${data.pathway === "christian" ? "Christian (faith reflection is welcome, but do not state what God wants)" : "universal (no religious content unless the user raises it)"}.`;
    if (data.personalize) {
      const parts = DIMS.map((d) => `${d.en}: ${tally(ev, d.k, 3).map((x) => VMAP[d.k][x.label] ? VMAP[d.k][x.label].en : D(d.k, x.label)).join(", ") || "none yet"}`).join("; ");
      s += ` The user allowed personalisation. Their values: ${data.values.join(", ") || "not chosen"}. Repeated entries: ${parts}. Clusters: ${data.clusters.map((c) => clusterName(c)).join("; ") || "none"}. Current experiment: ${data.experiment ? data.experiment.action : "none"}. Use this only when it helps.`;
    }
    return s;
  };

  const push = (m) => setData((d) => ({ ...d, chat: [...d.chat, { id: uid(), ...m }].slice(-40) }));

  const send = async (txt) => {
    const msg = clean(txt);
    if (!msg || busy) return;
    setText("");
    const history = [...data.chat, { role: "user", content: msg }];
    push({ role: "user", content: msg });
    if (CRISIS.test(msg)) { push({ role: "assistant", content: L(SAFETY_MSG), kind: "safety" }); return; }
    setBusy(true);
    try {
      let msgs = history.filter((m) => !m.kind).slice(-20).map((m) => ({ role: m.role, content: m.content }));
      while (msgs.length && msgs[0].role !== "user") msgs = msgs.slice(1);
      if (!COMPANION_URL) throw new Error("companion not configured");
      const res = await fetch(COMPANION_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ system: buildSystem(), messages: msgs, lang: data.lang }),
      });
      if (!res.ok) throw new Error("companion error " + res.status);
      const j = await res.json();
      const out = String(j.text || (j.content || []).map((b) => (b.type === "text" ? b.text : "")).join("")).trim();
      if (!out) throw new Error("empty");
      push({ role: "assistant", content: out });
    } catch (e) {
      const nextQ = qs.find((q) => !["answered", "skipped", "unsure"].includes(data.answers[q.id] && data.answers[q.id].status));
      push({ role: "assistant", kind: "fallback", content: `${t("The companion is not available right now, so here is a prompt you can work on yourself:")}\n\n${nextQ ? L(nextQ.q) : t("What is one small thing you could try this week, and what would you want to learn from it?")}` });
    }
    setBusy(false);
  };

  const report = (m) => setData((d) => ({ ...d, reports: [{ id: uid(), date: todayStr(), text: m.content.slice(0, 200) }, ...d.reports], chat: d.chat.map((x) => (x.id === m.id ? { ...x, reported: true } : x)) }));

  return (
    <div>
      <h1 className="t1">{t("Companion")}</h1>
      <div className="card plum" style={{ margin: "6px 0 10px" }}>
        <p className="small" style={{ margin: 0, color: "var(--ink)" }}><ShieldCheck size={14} style={{ verticalAlign: "-2px" }} /> {t("AI-generated and may be wrong. It is not therapy or emergency help. This prototype has not passed the AI safety review.")} {data.personalize ? t("Personalisation is on.") : t("Personalisation is off, so it cannot see your answers.")}</p>
      </div>
      {!COMPANION_URL && <p className="small">{t("The AI companion is not connected in this build, so you will get reflection prompts instead.")}</p>}
      {data.chat.length === 0 && (
        <div>
          <p className="sub">{t("Ask one thing at a time. Try one of these:")}</p>
          {["Help me make sense of my patterns", "Help me plan a small experiment", "I tried my experiment. Help me review it"].map((s) => <button key={s} className="chip" onClick={() => send(t(s))}>{t(s)}</button>)}
        </div>
      )}
      {data.chat.map((m) => (
        <div key={m.id}>
          <div className={`msg ${m.role === "user" ? "u" : m.kind === "safety" ? "s" : "a"}`}>{m.content}</div>
          {m.role === "assistant" && !m.kind && (
            <div className="small" style={{ marginTop: -4 }}>
              {t("AI-generated")} {m.reported ? `· ${t("Reported, thank you")}` : <button className="btn quiet" style={{ padding: "2px 6px", fontSize: 12 }} onClick={() => report(m)}><Flag size={12} />{t("Report this response")}</button>}
            </div>
          )}
        </div>
      ))}
      {busy && <div className="msg a">{t("Thinking…")}</div>}
      <div ref={end} />
      <div className="row" style={{ marginTop: 10, alignItems: "flex-end" }}>
        <textarea aria-label={t("Message")} style={{ minHeight: 56 }} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(text); } }} placeholder={t("Write a message")} />
        <button className="btn" aria-label={t("Send")} disabled={busy || !clean(text)} onClick={() => send(text)}><Send size={16} /></button>
      </div>
      {data.chat.length > 0 && <button className="btn quiet" onClick={() => setData((d) => ({ ...d, chat: [] }))}>{t("Clear conversation")}</button>}
    </div>
  );
}

/* ---------------------------------- ME --------------------------------- */

function MeTab({ data, setData, onDelete }) {
  const [confirm, setConfirm] = useState(false);
  const [msg, setMsg] = useState("");
  const exportData = () => {
    try {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "purpose-my-data.json";
      document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(url);
      setMsg(t("Your data file is downloading."));
    } catch (e) { setMsg(t("Download is blocked in this view.")); }
  };
  return (
    <div>
      <h1 className="t1">{t("Me")}</h1>
      <label className="lbl" htmlFor="me-n">{t("Name")}</label>
      <input id="me-n" type="text" value={data.name} onChange={(e) => setData((d) => ({ ...d, name: e.target.value }))} />
      <h2 className="t2">{t("Language")}</h2>
      <LangSwitch lang={data.lang} setLang={(l) => setData((d) => ({ ...d, lang: l }))} />
      <h2 className="t2">{t("Pathway")}</h2>
      <p className="small">{t("You can change this any time. Questions from a pathway you leave stay saved but hidden.")}</p>
      {[["core", "Universal"], ["christian", "Christian pathway"]].map(([k, l]) => <button key={k} className={`chip ${data.pathway === k ? "on" : ""}`} onClick={() => setData((d) => ({ ...d, pathway: k }))}>{t(l)}</button>)}
      <h2 className="t2">{t("Companion and privacy")}</h2>
      <label className="check"><input type="checkbox" checked={data.personalize} onChange={(e) => setData((d) => ({ ...d, personalize: e.target.checked }))} /><span>{t("Let the companion use my answers to personalise replies.")}</span></label>
      <p className="small">{t("We never infer your beliefs, health or other sensitive details from your answers, and we do not use your answers for advertising.")}</p>
      <button className="btn ghost block" onClick={exportData}><Download size={16} />{t("Download my data")}</button>
      {msg && <p className="small">{msg}</p>}
      {!confirm ? (
        <button className="btn danger block" style={{ marginTop: 10 }} onClick={() => setConfirm(true)}><Trash2 size={16} />{t("Delete all my data")}</button>
      ) : (
        <div className="card plum">
          <p style={{ marginTop: 0 }}>{t("This removes every answer, cluster, reflection and message. It cannot be undone.")}</p>
          <div className="row"><button className="btn danger" onClick={onDelete}>{t("Delete everything")}</button><button className="btn ghost" onClick={() => setConfirm(false)}>{t("Keep my data")}</button></div>
        </div>
      )}
      <h2 className="t2">{t("About this prototype")}</h2>
      <p className="small">{t("Built from the PURPOSE Harmonized Master Specification v1.1. Questions are drafts and have not been reviewed by psychologists or faith reviewers. Evidence labels use proposed thresholds. PURPOSE is a reflection tool, not therapy, diagnosis or emergency help.")}</p>
    </div>
  );
}

/* --------------------------------- HOME -------------------------------- */

function HomeTab({ data, qs, ev, goto }) {
  const cats = visibleCats(data.pathway);
  const progs = cats.map((c) => catProg(c, data, qs));
  const overall = progs.reduce((x, y) => x + y, 0) / progs.length;
  const nextIdx = progs.findIndex((p) => p < 1);
  const next = nextIdx === -1 ? null : cats[nextIdx];
  const answered = qs.filter((q) => data.answers[q.id] && data.answers[q.id].status === "answered").length;
  const repeats = DIMS.reduce((n, d) => n + Object.values(ev[d.k]).filter((s) => s.answers.size >= 2).length, 0);
  return (
    <div>
      <div className="hero">
        <h1>{data.name ? tf("Welcome back, {name}", { name: data.name }) : t("Welcome back")}</h1>
        <p>{t("One question at a time. You can change any answer.")}</p>
      </div>
      <div className="card">
        <div className="row between"><h3 className="t3" style={{ margin: 0 }}>{t("Your journey")}</h3><span className="small">{Math.round(overall * 100)}%</span></div>
        <div style={{ margin: "8px 0 12px" }}><Bar value={overall} /></div>
        {next ? <button className="btn block" onClick={() => goto("discover", { type: "cat", id: next.id })}>{tf("Continue: {title}", { title: L(next.title) })}<ChevronRight size={16} /></button> : <p style={{ margin: 0 }}>{t("You have been through every category. Review your patterns and start a 30-day experiment when you are ready.")}</p>}
      </div>
      <div className="card gold">
        <h3 className="t3">{t("Today's reflection")}</h3>
        <p className="small" style={{ color: "var(--ink)", margin: "0 0 10px" }}>{t("A sentence is enough. It keeps your direction in view day to day.")}</p>
        <button className="btn ghost sm" onClick={() => goto("growth", "daily")}>{t("Open today's prompt")}</button>
      </div>
      <div className="card">
        <h3 className="t3">{t("What your answers show so far")}</h3>
        <p className="small" style={{ margin: 0 }}>{tf("{a} answered · {r} repeating · {c} clusters", { a: answered, r: repeats, c: data.clusters.length })}</p>
        <button className="btn ghost sm" style={{ marginTop: 10 }} onClick={() => goto("purpose")}>{t("See my purpose map")}</button>
      </div>
      <div className="card flat"><p className="small" style={{ margin: 0 }}>{t("PURPOSE gives possibilities to test, not verdicts. If you are in distress, please contact local emergency services or someone you trust.")}</p></div>
    </div>
  );
}

/* ---------------------------------- APP -------------------------------- */

export default function App() {
  const [data, setData] = useState(() => ({ ...INITIAL, lang: typeof navigator !== "undefined" && /^sw/i.test(navigator.language || "") ? "sw" : "en" }));
  const [loaded, setLoaded] = useState(false);
  const [tab, setTab] = useState("home");
  const [view, setView] = useState(null);
  const [gsub, setGsub] = useState("experiment");
  const topRef = useRef(null);

  setLang(data.lang === "sw" ? "sw" : "en");

  useEffect(() => {
    (async () => {
      try {
        const r = await store.get(STORE_KEY);
        if (r && r.value) setData(migrate(JSON.parse(r.value)));
      } catch (e) { /* no saved data yet */ }
      setLoaded(true);
    })();
  }, []);

  useEffect(() => {
    if (!loaded) return undefined;
    const tm = setTimeout(async () => {
      try { await store.set(STORE_KEY, JSON.stringify(data)); } catch (e) { /* storage unavailable */ }
    }, 400);
    return () => clearTimeout(tm);
  }, [data, loaded]);

  useEffect(() => { if (topRef.current && topRef.current.scrollIntoView) topRef.current.scrollIntoView({ block: "start" }); }, [tab, view, gsub]);

  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return undefined;
    const sub = CapApp.addListener("backButton", () => {
      if (view) setView(null);
      else if (tab !== "home") setTab("home");
      else CapApp.exitApp();
    });
    return () => { sub.then((h) => h.remove()); };
  }, [view, tab]);

  const qs = useMemo(() => QUESTIONS.filter((q) => (!q.pathway || q.pathway === data.pathway) && ((data.route || "short") === "full" || q.short)), [data.pathway, data.route]);
  const { ev, cooc } = useMemo(() => computeEvidence(data.answers), [data.answers]);

  const setAnswer = (id, patch) => setData((d) => ({ ...d, answers: { ...d.answers, [id]: { entries: {}, ...(d.answers[id] || {}), ...patch } } }));
  const goto = (tb, v) => {
    setTab(tb);
    if (tb === "discover") setView(v || null);
    if (tb === "growth" && v) setGsub(v);
  };
  const del = async () => {
    try { await store.delete(STORE_KEY); } catch (e) { /* ignore */ }
    setData((d) => ({ ...INITIAL, lang: d.lang })); setTab("home"); setView(null);
  };

  if (!loaded) return <div className="pp"><div className="app"><div className="scroll"><p className="sub">{t("Loading…")}</p></div></div></div>;

  if (!data.onboarded) {
    return (
      <div className="pp">
        <div className="app">
          <Onboarding lang={data.lang} setLang={(l) => setData((d) => ({ ...d, lang: l }))} onDone={(o) => setData((d) => ({ ...d, ...o, onboarded: true }))} />
        </div>
      </div>
    );
  }

  const tabs = [["home", "Home", Home], ["discover", "Discover", Compass], ["purpose", "My purpose", Sprout], ["growth", "Growth", Check], ["companion", "Companion", MessageCircle], ["me", "Me", User]];

  return (
    <div className="pp">
      
      <div className="app">
        <div className="scroll">
          <div ref={topRef} />
          {tab === "home" && <HomeTab data={data} qs={qs} ev={ev} goto={goto} />}
          {tab === "discover" && <DiscoverTab data={data} setData={setData} setAnswer={setAnswer} qs={qs} view={view} setView={setView} ev={ev} cooc={cooc} goto={goto} />}
          {tab === "purpose" && <PurposeTab data={data} setData={setData} ev={ev} qs={qs} goto={goto} />}
          {tab === "growth" && <GrowthTab data={data} setData={setData} sub={gsub} setSub={setGsub} />}
          {tab === "companion" && <CompanionTab data={data} setData={setData} ev={ev} qs={qs} />}
          {tab === "me" && <MeTab data={data} setData={setData} onDelete={del} />}
        </div>
        <nav className="tabbar" aria-label="Main">
          {tabs.map(([k, label, Icon]) => (
            <button key={k} className={`tab ${tab === k ? "on" : ""}`} aria-current={tab === k ? "page" : undefined} onClick={() => goto(k, k === "discover" ? null : undefined)}>
              <Icon size={20} />{t(label)}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
