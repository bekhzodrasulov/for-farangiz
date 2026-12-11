'use client';
import { useEffect, useState } from 'react';
import { CFG } from '../lib/config';
import { T } from '../lib/i18n';
import { music } from '../lib/music';
import { PicA, PicB, PicC } from './Pics';
import Snow from './Snow';
import Santa from './Santa';

// шаги: 0 вопрос, 1 «ты правда сказала да?», 2 дата, 3 еда, 4 занятие, 5 место, 6 итог
const KEYS = { 3: ['f', 'fl', 'ft', 'fp'], 4: ['a', 'al', 'at', 'ap'], 5: ['p', 'pl', 'pt', 'pp'] };
const LIST = { f: 'fl', a: 'al', p: 'pl' };
const rnd = (a, b) => a + Math.random() * (b - a);
const burst = (n) => window.dispatchEvent(new CustomEvent('burst', { detail: n }));

// волнистый край карточки (clip-path в долях размера элемента)
const WV = (() => {
  let d = '';
  for (let i = 0; i < 220; i++) {
    const a = (i / 220) * 6.2832, c = Math.cos(a), s = Math.sin(a), r = (1 + 0.03 * Math.sin(15 * a)) * 0.97;
    d += (i ? 'L' : 'M') + (0.5 + 0.5 * Math.sign(c) * Math.pow(Math.abs(c), 0.34) * r).toFixed(3) + ' ' + (0.5 + 0.5 * Math.sign(s) * Math.pow(Math.abs(s), 0.34) * r).toFixed(3);
  }
  return d + 'Z';
})();

export default function Invitation() {
  const [lang, setLang] = useState('ru');
  const [prof, setProf] = useState('girl');
  const [today, setToday] = useState('');
  const [step, setStep] = useState(0);
  const [A, setA] = useState({ date: '', time: '19:00', note: '' });
  const [S, setS] = useState({ f: { s: [], o: '' }, a: { s: [], o: '' }, p: { s: [], o: '' } });
  const [dodges, setDodges] = useState(0);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [playing, setPlaying] = useState(false);
  const [mu, setMu] = useState(false);

  useEffect(() => {
    const hs = location.hash.slice(1).toLowerCase().split('-');
    setProf(hs.includes('wife') ? 'wife' : 'girl');
    const l = ['ru', 'uz', 'en'].find((x) => hs.includes(x)) || CFG.lang || (navigator.language || 'ru').slice(0, 2);
    if (T[l]) setLang(l);
    setToday(new Date().toISOString().slice(0, 10));
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  const t = T[lang];
  const TO = t.pr[prof][0] + (CFG.names[prof] ? ', ' + CFG.names[prof] : '');
  const FR = t.pr[prof][1];

  const fdate = () => {
    const d = new Date(A.date + 'T00:00');
    return `${t.wd[d.getDay()]}, ${d.getDate()} ${t.mo[d.getMonth()]}, ${A.time}` + (A.note.trim() ? ` (${A.note.trim()})` : '');
  };
  const lst = (k) => S[k].s.map((i) => t[LIST[k]][i][1]).concat(S[k].o.trim() || []).join(', ');
  const msg = () => `${t.m}\n${t.l[0]}: ${fdate()}\n${t.l[1]}: ${lst('f')}\n${t.l[2]}: ${lst('a')}\n${t.l[3]}: ${lst('p')}`;
  const tgl = () => {
    const e = encodeURIComponent(msg());
    return CFG.tg ? `https://t.me/${CFG.tg.replace('@', '')}?text=${e}` : `https://t.me/share/url?url=%20&text=${e}`;
  };

  const yes = () => { setPlaying(music(true)); setMu(true); burst(90); setStep(1); };
  const next = () => { const n = step + 1; if (n === 2) burst(60); if (n === 6) burst(170); setStep(n); };
  const back = () => setStep(step - 1);
  const dodge = () => {
    if (dodges >= 5) return;
    setDodges(dodges + 1);
    setPos({ x: rnd(-60, 60), y: rnd(-20, 20) });
  };
  const tog = (i) => {
    const k = KEYS[step][0];
    setS((p) => { const s = p[k].s; return { ...p, [k]: { ...p[k], s: s.includes(i) ? s.filter((x) => x !== i) : [...s, i] } }; });
  };
  const own = (v) => { const k = KEYS[step][0]; setS((p) => ({ ...p, [k]: { ...p[k], o: v } })); };
  const copy = () => { try { navigator.clipboard.writeText(msg()).catch(() => {}); } catch (e) {} };

  const ok = step === 2 ? !!(A.date && A.time)
    : step >= 3 && step <= 5 ? S[KEYS[step][0]].s.length > 0 || S[KEYS[step][0]].o.trim() !== ''
    : true;
  const nav = (label) => (
    <>
      <button className="b" disabled={!ok} onClick={next}>{label || t.nx}</button>
      <button className="bk" onClick={back}>← {t.bk}</button>
    </>
  );

  let body;
  if (step === 0) body = (
    <>
      <PicA />
      <h2>{t.q}</h2>
      <p>{TO}, {t.qp}</p>
      <div style={{ minHeight: 140 }}>
        <button className="b pulse" onClick={yes}>{t.y}</button>
        <button className="b g" id="no" style={{ transform: `translate(${pos.x}px,${pos.y}px)` }}
          onPointerEnter={dodge} onClick={() => dodges >= 5 && yes()}>{t.n[dodges]}</button>
      </div>
    </>
  );
  else if (step === 1) body = (
    <>
      <PicB />
      <h2>{t.c}</h2>
      <p>{t.cp}</p>
      <button className="b pulse" onClick={next}>{t.cy}</button>
    </>
  );
  else if (step === 2) body = (
    <>
      <PicC />
      <h2>{t.dt}</h2>
      <label htmlFor="date">{t.dl}</label>
      <input id="date" type="date" min={today} value={A.date} onChange={(e) => setA({ ...A, date: e.target.value })} />
      <label htmlFor="time">{t.tl}</label>
      <input id="time" type="time" value={A.time} onChange={(e) => setA({ ...A, time: e.target.value })} />
      <input placeholder={t.nt} value={A.note} onChange={(e) => setA({ ...A, note: e.target.value })} />
      {nav(ok ? t.nx : t.pd)}
    </>
  );
  else if (step <= 5) {
    const [k, list, title, sub] = KEYS[step];
    body = (
      <>
        <h2>{t[title]}</h2>
        <p>{t[sub]}</p>
        <div className="grid">
          {t[list].map((o, i) => (
            <button key={i} className={'opt' + (S[k].s.includes(i) ? ' on' : '')} onClick={() => tog(i)}>
              <i>{o[0]}</i>{o[1]}
            </button>
          ))}
        </div>
        <input placeholder={t.own} value={S[k].o} onChange={(e) => own(e.target.value)} />
        {nav()}
      </>
    );
  } else body = (
    <>
      <PicB />
      <h2>{t.dh}</h2>
      <p>{t.dp}</p>
      {[fdate(), lst('f'), lst('a'), lst('p')].map((v, i) => (
        <div className="sum" key={i}><b>{t.l[i]}</b><span>{v || '—'}</span></div>
      ))}
      <a className="b pulse" href={tgl()} target="_blank" rel="noopener noreferrer" onClick={copy}>{t.snd}</a>
      <p style={{ fontSize: '.85rem', margin: '12px 0 0' }}>{t.hint}</p>
      <button className="bk" onClick={back}>← {t.bk}</button>
      <p style={{ margin: '12px 0 0' }}>— {FR} ❤️</p>
    </>
  );

  const pct = (step / 6) * 100;
  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <clipPath id="wv" clipPathUnits="objectBoundingBox"><path d={WV} suppressHydrationWarning /></clipPath>
      </svg>
      <div className="phone">
        <div className="notch"><i /></div>
        <div className="tb">
          <div className="lg">
            {['ru', 'uz', 'en'].map((l) => (
              <button key={l} className={l === lang ? 'on' : ''} onClick={() => { setLang(l); setDodges(0); setPos({ x: 0, y: 0 }); }}>{l.toUpperCase()}</button>
            ))}
          </div>
          {mu && <button id="mu" title="Music" onClick={() => setPlaying(music(!playing))}>{playing ? '🔊' : '🔇'}</button>}
        </div>
        <div className="bar"><b style={{ width: pct + '%' }} /><span style={{ left: pct + '%' }}>♥</span></div>
        <div className="cw">
          <main className="card"><div className="s" key={step + lang}>{body}</div></main>
        </div>
      </div>
      <Snow />
      <Santa />
    </>
  );
}
