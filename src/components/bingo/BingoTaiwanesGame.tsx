// @ts-nocheck
// Bingo Taiwanés — Perla del Oriente: diseño del archivo de referencia, economía de Home Cash.
import { winRateFor } from '../../utils/odds';
import * as React from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import { formatCreditsLabel } from '../../utils/storage';

export interface BingoTaiwanesGameProps {
  user: { coins: number; balance: number; excludedUntil: number };
  onStartRound: (args: { betKind: 'coins' | 'cash'; stakeAmount: number; summary: string }) => Promise<string | null>;
  onSettleRound: (args: {
    roundId: string;
    betKind: 'coins' | 'cash';
    stakeAmount: number;
    outcome: 'won' | 'lost';
    multiplierBps: number;
    payoutAmount: number;
    coinReward: number;
    summary: string;
  }) => Promise<unknown>;
  onGoBack: () => void;
  onGoWallet: () => void;
  onToast: (message: string) => void;
}

export const BINGO_CSS = `.bingo-bg-oro{background:radial-gradient(68% 48% at 45% 14%,#dc262638 0%,#0000 60%),radial-gradient(56% 42% at 78% 76%,#f59e0b29 0%,#0000 60%),linear-gradient(#130812 0%,#0a0914 54%,#05060c 100%)}.bingo-bg-creditos{background:radial-gradient(68% 48% at 45% 14%,#be185d33 0%,#0000 60%),radial-gradient(56% 42% at 78% 76%,#38bdf82e 0%,#0000 60%),linear-gradient(#0b0c1f 0%,#070a18 54%,#04060d 100%)}.bingo-cabinet-frame{background:linear-gradient(#991b1b 0%,#7f1d1d 32%,#5c1016 74%,#3d090f 100%);box-shadow:0 32px 84px #000000d6,0 0 0 1.5px #fbbf2473,inset 0 2px #fed7aa59,inset 0 -3px 12px #000000a6}@keyframes bingoSlotIgnite{0%{filter:brightness(2);transform:scale(.55)}60%{filter:brightness(1.3);transform:scale(1.16)}to{filter:brightness();transform:scale(1)}}.animate-bingo-slot{animation:.34s cubic-bezier(.16,1,.3,1) forwards bingoSlotIgnite}@keyframes bingoNearPulse{0%,to{box-shadow:0 0 0 1px #fbbf2473,0 0 14px #fbbf242e}50%{box-shadow:0 0 0 1.5px #fde047d9,0 0 24px #fbbf246b}}.animate-bingo-near{animation:1.15s ease-in-out infinite bingoNearPulse}@keyframes bingoRowWinFlash{0%,to{box-shadow:0 0 0 2px #fde047f2,0 0 26px #fbbf248c}50%{box-shadow:0 0 0 2.5px #fffffff2,0 0 38px #facc15d9}}.animate-bingo-row-win{animation:.55s ease-in-out infinite bingoRowWinFlash}@media (prefers-reduced-motion:reduce){.animate-impact-ring,.animate-result-pop,.animate-coin-float,.animate-sheen-glide,.animate-catch-banner,.animate-chest-drop,.animate-chest-rumble,.animate-treasure-rise,.animate-chest-rays,.animate-dust-puff,.animate-imperial-win,.animate-bingo-slot,.animate-bingo-near,.animate-bingo-row-win{animation:none!important}}`;

  
  var Y = React;
  var Qd = React;
  var Eh = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
    _1 = (e) =>
      e.replace(/^([A-Z])|[\s-_]+(\w)/g, (a, t, l) =>
        l ? l.toUpperCase() : t.toLowerCase(),
      ),
    ui = (e) => {
      let a = _1(e);
      return a.charAt(0).toUpperCase() + a.slice(1);
    },
    jd = (...e) =>
      e
        .filter((a, t, l) => !!a && a.trim() !== "" && l.indexOf(a) === t)
        .join(" ")
        .trim(),
    Nh = (e) => {
      for (let a in e)
        if (a.startsWith("aria-") || a === "role" || a === "title") return !0;
    };
  var Vo = React;
  var Uh = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  var zh = (0, Vo.forwardRef)(
    (
      {
        color: e = "currentColor",
        size: a = 24,
        strokeWidth: t = 2,
        absoluteStrokeWidth: l,
        className: u = "",
        children: o,
        iconNode: f,
        ...d
      },
      r,
    ) =>
      (0, Vo.createElement)(
        "svg",
        {
          ref: r,
          ...Uh,
          width: a,
          height: a,
          stroke: e,
          strokeWidth: l ? (Number(t) * 24) / Number(a) : t,
          className: jd("lucide", u),
          ...(!o && !Nh(d) && { "aria-hidden": "true" }),
          ...d,
        },
        [
          ...f.map(([i, p]) => (0, Vo.createElement)(i, p)),
          ...(Array.isArray(o) ? o : [o]),
        ],
      ),
  );
  var se = (e, a) => {
    let t = (0, Qd.forwardRef)(({ className: l, ...u }, o) =>
      (0, Qd.createElement)(zh, {
        ref: o,
        iconNode: a,
        className: jd(`lucide-${Eh(ui(e))}`, `lucide-${e}`, l),
        ...u,
      }),
    );
    return ((t.displayName = ui(e)), t);
  };
  var P1 = [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M8 12h8", key: "1wcyev" }],
      ["path", { d: "M12 8v8", key: "napkw2" }],
    ],
    ll = se("circle-plus", P1);
  var G1 = [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }],
    ],
    Fa = se("circle-question-mark", G1);
  var F1 = [
      [
        "path",
        {
          d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
          key: "1357e3",
        },
      ],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
      ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }],
    ],
    Xo = se("history", F1);
  var V1 = [
      [
        "path",
        {
          d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
          key: "10ikf1",
        },
      ],
    ],
    Yo = se("play", V1);
  var X1 = [
      ["path", { d: "m17 2 4 4-4 4", key: "nntrym" }],
      ["path", { d: "M3 11v-1a4 4 0 0 1 4-4h14", key: "84bu3i" }],
      ["path", { d: "m7 22-4-4 4-4", key: "1wqhfi" }],
      ["path", { d: "M21 13v1a4 4 0 0 1-4 4H3", key: "1rx37r" }],
    ],
    jo = se("repeat", X1);
  var Y1 = [
      [
        "path",
        {
          d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
          key: "1357e3",
        },
      ],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ],
    Qo = se("rotate-ccw", Y1);
  var j1 = [
      [
        "path",
        {
          d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
          key: "1s2grr",
        },
      ],
      ["path", { d: "M20 2v4", key: "1rf3ol" }],
      ["path", { d: "M22 4h-4", key: "gwowj6" }],
      ["circle", { cx: "4", cy: "20", r: "2", key: "6kqj1y" }],
    ],
    ul = se("sparkles", j1);
  var Q1 = [
      [
        "rect",
        { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" },
      ],
    ],
    Zo = se("square", Q1);
  var Z1 = [
      [
        "path",
        {
          d: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978",
          key: "1n3hpd",
        },
      ],
      [
        "path",
        {
          d: "M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978",
          key: "rfe1zi",
        },
      ],
      ["path", { d: "M18 9h1.5a1 1 0 0 0 0-5H18", key: "7xy6bh" }],
      ["path", { d: "M4 22h16", key: "57wxv0" }],
      [
        "path",
        {
          d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",
          key: "1mhfuq",
        },
      ],
      ["path", { d: "M6 9H4.5a1 1 0 0 1 0-5H6", key: "tex48p" }],
    ],
    Ol = se("trophy", Z1);
  var K1 = [
      [
        "path",
        {
          d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
          key: "uqj9uw",
        },
      ],
      ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
      ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }],
    ],
    Ko = se("volume-2", K1);
  var J1 = [
      [
        "path",
        {
          d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
          key: "uqj9uw",
        },
      ],
      ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
      ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }],
    ],
    Jo = se("volume-x", J1);
  var W1 = [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
    ],
    kl = se("x", W1);
  var $1 = [
      [
        "path",
        {
          d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
          key: "1xq2db",
        },
      ],
    ],
    Wo = se("zap", $1);
  var Hh = "bingo_taiwanes_perla_v1",
    Nl = 4,
    Ve = 4,
    _h = 50,
    ef = [1, 2, 4, 10, 20],
    oi = { oro: 6625, creditos: 5e3 },
    El = [
      {
        id: "cereza",
        name: "Cereza",
        multiplier: 2,
        slotsNeeded: 4,
        pocketWeight: 26,
        accentHex: "#f43f5e",
        glowHex: "rgba(244, 63, 94, 0.55)",
        textClass: "text-rose-300",
        badgeBgClass: "from-rose-500/25 to-rose-700/10",
      },
      {
        id: "naranja",
        name: "Naranja",
        multiplier: 2,
        slotsNeeded: 4,
        pocketWeight: 25,
        accentHex: "#fb923c",
        glowHex: "rgba(251, 146, 60, 0.55)",
        textClass: "text-orange-300",
        badgeBgClass: "from-orange-500/25 to-orange-700/10",
      },
      {
        id: "sandia",
        name: "Sand\xEDa",
        multiplier: 3,
        slotsNeeded: 4,
        pocketWeight: 19,
        accentHex: "#34d399",
        glowHex: "rgba(52, 211, 153, 0.55)",
        textClass: "text-emerald-300",
        badgeBgClass: "from-emerald-500/25 to-emerald-700/10",
      },
      {
        id: "campana",
        name: "Campana",
        multiplier: 4,
        slotsNeeded: 4,
        pocketWeight: 14,
        accentHex: "#facc15",
        glowHex: "rgba(250, 204, 21, 0.6)",
        textClass: "text-yellow-300",
        badgeBgClass: "from-yellow-500/25 to-amber-700/10",
      },
      {
        id: "estrella",
        name: "Estrella",
        multiplier: 6,
        slotsNeeded: 4,
        pocketWeight: 10,
        accentHex: "#38bdf8",
        glowHex: "rgba(56, 189, 248, 0.6)",
        textClass: "text-sky-300",
        badgeBgClass: "from-sky-500/25 to-blue-700/10",
      },
      {
        id: "siete_oro",
        name: "77 Oro",
        multiplier: 10,
        slotsNeeded: 4,
        pocketWeight: 6,
        accentHex: "#fbbf24",
        glowHex: "rgba(251, 191, 36, 0.78)",
        textClass: "text-amber-300",
        badgeBgClass: "from-amber-400/30 to-amber-600/15",
      },
    ],
    Ul = El.reduce((e, a) => ((e[a.id] = a), e), {}),
    fi = [
      { id: 0, symbolId: "cereza", nx: 0.27, ny: 0.21 },
      { id: 1, symbolId: "naranja", nx: 0.41, ny: 0.19 },
      { id: 2, symbolId: "sandia", nx: 0.55, ny: 0.19 },
      { id: 3, symbolId: "campana", nx: 0.69, ny: 0.21 },
      { id: 4, symbolId: "naranja", nx: 0.22, ny: 0.41 },
      { id: 5, symbolId: "estrella", nx: 0.35, ny: 0.39 },
      { id: 6, symbolId: "siete_oro", nx: 0.48, ny: 0.38 },
      { id: 7, symbolId: "cereza", nx: 0.61, ny: 0.39 },
      { id: 8, symbolId: "sandia", nx: 0.74, ny: 0.41 },
      { id: 9, symbolId: "campana", nx: 0.24, ny: 0.61 },
      { id: 10, symbolId: "cereza", nx: 0.36, ny: 0.59 },
      { id: 11, symbolId: "naranja", nx: 0.48, ny: 0.58 },
      { id: 12, symbolId: "estrella", nx: 0.6, ny: 0.59 },
      { id: 13, symbolId: "cereza", nx: 0.72, ny: 0.61 },
      { id: 14, symbolId: "sandia", nx: 0.36, ny: 0.8 },
      { id: 15, symbolId: "siete_oro", nx: 0.6, ny: 0.8 },
    ];
  function af() {
    return {
      counts: {
        cereza: 0,
        naranja: 0,
        sandia: 0,
        campana: 0,
        estrella: 0,
        siete_oro: 0,
      },
      hitBets: {
        cereza: [],
        naranja: [],
        sandia: [],
        campana: [],
        estrella: [],
        siete_oro: [],
      },
    };
  }
  var Ph = {
      cereza: 0,
      naranja: 0,
      sandia: 0,
      campana: 0,
      estrella: 0,
      siete_oro: 0,
    },
    Gh = {
      totalRounds: 0,
      totalBingos: 0,
      biggestMultiplier: 0,
      biggestPayout: 0,
      totalWagered: 0,
      totalWon: 0,
    },
    $o = {
      currency: "oro",
      baseBet: _h,
      aumento: 1,
      speed: 1,
      soundEnabled: !0,
      board: af(),
      symbolBingos: { ...Ph },
      history: [],
      stats: { ...Gh },
    };
  function qh() {
    if (typeof window < "u" && window.crypto?.getRandomValues) {
      let e = new Uint32Array(1);
      return (window.crypto.getRandomValues(e), e[0] / 4294967296);
    }
    return Math.random();
  }
  function ey(e) {
    let a = El.reduce((d, r) => d + r.pocketWeight, 0),
      t = qh() * a,
      l = "cereza";
    for (let d of El) {
      if (t < d.pocketWeight) {
        l = d.id;
        break;
      }
      t -= d.pocketWeight;
    }
    let u = fi.filter((d) => d.symbolId === l),
      o = u.filter((d) => !e.has(d.id)),
      f = o.length > 0 ? o : u;
    return f[Math.floor(qh() * f.length)];
  }
  function Fh() {
    let e = new Set(),
      a = [];
    for (let t = 0; t < Nl; t++) {
      let l = ey(e);
      (e.add(l.id), a.push(l));
    }
    return a;
  }
  const CR_MULT = { cereza: 1, naranja: 1, sandia: 2, campana: 3, estrella: 4, siete_oro: 6 };
  function multOf(cur, id) {
    return cur === "creditos" ? CR_MULT[id] : Ul[id].multiplier;
  }
  function Vh(e, a, t, cur) {
    let avg = a.length === 0 ? t : a.reduce((o, f) => o + f, 0) / a.length;
    let raw = Math.round(avg * multOf(cur, e));
    return cur === "creditos" ? Math.floor(raw / 10) * 10 : raw;
  }
  function Xh(e, a, t) {
    let l = Ul[e],
      u = Math.max(0, Ve - a.length),
      o = [...a.slice(0, Ve), ...Array.from({ length: u }, () => t)],
      f = o.reduce((d, r) => d + r, 0) / Math.max(1, o.length);
    return Math.round(f * l.multiplier);
  }
  function Yh(e) {
    let a = e.wins.reduce((t, l) => t + l.payout, 0);
    return {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: Date.now(),
      currency: e.currency,
      bet: e.bet,
      aumento: e.aumento,
      landedSymbols: e.landedSymbols,
      wins: e.wins,
      totalPayout: a,
    };
  }
  function jh() {
    if (typeof window > "u") return $o;
    try {
      let e = window.localStorage.getItem(Hh);
      if (!e) return $o;
      let a = JSON.parse(e),
        t =
          typeof a.balances?.oro == "number" && Number.isFinite(a.balances.oro)
            ? Math.max(0, Math.floor(a.balances.oro))
            : oi.oro,
        l =
          typeof a.balances?.creditos == "number" &&
          Number.isFinite(a.balances.creditos)
            ? Math.max(0, Math.floor(a.balances.creditos))
            : oi.creditos,
        u = a.currency === "creditos" ? "creditos" : "oro",
        o = ef.includes(a.aumento) ? a.aumento : 1,
        f = a.speed === 2 ? 2 : 1,
        d = af(),
        r = {
          counts: { ...d.counts, ...(a.board?.counts ?? {}) },
          hitBets: { ...d.hitBets, ...(a.board?.hitBets ?? {}) },
        };
      return {
        currency: u,
        baseBet: _h,
        aumento: o,
        speed: f,
        soundEnabled: a.soundEnabled !== !1,
        board: r,
        symbolBingos: { ...Ph, ...(a.symbolBingos ?? {}) },
        history: Array.isArray(a.history) ? a.history.slice(0, 40) : [],
        stats: { ...Gh, ...(a.stats ?? {}) },
      };
    } catch {
      return $o;
    }
  }
  function Qh(e) {
    if (!(typeof window > "u"))
      try {
        window.localStorage.setItem(Hh, JSON.stringify(e));
      } catch {}
  }
  function fa(e) {
    return Math.floor(e).toLocaleString("es-ES");
  }
  function completesVolley(counts, pockets) {
    let occ = {};
    for (let p of pockets) occ[p.symbolId] = (occ[p.symbolId] ?? 0) + 1;
    return Object.keys(occ).some((k) => (counts[k] ?? 0) + occ[k] >= Ve);
  }
  function gatePockets(counts, cur) {
    let wantWin = Math.random() < winRateFor(cur);
    let N = Fh();
    for (let t = 0; t < 5000 && completesVolley(counts, N) !== wantWin; t++) N = Fh();
    return N;
  }
  function fmtAmt(cur, v) {
    return cur === "creditos" ? formatCreditsLabel(v) : fa(v);
  }
  var di = class {
      constructor() {
        this.ctx = null;
        this.enabled = !0;
      }
      setEnabled(a) {
        this.enabled = a;
      }
      getContext() {
        if (!this.enabled || typeof window > "u") return null;
        if (!this.ctx) {
          let a = window.AudioContext || window.webkitAudioContext;
          if (!a) return null;
          this.ctx = new a();
        }
        return (
          this.ctx.state === "suspended" && this.ctx.resume().catch(() => {}),
          this.ctx
        );
      }
      playSelect(a = 620) {
        let t = this.getContext();
        if (!t) return;
        let l = t.currentTime,
          u = t.createOscillator(),
          o = t.createGain();
        ((u.type = "triangle"),
          u.frequency.setValueAtTime(a, l),
          u.frequency.exponentialRampToValueAtTime(a * 1.22, l + 0.045),
          o.gain.setValueAtTime(0.055, l),
          o.gain.exponentialRampToValueAtTime(0.001, l + 0.06),
          u.connect(o),
          o.connect(t.destination),
          u.start(l),
          u.stop(l + 0.065));
      }
      playPlungerLaunch() {
        let a = this.getContext();
        if (!a) return;
        let t = a.currentTime,
          l = a.createOscillator(),
          u = a.createGain();
        ((l.type = "sawtooth"),
          l.frequency.setValueAtTime(140, t),
          l.frequency.exponentialRampToValueAtTime(520, t + 0.11));
        let o = a.createBiquadFilter();
        ((o.type = "bandpass"),
          o.frequency.setValueAtTime(680, t),
          u.gain.setValueAtTime(0.075, t),
          u.gain.exponentialRampToValueAtTime(0.001, t + 0.13),
          l.connect(o),
          o.connect(u),
          u.connect(a.destination),
          l.start(t),
          l.stop(t + 0.14));
      }
      playPinClink(a = 0) {
        let t = this.getContext();
        if (!t) return;
        let l = t.currentTime,
          u = t.createOscillator(),
          o = t.createGain();
        u.type = "sine";
        let f = 1480 + a * 260;
        (u.frequency.setValueAtTime(f, l),
          u.frequency.exponentialRampToValueAtTime(f * 0.72, l + 0.032),
          o.gain.setValueAtTime(0.035, l),
          o.gain.exponentialRampToValueAtTime(0.001, l + 0.038),
          u.connect(o),
          o.connect(t.destination),
          u.start(l),
          u.stop(l + 0.042));
      }
      playBumperKick() {
        let a = this.getContext();
        if (!a) return;
        let t = a.currentTime,
          l = a.createOscillator(),
          u = a.createGain();
        ((l.type = "triangle"),
          l.frequency.setValueAtTime(360, t),
          l.frequency.exponentialRampToValueAtTime(840, t + 0.075),
          u.gain.setValueAtTime(0.085, t),
          u.gain.exponentialRampToValueAtTime(0.001, t + 0.095),
          l.connect(u),
          u.connect(a.destination),
          l.start(t),
          l.stop(t + 0.1));
      }
      playPocketScore(a, t) {
        let l = this.getContext();
        if (!l) return;
        let u = l.currentTime,
          f =
            [523.25, 659.25, 783.99, 1046.5][Math.min(3, Math.max(0, a - 1))] *
            (t ? 1.12 : 1),
          d = l.createOscillator(),
          r = l.createGain();
        if (
          ((d.type = "triangle"),
          d.frequency.setValueAtTime(f, u),
          d.frequency.setValueAtTime(f * 1.25, u + 0.055),
          r.gain.setValueAtTime(0.085, u),
          r.gain.exponentialRampToValueAtTime(0.001, u + 0.24),
          d.connect(r),
          r.connect(l.destination),
          d.start(u),
          d.stop(u + 0.26),
          a === 3)
        ) {
          let i = l.createOscillator(),
            p = l.createGain();
          ((i.type = "sine"),
            i.frequency.setValueAtTime(f * 1.5, u + 0.08),
            p.gain.setValueAtTime(0.06, u + 0.08),
            p.gain.exponentialRampToValueAtTime(0.001, u + 0.34),
            i.connect(p),
            p.connect(l.destination),
            i.start(u + 0.08),
            i.stop(u + 0.36));
        }
      }
      playBingoFanfare(a) {
        let t = this.getContext();
        if (!t) return;
        let l = t.currentTime,
          u =
            a >= 6
              ? [
                  523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.51,
                  1567.98, 2093,
                ]
              : [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
        u.forEach((o, f) => {
          let d = l + f * 0.062,
            r = t.createOscillator(),
            i = t.createGain();
          ((r.type = f >= u.length - 2 ? "square" : "triangle"),
            r.frequency.setValueAtTime(o, d));
          let p = t.createBiquadFilter();
          ((p.type = "lowpass"),
            p.frequency.setValueAtTime(2800, d),
            i.gain.setValueAtTime(0.001, d),
            i.gain.linearRampToValueAtTime(0.095, d + 0.015),
            i.gain.exponentialRampToValueAtTime(0.001, d + 0.42),
            r.connect(p),
            p.connect(i),
            i.connect(t.destination),
            r.start(d),
            r.stop(d + 0.45));
        });
      }
    },
    qe = new di();
  var ni = React,
    T = jsxRuntime,
    zl = ({ symbolId: e, className: a = "w-7 h-7" }) => {
      let t = (0, ni.useId)().replace(/:/g, "");
      switch (e) {
        case "cereza":
          return (0, T.jsxs)("svg", {
            viewBox: "0 0 48 48",
            className: a,
            "aria-hidden": "true",
            children: [
              (0, T.jsx)("defs", {
                children: (0, T.jsxs)("radialGradient", {
                  id: `cz-r-${t}`,
                  cx: "35%",
                  cy: "30%",
                  r: "70%",
                  children: [
                    (0, T.jsx)("stop", { offset: "0%", stopColor: "#fda4af" }),
                    (0, T.jsx)("stop", { offset: "45%", stopColor: "#e11d48" }),
                    (0, T.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#881337",
                    }),
                  ],
                }),
              }),
              (0, T.jsx)("path", {
                d: "M17 27 Q19 14 27 8 M31 28 Q31 15 27 8",
                stroke: "#4ade80",
                strokeWidth: "2.6",
                fill: "none",
                strokeLinecap: "round",
              }),
              (0, T.jsx)("path", {
                d: "M27 8 Q36 5 39 12 Q32 16 27 10 Z",
                fill: "#22c55e",
                stroke: "#14532d",
                strokeWidth: "1",
              }),
              (0, T.jsx)("circle", {
                cx: "16.5",
                cy: "32",
                r: "9.2",
                fill: `url(#cz-r-${t})`,
                stroke: "#4c0519",
                strokeWidth: "1.2",
              }),
              (0, T.jsx)("ellipse", {
                cx: "13.5",
                cy: "28.5",
                rx: "2.8",
                ry: "1.8",
                fill: "#ffffff",
                opacity: "0.6",
                transform: "rotate(-25 13.5 28.5)",
              }),
              (0, T.jsx)("circle", {
                cx: "31.5",
                cy: "33.5",
                r: "9.2",
                fill: `url(#cz-r-${t})`,
                stroke: "#4c0519",
                strokeWidth: "1.2",
              }),
              (0, T.jsx)("ellipse", {
                cx: "28.5",
                cy: "30",
                rx: "2.8",
                ry: "1.8",
                fill: "#ffffff",
                opacity: "0.6",
                transform: "rotate(-25 28.5 30)",
              }),
            ],
          });
        case "naranja":
          return (0, T.jsxs)("svg", {
            viewBox: "0 0 48 48",
            className: a,
            "aria-hidden": "true",
            children: [
              (0, T.jsx)("defs", {
                children: (0, T.jsxs)("radialGradient", {
                  id: `nj-g-${t}`,
                  cx: "35%",
                  cy: "30%",
                  r: "70%",
                  children: [
                    (0, T.jsx)("stop", { offset: "0%", stopColor: "#fed7aa" }),
                    (0, T.jsx)("stop", { offset: "48%", stopColor: "#f97316" }),
                    (0, T.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#c2410c",
                    }),
                  ],
                }),
              }),
              (0, T.jsx)("path", {
                d: "M24 11 Q28 5 35 8 Q31 14 24 12 Z",
                fill: "#22c55e",
                stroke: "#14532d",
                strokeWidth: "1",
              }),
              (0, T.jsx)("line", {
                x1: "24",
                y1: "8",
                x2: "24",
                y2: "14",
                stroke: "#78350f",
                strokeWidth: "2.4",
                strokeLinecap: "round",
              }),
              (0, T.jsx)("circle", {
                cx: "24",
                cy: "27.5",
                r: "15.5",
                fill: `url(#nj-g-${t})`,
                stroke: "#7c2d12",
                strokeWidth: "1.4",
              }),
              (0, T.jsx)("ellipse", {
                cx: "18.5",
                cy: "21",
                rx: "4.5",
                ry: "2.6",
                fill: "#ffffff",
                opacity: "0.48",
                transform: "rotate(-28 18.5 21)",
              }),
              (0, T.jsx)("circle", {
                cx: "29",
                cy: "31",
                r: "1.1",
                fill: "#9a3412",
                opacity: "0.45",
              }),
              (0, T.jsx)("circle", {
                cx: "33",
                cy: "26",
                r: "1.1",
                fill: "#9a3412",
                opacity: "0.45",
              }),
              (0, T.jsx)("circle", {
                cx: "25",
                cy: "35",
                r: "1.1",
                fill: "#9a3412",
                opacity: "0.45",
              }),
            ],
          });
        case "sandia":
          return (0, T.jsxs)("svg", {
            viewBox: "0 0 48 48",
            className: a,
            "aria-hidden": "true",
            children: [
              (0, T.jsx)("defs", {
                children: (0, T.jsxs)("linearGradient", {
                  id: `sd-f-${t}`,
                  x1: "0%",
                  y1: "0%",
                  x2: "0%",
                  y2: "100%",
                  children: [
                    (0, T.jsx)("stop", { offset: "0%", stopColor: "#fb7185" }),
                    (0, T.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#e11d48",
                    }),
                  ],
                }),
              }),
              (0, T.jsx)("path", {
                d: "M5 18 A19.5 19.5 0 0 0 43 18 Z",
                fill: "#16a34a",
                stroke: "#14532d",
                strokeWidth: "1.5",
                strokeLinejoin: "round",
              }),
              (0, T.jsx)("path", {
                d: "M8 18 A16.2 16.2 0 0 0 40 18 Z",
                fill: "#ecfdf5",
              }),
              (0, T.jsx)("path", {
                d: "M10.5 18 A13.7 13.7 0 0 0 37.5 18 Z",
                fill: `url(#sd-f-${t})`,
              }),
              (0, T.jsx)("ellipse", {
                cx: "18",
                cy: "24",
                rx: "1.4",
                ry: "2.3",
                fill: "#18181b",
                transform: "rotate(14 18 24)",
              }),
              (0, T.jsx)("ellipse", {
                cx: "24",
                cy: "26.5",
                rx: "1.4",
                ry: "2.3",
                fill: "#18181b",
              }),
              (0, T.jsx)("ellipse", {
                cx: "30",
                cy: "24",
                rx: "1.4",
                ry: "2.3",
                fill: "#18181b",
                transform: "rotate(-14 30 24)",
              }),
              (0, T.jsx)("ellipse", {
                cx: "21",
                cy: "21",
                rx: "1.1",
                ry: "1.8",
                fill: "#18181b",
              }),
              (0, T.jsx)("ellipse", {
                cx: "27",
                cy: "21",
                rx: "1.1",
                ry: "1.8",
                fill: "#18181b",
              }),
            ],
          });
        case "campana":
          return (0, T.jsxs)("svg", {
            viewBox: "0 0 48 48",
            className: a,
            "aria-hidden": "true",
            children: [
              (0, T.jsx)("defs", {
                children: (0, T.jsxs)("linearGradient", {
                  id: `cm-g-${t}`,
                  x1: "15%",
                  y1: "0%",
                  x2: "85%",
                  y2: "100%",
                  children: [
                    (0, T.jsx)("stop", { offset: "0%", stopColor: "#fef9c3" }),
                    (0, T.jsx)("stop", { offset: "45%", stopColor: "#facc15" }),
                    (0, T.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#b45309",
                    }),
                  ],
                }),
              }),
              (0, T.jsx)("circle", {
                cx: "24",
                cy: "9.5",
                r: "3.5",
                fill: "none",
                stroke: "#fde047",
                strokeWidth: "2.4",
              }),
              (0, T.jsx)("circle", {
                cx: "24",
                cy: "39",
                r: "4.2",
                fill: "#d97706",
                stroke: "#78350f",
                strokeWidth: "1.2",
              }),
              (0, T.jsx)("path", {
                d: "M24 12 C15.5 12 12 18.5 11.5 27.5 L8 34.5 Q24 38 40 34.5 L36.5 27.5 C36 18.5 32.5 12 24 12 Z",
                fill: `url(#cm-g-${t})`,
                stroke: "#78350f",
                strokeWidth: "1.4",
                strokeLinejoin: "round",
              }),
              (0, T.jsx)("path", {
                d: "M17.5 17.5 Q15.5 23 14.5 29",
                stroke: "#ffffff",
                strokeWidth: "2.4",
                strokeLinecap: "round",
                fill: "none",
                opacity: "0.65",
              }),
            ],
          });
        case "estrella":
          return (0, T.jsxs)("svg", {
            viewBox: "0 0 48 48",
            className: a,
            "aria-hidden": "true",
            children: [
              (0, T.jsx)("defs", {
                children: (0, T.jsxs)("linearGradient", {
                  id: `st-g-${t}`,
                  x1: "0%",
                  y1: "0%",
                  x2: "100%",
                  y2: "100%",
                  children: [
                    (0, T.jsx)("stop", { offset: "0%", stopColor: "#e0f2fe" }),
                    (0, T.jsx)("stop", { offset: "45%", stopColor: "#38bdf8" }),
                    (0, T.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#1d4ed8",
                    }),
                  ],
                }),
              }),
              (0, T.jsx)("path", {
                d: "M24 5.5 L29.4 16.9 L42 18.6 L32.8 27.4 L35.1 39.9 L24 33.9 L12.9 39.9 L15.2 27.4 L6 18.6 L18.6 16.9 Z",
                fill: `url(#st-g-${t})`,
                stroke: "#fef08a",
                strokeWidth: "1.8",
                strokeLinejoin: "round",
              }),
              (0, T.jsx)("path", {
                d: "M24 11 L26.8 17.5 L33.5 18.5 L28.5 23.2 L29.8 29.8 L24 26.6 L18.2 29.8 L19.5 23.2 L14.5 18.5 L21.2 17.5 Z",
                fill: "#ffffff",
                opacity: "0.28",
              }),
            ],
          });
        case "siete_oro":
        default:
          return (0, T.jsxs)("svg", {
            viewBox: "0 0 48 48",
            className: a,
            "aria-hidden": "true",
            children: [
              (0, T.jsx)("defs", {
                children: (0, T.jsxs)("linearGradient", {
                  id: `s7-g-${t}`,
                  x1: "0%",
                  y1: "0%",
                  x2: "0%",
                  y2: "100%",
                  children: [
                    (0, T.jsx)("stop", { offset: "0%", stopColor: "#fef9c3" }),
                    (0, T.jsx)("stop", { offset: "45%", stopColor: "#facc15" }),
                    (0, T.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#b45309",
                    }),
                  ],
                }),
              }),
              (0, T.jsx)("rect", {
                x: "4",
                y: "6",
                width: "40",
                height: "36",
                rx: "10",
                fill: "#1e1b4b",
                stroke: `url(#s7-g-${t})`,
                strokeWidth: "2.4",
              }),
              (0, T.jsx)("path", {
                d: "M10.5 14.5 H23.5 L16 34.5 H11.2 L18.2 18.2 H10.5 Z",
                fill: `url(#s7-g-${t})`,
                stroke: "#78350f",
                strokeWidth: "0.9",
                strokeLinejoin: "round",
              }),
              (0, T.jsx)("path", {
                d: "M24.5 14.5 H37.5 L30 34.5 H25.2 L32.2 18.2 H24.5 Z",
                fill: `url(#s7-g-${t})`,
                stroke: "#78350f",
                strokeWidth: "0.9",
                strokeLinejoin: "round",
              }),
            ],
          });
      }
    },
    Wh = ({ className: e = "w-9 h-9" }) => {
      let a = (0, ni.useId)().replace(/:/g, "");
      return (0, T.jsxs)("svg", {
        viewBox: "0 0 44 44",
        className: e,
        "aria-hidden": "true",
        children: [
          (0, T.jsxs)("defs", {
            children: [
              (0, T.jsxs)("linearGradient", {
                id: `bb-bg-${a}`,
                x1: "0%",
                y1: "0%",
                x2: "100%",
                y2: "100%",
                children: [
                  (0, T.jsx)("stop", { offset: "0%", stopColor: "#b91c1c" }),
                  (0, T.jsx)("stop", { offset: "100%", stopColor: "#450a0a" }),
                ],
              }),
              (0, T.jsxs)("radialGradient", {
                id: `bb-ball-${a}`,
                cx: "35%",
                cy: "30%",
                r: "70%",
                children: [
                  (0, T.jsx)("stop", { offset: "0%", stopColor: "#ffffff" }),
                  (0, T.jsx)("stop", { offset: "42%", stopColor: "#cbd5e1" }),
                  (0, T.jsx)("stop", { offset: "100%", stopColor: "#475569" }),
                ],
              }),
            ],
          }),
          (0, T.jsx)("rect", {
            x: "2",
            y: "2",
            width: "40",
            height: "40",
            rx: "11",
            fill: `url(#bb-bg-${a})`,
            stroke: "#fbbf24",
            strokeWidth: "1.8",
          }),
          (0, T.jsx)("circle", {
            cx: "22",
            cy: "22",
            r: "13.5",
            fill: "#0f172a",
            stroke: "#facc15",
            strokeWidth: "2.2",
          }),
          (0, T.jsx)("circle", {
            cx: "22",
            cy: "22",
            r: "8.2",
            fill: `url(#bb-ball-${a})`,
            stroke: "#1e293b",
            strokeWidth: "1",
          }),
          (0, T.jsx)("ellipse", {
            cx: "19",
            cy: "18.8",
            rx: "2.6",
            ry: "1.6",
            fill: "#ffffff",
            opacity: "0.88",
            transform: "rotate(-30 19 18.8)",
          }),
        ],
      });
    };
  var Ea = React;
  var $h = React,
    Q = jsxRuntime,
    La = ({ currency: e, size: a = 20, className: t = "" }) => {
      let l = (0, $h.useId)().replace(/:/g, "");
      return e === "oro"
        ? (0, Q.jsxs)("svg", {
            width: a,
            height: a,
            viewBox: "0 0 32 32",
            fill: "none",
            className: `shrink-0 ${t}`,
            "aria-hidden": "true",
            children: [
              (0, Q.jsxs)("defs", {
                children: [
                  (0, Q.jsxs)("radialGradient", {
                    id: `oroRim-${l}`,
                    cx: "32%",
                    cy: "24%",
                    r: "76%",
                    children: [
                      (0, Q.jsx)("stop", {
                        offset: "0%",
                        stopColor: "#fff9d6",
                      }),
                      (0, Q.jsx)("stop", {
                        offset: "42%",
                        stopColor: "#f5c342",
                      }),
                      (0, Q.jsx)("stop", {
                        offset: "82%",
                        stopColor: "#b87314",
                      }),
                      (0, Q.jsx)("stop", {
                        offset: "100%",
                        stopColor: "#6f3f06",
                      }),
                    ],
                  }),
                  (0, Q.jsxs)("radialGradient", {
                    id: `oroCore-${l}`,
                    cx: "38%",
                    cy: "30%",
                    r: "72%",
                    children: [
                      (0, Q.jsx)("stop", {
                        offset: "0%",
                        stopColor: "#35260e",
                      }),
                      (0, Q.jsx)("stop", {
                        offset: "100%",
                        stopColor: "#140e06",
                      }),
                    ],
                  }),
                ],
              }),
              (0, Q.jsx)("circle", {
                cx: "16",
                cy: "16",
                r: "14.5",
                fill: `url(#oroRim-${l})`,
              }),
              (0, Q.jsx)("circle", {
                cx: "16",
                cy: "16",
                r: "11.2",
                fill: `url(#oroCore-${l})`,
                stroke: "#ffe58c",
                strokeOpacity: "0.85",
                strokeWidth: "1",
              }),
              (0, Q.jsx)("path", {
                d: "M11 19.6L10.3 13.1L13.6 15.2L16 11.4L18.4 15.2L21.7 13.1L21 19.6H11Z",
                fill: "#fde073",
                stroke: "#fff7cf",
                strokeWidth: "0.6",
                strokeLinejoin: "round",
              }),
              (0, Q.jsx)("rect", {
                x: "11.2",
                y: "20.5",
                width: "9.6",
                height: "1.7",
                rx: "0.85",
                fill: "#f5c342",
              }),
            ],
          })
        : (0, Q.jsxs)("svg", {
            width: a,
            height: a,
            viewBox: "0 0 32 32",
            fill: "none",
            className: `shrink-0 ${t}`,
            "aria-hidden": "true",
            children: [
              (0, Q.jsxs)("defs", {
                children: [
                  (0, Q.jsxs)("linearGradient", {
                    id: `credTop-${l}`,
                    x1: "0%",
                    y1: "0%",
                    x2: "100%",
                    y2: "100%",
                    children: [
                      (0, Q.jsx)("stop", {
                        offset: "0%",
                        stopColor: "#f0f9ff",
                      }),
                      (0, Q.jsx)("stop", {
                        offset: "48%",
                        stopColor: "#60a5fa",
                      }),
                      (0, Q.jsx)("stop", {
                        offset: "100%",
                        stopColor: "#1d4ed8",
                      }),
                    ],
                  }),
                  (0, Q.jsxs)("linearGradient", {
                    id: `credBody-${l}`,
                    x1: "15%",
                    y1: "0%",
                    x2: "85%",
                    y2: "100%",
                    children: [
                      (0, Q.jsx)("stop", {
                        offset: "0%",
                        stopColor: "#7dd3fc",
                      }),
                      (0, Q.jsx)("stop", {
                        offset: "50%",
                        stopColor: "#2563eb",
                      }),
                      (0, Q.jsx)("stop", {
                        offset: "100%",
                        stopColor: "#1e3a8a",
                      }),
                    ],
                  }),
                ],
              }),
              (0, Q.jsx)("polygon", {
                points: "16,2.5 29.5,14 16,29.5 2.5,14",
                fill: `url(#credBody-${l})`,
                stroke: "#bae6fd",
                strokeWidth: "1",
                strokeLinejoin: "round",
              }),
              (0, Q.jsx)("polygon", {
                points: "16,2.5 23,14 16,29.5 9,14",
                fill: `url(#credTop-${l})`,
                opacity: "0.92",
              }),
              (0, Q.jsx)("polygon", {
                points: "16,2.5 29.5,14 23,14",
                fill: "#e0f2fe",
                opacity: "0.68",
              }),
              (0, Q.jsx)("polygon", {
                points: "16,2.5 2.5,14 9,14",
                fill: "#93c5fd",
                opacity: "0.54",
              }),
              (0, Q.jsx)("path", {
                d: "M9 14H23",
                stroke: "#e0f2fe",
                strokeOpacity: "0.85",
                strokeWidth: "0.9",
              }),
            ],
          });
    };
  var Na = jsxRuntime,
    ri = [
      { nx: 0.21, ny: 0.14 },
      { nx: 0.34, ny: 0.12 },
      { nx: 0.48, ny: 0.11 },
      { nx: 0.62, ny: 0.12 },
      { nx: 0.75, ny: 0.14 },
      { nx: 0.28, ny: 0.31 },
      { nx: 0.42, ny: 0.29 },
      { nx: 0.55, ny: 0.29 },
      { nx: 0.68, ny: 0.31 },
      { nx: 0.29, ny: 0.5 },
      { nx: 0.42, ny: 0.49 },
      { nx: 0.54, ny: 0.49 },
      { nx: 0.67, ny: 0.5 },
      { nx: 0.3, ny: 0.71 },
      { nx: 0.48, ny: 0.7 },
      { nx: 0.66, ny: 0.71 },
    ];
  function ly(e, a, t, l, u, o) {
    (e.save(), e.translate(t, l));
    let f = u * 0.62;
    switch (a) {
      case "cereza": {
        ((e.strokeStyle = "#4ade80"),
          (e.lineWidth = Math.max(1.4, f * 0.16)),
          (e.lineCap = "round"),
          e.beginPath(),
          e.moveTo(-f * 0.36, f * 0.1),
          e.quadraticCurveTo(-f * 0.2, -f * 0.62, f * 0.1, -f * 0.78),
          e.moveTo(f * 0.36, f * 0.15),
          e.quadraticCurveTo(f * 0.32, -f * 0.52, f * 0.1, -f * 0.78),
          e.stroke(),
          (e.fillStyle = "#22c55e"),
          e.beginPath(),
          e.ellipse(
            f * 0.34,
            -f * 0.7,
            f * 0.3,
            f * 0.14,
            -0.35,
            0,
            Math.PI * 2,
          ),
          e.fill());
        let d = (r, i) => {
          let p = e.createRadialGradient(
            r - f * 0.14,
            i - f * 0.14,
            f * 0.05,
            r,
            i,
            f * 0.44,
          );
          (p.addColorStop(0, "#fda4af"),
            p.addColorStop(0.45, "#e11d48"),
            p.addColorStop(1, "#881337"),
            (e.fillStyle = p),
            e.beginPath(),
            e.arc(r, i, f * 0.42, 0, Math.PI * 2),
            e.fill(),
            (e.fillStyle = "rgba(255,255,255,0.65)"),
            e.beginPath(),
            e.arc(r - f * 0.13, i - f * 0.13, f * 0.11, 0, Math.PI * 2),
            e.fill());
        };
        (d(-f * 0.36, f * 0.32), d(f * 0.34, f * 0.38));
        break;
      }
      case "naranja": {
        ((e.fillStyle = "#22c55e"),
          e.beginPath(),
          e.ellipse(
            f * 0.25,
            -f * 0.68,
            f * 0.28,
            f * 0.14,
            -0.4,
            0,
            Math.PI * 2,
          ),
          e.fill());
        let d = e.createRadialGradient(
          -f * 0.24,
          -f * 0.2,
          f * 0.08,
          0,
          f * 0.08,
          f * 0.76,
        );
        (d.addColorStop(0, "#fed7aa"),
          d.addColorStop(0.45, "#f97316"),
          d.addColorStop(1, "#c2410c"),
          (e.fillStyle = d),
          e.beginPath(),
          e.arc(0, f * 0.08, f * 0.72, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "rgba(255,255,255,0.48)"),
          e.beginPath(),
          e.ellipse(
            -f * 0.24,
            -f * 0.18,
            f * 0.2,
            f * 0.12,
            -0.5,
            0,
            Math.PI * 2,
          ),
          e.fill());
        break;
      }
      case "sandia": {
        (e.beginPath(),
          e.arc(0, -f * 0.22, f * 0.88, 0, Math.PI),
          e.closePath(),
          (e.fillStyle = "#16a34a"),
          e.fill(),
          e.beginPath(),
          e.arc(0, -f * 0.22, f * 0.72, 0, Math.PI),
          e.closePath(),
          (e.fillStyle = "#ecfdf5"),
          e.fill(),
          e.beginPath(),
          e.arc(0, -f * 0.22, f * 0.6, 0, Math.PI),
          e.closePath(),
          (e.fillStyle = "#f43f5e"),
          e.fill(),
          (e.fillStyle = "#18181b"),
          [-0.28, 0, 0.28].forEach((d, r) => {
            (e.beginPath(),
              e.ellipse(
                f * d,
                f * (r === 1 ? 0.16 : 0.06),
                f * 0.06,
                f * 0.1,
                0,
                0,
                Math.PI * 2,
              ),
              e.fill());
          }));
        break;
      }
      case "campana": {
        let d = e.createLinearGradient(-f * 0.6, -f * 0.7, f * 0.6, f * 0.7);
        (d.addColorStop(0, "#fef9c3"),
          d.addColorStop(0.48, "#facc15"),
          d.addColorStop(1, "#b45309"),
          (e.fillStyle = "#d97706"),
          e.beginPath(),
          e.arc(0, f * 0.62, f * 0.22, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = d),
          e.beginPath(),
          e.moveTo(0, -f * 0.72),
          e.bezierCurveTo(
            -f * 0.56,
            -f * 0.72,
            -f * 0.6,
            f * 0.05,
            -f * 0.74,
            f * 0.44,
          ),
          e.quadraticCurveTo(0, f * 0.66, f * 0.74, f * 0.44),
          e.bezierCurveTo(f * 0.6, f * 0.05, f * 0.56, -f * 0.72, 0, -f * 0.72),
          e.fill(),
          (e.strokeStyle = "#78350f"),
          (e.lineWidth = 1),
          e.stroke());
        break;
      }
      case "estrella": {
        e.beginPath();
        for (let r = 0; r < 10; r++) {
          let i = -Math.PI / 2 + (r * Math.PI) / 5,
            p = r % 2 === 0 ? f * 0.86 : f * 0.38,
            x = Math.cos(i) * p,
            c = Math.sin(i) * p;
          r === 0 ? e.moveTo(x, c) : e.lineTo(x, c);
        }
        e.closePath();
        let d = e.createLinearGradient(-f, -f, f, f);
        (d.addColorStop(0, "#e0f2fe"),
          d.addColorStop(0.5, "#38bdf8"),
          d.addColorStop(1, "#2563eb"),
          (e.fillStyle = d),
          e.fill(),
          (e.strokeStyle = "#fef08a"),
          (e.lineWidth = 1.4),
          e.stroke());
        break;
      }
      case "siete_oro": {
        ((e.font = `900 ${Math.round(u * 0.82)}px "Outfit", system-ui, sans-serif`),
          (e.textAlign = "center"),
          (e.textBaseline = "middle"),
          (e.lineWidth = 2.6),
          (e.strokeStyle = o ? "#78350f" : "#1e1b4b"),
          e.strokeText("77", 0, -u * 0.05),
          (e.fillStyle = o ? "#451a03" : "#fde047"),
          e.fillText("77", 0, -u * 0.05));
        break;
      }
    }
    e.restore();
  }
  var eg = ({
    currency: e,
    phase: a,
    speed: t,
    board: l,
    volleyCommand: u,
    lastRecord: o,
    onBallLanded: f,
    onVolleyComplete: d,
  }) => {
    let r = (0, Ea.useRef)(null),
      i = (0, Ea.useRef)(null),
      p = (0, Ea.useRef)(t);
    p.current = t;
    let x = (0, Ea.useRef)(l);
    x.current = l;
    let c = (0, Ea.useRef)(a);
    c.current = a;
    let g = (0, Ea.useRef)(f);
    g.current = f;
    let S = (0, Ea.useRef)(d);
    S.current = d;
    let M = (0, Ea.useRef)({
      activeVolleyId: 0,
      balls: [],
      litPocketIds: new Set(),
      pocketPulse: {},
      pegs: ri.map((m) => ({ ...m, flash: 0 })),
      leftBumperFlash: 0,
      rightBumperFlash: 0,
      plungerCompression: 0,
      sparks: [],
      rings: [],
      beams: [],
      volleyDoneNotified: !0,
    });
    ((0, Ea.useEffect)(() => {
      if (!u) return;
      let m = M.current;
      if (m.activeVolleyId === u.volleyId) return;
      ((m.activeVolleyId = u.volleyId),
        m.litPocketIds.clear(),
        (m.volleyDoneNotified = !1));
      let s = u.pockets.map((n, L) => {
        let v = Math.max(
            0.22,
            Math.min(0.76, n.nx + (Math.random() - 0.5) * 0.34),
          ),
          E = [
            { nx: 0.91, ny: 0.11, kind: "arch" },
            { nx: v, ny: 0.09, kind: "arch" },
          ],
          b = Math.floor(Math.random() * 9),
          I = ri[b];
        if (
          (E.push({
            nx: I.nx + (Math.random() - 0.5) * 0.03,
            ny: I.ny + 0.015,
            kind: "peg",
            pegIdx: b,
          }),
          n.nx < 0.42 && Math.random() < 0.72)
        )
          E.push({
            nx: 0.145,
            ny: 0.64 + Math.random() * 0.12,
            kind: "bumper_left",
          });
        else if (n.nx > 0.55 && Math.random() < 0.72)
          E.push({
            nx: 0.805,
            ny: 0.64 + Math.random() * 0.12,
            kind: "bumper_right",
          });
        else {
          let ae = 9 + Math.floor(Math.random() * 7),
            k = ri[ae];
          E.push({
            nx: k.nx + (Math.random() - 0.5) * 0.025,
            ny: k.ny,
            kind: "peg",
            pegIdx: ae,
          });
        }
        return (
          E.push({ nx: n.nx, ny: n.ny, kind: "pocket_rim" }),
          {
            ballIdx: L,
            targetPocket: n,
            launchDelay: L * 0.34,
            elapsed: 0,
            stage: "queued",
            nx: 0.935,
            ny: 0.85 - L * 0.055,
            trail: [],
            waypoints: E,
            wpIndex: 0,
            segProgress: 0,
            segStartX: 0.935,
            segStartY: 0.84,
            rimAngle: Math.random() * Math.PI * 2,
            rimDuration: 0.28 + Math.random() * 0.12,
            rimElapsed: 0,
            notified: !1,
          }
        );
      });
      m.balls = s;
    }, [u]),
      (0, Ea.useEffect)(() => {
        let m = r.current,
          s = i.current;
        if (!m || !s) return;
        let n = m.getContext("2d");
        if (!n) return;
        let L = 0,
          v = 0,
          E = performance.now(),
          b = 560,
          I = 260,
          ae = 0,
          k = 0,
          Je = 0,
          ol = () => {
            let _e = s.getBoundingClientRect(),
              me = Math.max(240, Math.floor(_e.width)),
              Sa = Math.max(160, Math.floor(_e.height)),
              we = Math.min(window.devicePixelRatio || 1, 2);
            (me === ae && Sa === k && we === Je) ||
              ((ae = me),
              (k = Sa),
              (Je = we),
              (b = me),
              (I = Sa),
              (m.width = Math.round(b * we)),
              (m.height = Math.round(I * we)),
              n.setTransform(we, 0, 0, we, 0, 0));
          },
          tf = () => {
            (v && window.cancelAnimationFrame(v),
              (v = window.requestAnimationFrame(() => {
                ((v = 0), ol());
              })));
          };
        ol();
        let ql = new ResizeObserver(tf);
        ql.observe(s);
        let ya = (_e, me, Sa, we, D = 140) => {
            let Va = M.current;
            for (let De = 0; De < we; De++) {
              let Xe = Math.random() * Math.PI * 2,
                Ua = (0.35 + Math.random() * 0.85) * D;
              Va.sparks.push({
                x: _e,
                y: me,
                vx: Math.cos(Xe) * Ua,
                vy: Math.sin(Xe) * Ua,
                r: 1.5 + Math.random() * 2.4,
                life: 0,
                maxLife: 0.28 + Math.random() * 0.28,
                color: Sa,
              });
            }
          },
          vt = (_e) => {
            let me = Math.min(0.05, (_e - E) / 1e3);
            E = _e;
            let Sa = me * (p.current === 2 ? 1.75 : 1),
              we = _e / 1e3,
              D = M.current;
            ((D.leftBumperFlash = Math.max(0, D.leftBumperFlash - me * 4.2)),
              (D.rightBumperFlash = Math.max(0, D.rightBumperFlash - me * 4.2)),
              (D.plungerCompression = Math.max(
                0,
                D.plungerCompression - me * 4.5,
              )));
            for (let h of D.pegs) h.flash = Math.max(0, h.flash - me * 5);
            for (let h of Object.keys(D.pocketPulse)) {
              let A = Number(h);
              D.pocketPulse[A] = Math.max(0, D.pocketPulse[A] - me * 2.4);
            }
            let Va = D.balls.length > 0;
            for (let h of D.balls) {
              if (((h.elapsed += Sa), h.stage === "queued")) {
                Va = !1;
                let A = h.launchDelay - h.elapsed;
                (A <= 0.14 &&
                  A > 0 &&
                  (D.plungerCompression = Math.max(
                    D.plungerCompression,
                    1 - A / 0.14,
                  )),
                  h.elapsed >= h.launchDelay &&
                    ((h.stage = "shooting"),
                    (h.segStartX = 0.935),
                    (h.segStartY = 0.82),
                    (h.wpIndex = 0),
                    (h.segProgress = 0),
                    (D.plungerCompression = 0),
                    qe.playPlungerLaunch(),
                    ya(b * 0.935, I * 0.83, "#fde047", 7, 90)));
                continue;
              }
              if (h.stage === "shooting" || h.stage === "bouncing") {
                Va = !1;
                let A = h.waypoints[h.wpIndex],
                  N = A.nx - h.segStartX,
                  w = A.ny - h.segStartY,
                  _ = Math.hypot(N, w),
                  he = A.kind === "arch" ? 2.65 : 1.55,
                  We = Math.max(0.11, _ / he);
                h.segProgress += Sa / We;
                let Xa = Math.min(1, h.segProgress),
                  of = A.kind === "arch" ? Xa : Xa * (1.2 - 0.2 * Xa),
                  ba =
                    A.kind === "arch"
                      ? Math.sin(Xa * Math.PI) * 0.035
                      : Math.sin(Xa * Math.PI) * 0.04;
                if (
                  ((h.nx = h.segStartX + N * of),
                  (h.ny = h.segStartY + w * of - ba),
                  h.trail.push({ nx: h.nx, ny: h.ny }),
                  h.trail.length > 10 && h.trail.shift(),
                  h.segProgress >= 1)
                ) {
                  let At = A.nx * b,
                    _u = A.ny * I;
                  (A.kind === "peg" && A.pegIdx !== void 0
                    ? ((D.pegs[A.pegIdx].flash = 1),
                      qe.playPinClink(Math.random() - 0.5),
                      ya(At, _u, "#e2e8f0", 6, 110))
                    : A.kind === "bumper_left"
                      ? ((D.leftBumperFlash = 1),
                        qe.playBumperKick(),
                        ya(At, _u, "#fde047", 12, 160),
                        D.rings.push({
                          x: At,
                          y: _u,
                          r: 6,
                          maxR: 34,
                          life: 0,
                          maxLife: 0.32,
                          color: "#facc15",
                        }))
                      : A.kind === "bumper_right" &&
                        ((D.rightBumperFlash = 1),
                        qe.playBumperKick(),
                        ya(At, _u, "#fde047", 12, 160),
                        D.rings.push({
                          x: At,
                          y: _u,
                          r: 6,
                          maxR: 34,
                          life: 0,
                          maxLife: 0.32,
                          color: "#facc15",
                        })),
                    (h.wpIndex += 1),
                    (h.segStartX = A.nx),
                    (h.segStartY = A.ny),
                    (h.segProgress = 0),
                    h.wpIndex >= h.waypoints.length
                      ? ((h.stage = "rimming"), (h.rimElapsed = 0))
                      : (h.stage = "bouncing"));
                }
                continue;
              }
              if (h.stage === "rimming") {
                ((Va = !1), (h.rimElapsed += Sa));
                let A = Math.min(1, h.rimElapsed / h.rimDuration),
                  N = (1 - A) * 0.036,
                  w = h.rimAngle + A * Math.PI * 2.2;
                if (
                  ((h.nx = h.targetPocket.nx + Math.cos(w) * N),
                  (h.ny = h.targetPocket.ny + Math.sin(w) * N * 1.25),
                  h.trail.push({ nx: h.nx, ny: h.ny }),
                  h.trail.length > 6 && h.trail.shift(),
                  A >= 1)
                ) {
                  ((h.stage = "seated"),
                    (h.nx = h.targetPocket.nx),
                    (h.ny = h.targetPocket.ny + 0.032),
                    (h.trail = []),
                    D.litPocketIds.add(h.targetPocket.id),
                    (D.pocketPulse[h.targetPocket.id] = 1));
                  let _ = h.targetPocket.nx * b,
                    he = h.targetPocket.ny * I,
                    We = Ul[h.targetPocket.symbolId];
                  (ya(_, he, "#fde047", 16, 175),
                    ya(_, he, We.accentHex, 10, 140),
                    D.rings.push({
                      x: _,
                      y: he,
                      r: 12,
                      maxR: 48,
                      life: 0,
                      maxLife: 0.48,
                      color: "#fde047",
                    }),
                    D.beams.push({
                      x: _,
                      y: he,
                      vy: -560,
                      life: 0,
                      maxLife: 0.45,
                      color: We.accentHex,
                    }),
                    h.notified ||
                      ((h.notified = !0),
                      g.current(h.ballIdx, h.targetPocket)));
                }
              }
            }
            (Va &&
              !D.volleyDoneNotified &&
              ((D.volleyDoneNotified = !0), S.current(D.activeVolleyId)),
              (D.sparks = D.sparks.filter(
                (h) => (
                  (h.life += me),
                  (h.x += h.vx * me),
                  (h.y += h.vy * me),
                  (h.vy += 260 * me),
                  h.life < h.maxLife
                ),
              )),
              (D.rings = D.rings.filter(
                (h) => (
                  (h.life += me),
                  (h.r = 10 + (h.maxR - 10) * (h.life / h.maxLife)),
                  h.life < h.maxLife
                ),
              )),
              (D.beams = D.beams.filter(
                (h) => (
                  (h.life += me),
                  (h.y += h.vy * me),
                  h.life < h.maxLife && h.y > -30
                ),
              )),
              n.clearRect(0, 0, b, I));
            let De = n.createRadialGradient(
              b * 0.46,
              I * 0.44,
              24,
              b * 0.48,
              I * 0.5,
              b * 0.68,
            );
            (De.addColorStop(0, "#1e3254"),
              De.addColorStop(0.58, "#13223b"),
              De.addColorStop(1, "#091224"),
              (n.fillStyle = De),
              n.fillRect(0, 0, b, I),
              n.save(),
              (n.strokeStyle = "rgba(251, 191, 36, 0.08)"),
              (n.lineWidth = 1.2),
              [0.2, 0.34, 0.48].forEach((h) => {
                (n.beginPath(),
                  n.arc(b * 0.48, I * 0.45, b * h, 0, Math.PI * 2),
                  n.stroke());
              }),
              n.restore());
            let Xe = b * 0.89;
            (n.save(),
              (n.fillStyle = "rgba(4, 8, 18, 0.55)"),
              n.fillRect(Xe, I * 0.12, b - Xe, I * 0.88));
            let Ua = n.createLinearGradient(Xe - 3, 0, Xe + 3, 0);
            (Ua.addColorStop(0, "#64748b"),
              Ua.addColorStop(0.5, "#f8fafc"),
              Ua.addColorStop(1, "#475569"),
              (n.strokeStyle = Ua),
              (n.lineWidth = 4),
              (n.lineCap = "round"),
              n.beginPath(),
              n.moveTo(Xe, I * 0.94),
              n.lineTo(Xe, I * 0.16),
              n.stroke(),
              (n.strokeStyle = "rgba(226, 232, 240, 0.42)"),
              (n.lineWidth = 3),
              n.beginPath(),
              n.moveTo(b * 0.96, I * 0.16),
              n.quadraticCurveTo(b * 0.96, I * 0.03, b * 0.78, I * 0.035),
              n.lineTo(b * 0.18, I * 0.035),
              n.quadraticCurveTo(b * 0.05, I * 0.04, b * 0.05, I * 0.18),
              n.stroke());
            let zu = b * 0.935,
              $d = I * 0.96,
              qu = I * (0.87 + D.plungerCompression * 0.055);
            ((n.strokeStyle = "#cbd5e1"), (n.lineWidth = 2), n.beginPath());
            let lf = 6;
            for (let h = 0; h <= lf; h++) {
              let A = qu + (($d - qu) * h) / lf,
                N = zu + (h % 2 === 0 ? -5 : 5);
              h === 0 ? n.moveTo(zu, A) : n.lineTo(N, A);
            }
            (n.stroke(),
              (n.fillStyle = "#ef4444"),
              (n.strokeStyle = "#fef08a"),
              (n.lineWidth = 1.4),
              n.beginPath(),
              n.roundRect(zu - 8, qu - 5, 16, 7, 3),
              n.fill(),
              n.stroke(),
              n.restore());
            let uf = (h, A) => {
              n.save();
              let N = h === "left",
                w = N ? [b * 0.03, I * 0.44] : [b * 0.87, I * 0.44],
                _ = N ? [b * 0.16, I * 0.84] : [b * 0.74, I * 0.84],
                he = N ? [b * 0.03, I * 0.9] : [b * 0.87, I * 0.9];
              A > 0.05 &&
                ((n.shadowColor = "#fde047"), (n.shadowBlur = 22 * A));
              let We = n.createLinearGradient(w[0], w[1], _[0], _[1]);
              (We.addColorStop(0, A > 0.2 ? "#fef9c3" : "#facc15"),
                We.addColorStop(1, A > 0.2 ? "#fde047" : "#eab308"),
                n.beginPath(),
                n.moveTo(w[0], w[1]),
                n.lineTo(_[0], _[1]),
                n.lineTo(he[0], he[1]),
                n.closePath(),
                (n.fillStyle = We),
                n.fill(),
                (n.lineWidth = 4.5),
                (n.strokeStyle = A > 0.2 ? "#ffffff" : "#dc2626"),
                (n.lineJoin = "round"),
                n.stroke(),
                (n.fillStyle = "rgba(220, 38, 38, 0.25)"),
                n.beginPath(),
                n.arc(
                  (w[0] + _[0] + he[0]) / 3,
                  (w[1] + _[1] + he[1]) / 3,
                  6,
                  0,
                  Math.PI * 2,
                ),
                n.fill(),
                n.restore());
            };
            (uf("left", D.leftBumperFlash), uf("right", D.rightBumperFlash));
            for (let h of D.pegs) {
              let A = h.nx * b,
                N = h.ny * I;
              (n.save(),
                h.flash > 0.05 &&
                  ((n.shadowColor = "#ffffff"), (n.shadowBlur = 12 * h.flash)));
              let w = n.createRadialGradient(A - 1.5, N - 1.5, 0.5, A, N, 4.5);
              (w.addColorStop(0, "#ffffff"),
                w.addColorStop(0.55, h.flash > 0.2 ? "#fde047" : "#cbd5e1"),
                w.addColorStop(1, "#334155"),
                (n.fillStyle = w),
                n.beginPath(),
                n.arc(A, N, 4, 0, Math.PI * 2),
                n.fill(),
                n.restore());
            }
            let Ca = Math.max(13, Math.min(24, b * 0.044, I * 0.088)),
              Hu = x.current.counts;
            for (let h of fi) {
              let A = h.nx * b,
                N = h.ny * I,
                w = D.litPocketIds.has(h.id),
                _ = D.pocketPulse[h.id] ?? 0,
                We = (Hu[h.symbolId] ?? 0) === Ve - 1,
                Xa = h.symbolId === "siete_oro",
                of = Ul[h.symbolId];
              if ((n.save(), We && !w)) {
                let At = 0.5 + 0.5 * Math.sin(we * 6.5 + h.id);
                ((n.strokeStyle = `rgba(253, 224, 71, ${0.3 + At * 0.55})`),
                  (n.lineWidth = 2.4),
                  n.beginPath(),
                  n.arc(A, N, Ca + 3.5 + At * 2.5, 0, Math.PI * 2),
                  n.stroke());
              }
              w
                ? ((n.shadowColor = "#facc15"), (n.shadowBlur = 18 + _ * 14))
                : Xa &&
                  ((n.shadowColor = "rgba(250, 204, 21, 0.45)"),
                  (n.shadowBlur = 10));
              let ba = n.createRadialGradient(A, N - Ca * 0.25, 2, A, N, Ca);
              (w
                ? (ba.addColorStop(0, "#fef9c3"),
                  ba.addColorStop(0.65, "#facc15"),
                  ba.addColorStop(1, "#d97706"))
                : Xa
                  ? (ba.addColorStop(0, "#2e245c"),
                    ba.addColorStop(0.72, "#17143b"),
                    ba.addColorStop(1, "#09091f"))
                  : (ba.addColorStop(0, "#162540"),
                    ba.addColorStop(0.75, "#0b1426"),
                    ba.addColorStop(1, "#050a14")),
                (n.fillStyle = ba),
                n.beginPath(),
                n.arc(A, N, Ca, 0, Math.PI * 2),
                n.fill(),
                (n.lineWidth = w ? 2.4 : Xa ? 2 : 1.5),
                (n.strokeStyle = w
                  ? "#ffffff"
                  : Xa
                    ? "#fbbf24"
                    : We
                      ? "#fde047"
                      : "rgba(148, 163, 184, 0.48)"),
                n.stroke(),
                n.restore(),
                ly(n, h.symbolId, A, N - Ca * 0.08, Ca, w),
                (n.fillStyle = w ? "#ffffff" : "rgba(255,255,255,0.16)"),
                n.beginPath(),
                n.arc(A, N + Ca * 0.56, Math.max(2, Ca * 0.14), 0, Math.PI * 2),
                n.fill(),
                w &&
                  ((n.fillStyle = of.accentHex),
                  n.beginPath(),
                  n.arc(A, N - Ca * 0.85, 2, 0, Math.PI * 2),
                  n.fill()));
            }
            for (let h of D.rings) {
              let A = 1 - h.life / h.maxLife;
              (n.save(),
                (n.strokeStyle = h.color),
                (n.globalAlpha = A * 0.85),
                (n.lineWidth = 2.4),
                n.beginPath(),
                n.arc(h.x, h.y, h.r, 0, Math.PI * 2),
                n.stroke(),
                n.restore());
            }
            for (let h of D.beams) {
              let A = 1 - h.life / h.maxLife;
              n.save();
              let N = n.createLinearGradient(h.x, h.y - 26, h.x, h.y + 34);
              (N.addColorStop(0, "#ffffff"),
                N.addColorStop(0.4, h.color),
                N.addColorStop(1, "rgba(255,255,255,0)"),
                (n.strokeStyle = N),
                (n.globalAlpha = A * 0.92),
                (n.lineWidth = 3.5),
                (n.lineCap = "round"),
                n.beginPath(),
                n.moveTo(h.x, h.y - 14),
                n.lineTo(h.x, h.y + 30),
                n.stroke(),
                n.restore());
            }
            let fl = Math.max(5.8, Math.min(9.5, b * 0.017, I * 0.032)),
              O = (h, A, N) => {
                (n.save(),
                  (n.fillStyle = "rgba(0, 0, 0, 0.45)"),
                  n.beginPath(),
                  n.ellipse(
                    h + 1.8,
                    A + 2.5,
                    N * 0.95,
                    N * 0.72,
                    0,
                    0,
                    Math.PI * 2,
                  ),
                  n.fill());
                let w = n.createRadialGradient(
                  h - N * 0.34,
                  A - N * 0.34,
                  N * 0.1,
                  h,
                  A,
                  N,
                );
                (w.addColorStop(0, "#ffffff"),
                  w.addColorStop(0.35, "#e2e8f0"),
                  w.addColorStop(0.75, "#64748b"),
                  w.addColorStop(1, "#1e293b"),
                  (n.fillStyle = w),
                  n.beginPath(),
                  n.arc(h, A, N, 0, Math.PI * 2),
                  n.fill(),
                  (n.strokeStyle = "rgba(255,255,255,0.55)"),
                  (n.lineWidth = 0.9),
                  n.stroke(),
                  n.restore());
              };
            if (D.balls.length === 0)
              for (let h = 0; h < Nl; h++)
                O(b * 0.935, I * (0.81 - h * 0.068), fl * 0.92);
            else
              for (let h of D.balls) {
                if (h.trail.length > 1) {
                  n.save();
                  for (let _ = 0; _ < h.trail.length; _++) {
                    let he = h.trail[_],
                      We = (_ + 1) / h.trail.length;
                    ((n.fillStyle = `rgba(253, 224, 71, ${We * 0.32})`),
                      n.beginPath(),
                      n.arc(
                        he.nx * b,
                        he.ny * I,
                        fl * We * 0.75,
                        0,
                        Math.PI * 2,
                      ),
                      n.fill());
                  }
                  n.restore();
                }
                let A = h.nx * b,
                  N = h.ny * I,
                  w = h.stage === "seated" ? fl * 0.8 : fl;
                O(A, N, w);
              }
            for (let h of D.sparks) {
              let A = 1 - h.life / h.maxLife;
              (n.save(),
                (n.globalAlpha = A),
                (n.fillStyle = h.color),
                n.beginPath(),
                n.arc(h.x, h.y, h.r * A, 0, Math.PI * 2),
                n.fill(),
                n.restore());
            }
            n.save();
            let X = n.createLinearGradient(0, 0, b * 0.7, I * 0.6);
            (X.addColorStop(0, "rgba(255, 255, 255, 0.065)"),
              X.addColorStop(0.45, "rgba(255, 255, 255, 0.015)"),
              X.addColorStop(0.5, "rgba(255, 255, 255, 0)"),
              (n.fillStyle = X),
              n.fillRect(0, 0, b, I),
              n.restore(),
              (L = window.requestAnimationFrame(vt)));
          };
        return (
          (L = window.requestAnimationFrame(vt)),
          () => {
            (window.cancelAnimationFrame(L),
              v && window.cancelAnimationFrame(v),
              ql.disconnect());
          }
        );
      }, []));
    let R = a === "BINGO_CELEBRATION" && o && o.wins.length > 0;
    return (0, Na.jsxs)("div", {
      ref: i,
      className:
        "relative flex-1 min-h-[168px] w-full rounded-xl sm:rounded-2xl overflow-hidden border border-amber-300/35 bg-[#091224] shadow-inner select-none",
      children: [
        (0, Na.jsx)("canvas", {
          ref: r,
          className: "absolute inset-0 block w-full h-full",
        }),
        R &&
          (0, Na.jsx)("div", {
            className:
              "pointer-events-none absolute inset-x-0 bottom-2.5 sm:bottom-4 flex justify-center px-2.5",
            children: (0, Na.jsxs)("div", {
              className:
                "animate-catch-banner rounded-xl sm:rounded-2xl bg-[#070d1c]/95 border-2 border-emerald-400/90 px-4 py-2 sm:px-5 sm:py-3 text-center shadow-[0_12px_36px_rgba(0,0,0,0.85),0_0_24px_rgba(16,185,129,0.35)]",
              children: [
                (0, Na.jsxs)("div", {
                  className:
                    "flex items-center justify-center gap-1.5 sm:gap-2 font-display font-black text-sm sm:text-lg text-white tracking-tight",
                  children: [
                    (0, Na.jsx)("span", {
                      className: "text-amber-300",
                      children:
                        o.wins.length > 1
                          ? "\xA1DOBLE BINGO!"
                          : `\xA1BINGO ${o.wins[0].multiplier}\xD7!`,
                    }),
                    (0, Na.jsxs)("span", {
                      className: "text-emerald-300 font-mono tabular-nums",
                      children: ["+", fmtAmt(e, o.totalPayout)],
                    }),
                    (0, Na.jsx)(La, { currency: e, size: 16 }),
                  ],
                }),
                (0, Na.jsxs)("div", {
                  className:
                    "text-[11px] sm:text-xs text-slate-300 mt-0.5 font-medium",
                  children: [
                    "Completaste 4 de",
                    " ",
                    (0, Na.jsx)("strong", {
                      className: "text-amber-200",
                      children: o.wins.map((m) => m.symbolName).join(" y "),
                    }),
                  ],
                }),
              ],
            }),
          }),
      ],
    });
  };
  var ag = React;
  var C = jsxRuntime,
    tg = [...El].reverse(),
    si = ({
      currency: e,
      totalBet: a,
      symbolBingos: t,
      history: l,
      stats: u,
      onTopUp: o,
      onResetAll: f,
    }) => {
      let [d, r] = (0, ag.useState)("prizes"),
        i = e === "oro",
        p = Object.values(t).reduce((x, c) => x + c, 0);
      return (0, C.jsxs)("div", {
        className:
          "flex flex-col h-full rounded-2xl bg-[#0c1222]/92 border border-white/10 backdrop-blur-md overflow-hidden shadow-2xl",
        children: [
          (0, C.jsx)("div", {
            className: "p-2 border-b border-white/10 bg-[#080d1a]/75",
            children: (0, C.jsxs)("div", {
              className:
                "grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-black/40 border border-white/5",
              children: [
                (0, C.jsxs)("button", {
                  type: "button",
                  onClick: () => r("prizes"),
                  className: `flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold tracking-wide transition-all cursor-pointer ${d === "prizes" ? (i ? "bg-gradient-to-b from-amber-400/25 to-amber-500/10 text-amber-200 border border-amber-400/35 shadow-sm" : "bg-gradient-to-b from-sky-400/25 to-sky-500/10 text-sky-200 border border-sky-400/35 shadow-sm") : "text-slate-400 hover:text-slate-200 border border-transparent"}`,
                  children: [
                    (0, C.jsx)(Ol, { className: "w-3.5 h-3.5" }),
                    (0, C.jsx)("span", { children: "Premios" }),
                    p > 0 &&
                      (0, C.jsxs)("span", {
                        className: "ml-0.5 text-[10px] font-mono opacity-80",
                        children: ["(", p, ")"],
                      }),
                  ],
                }),
                (0, C.jsxs)("button", {
                  type: "button",
                  onClick: () => r("history"),
                  className: `flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold tracking-wide transition-all cursor-pointer ${d === "history" ? (i ? "bg-gradient-to-b from-amber-400/25 to-amber-500/10 text-amber-200 border border-amber-400/35 shadow-sm" : "bg-gradient-to-b from-sky-400/25 to-sky-500/10 text-sky-200 border border-sky-400/35 shadow-sm") : "text-slate-400 hover:text-slate-200 border border-transparent"}`,
                  children: [
                    (0, C.jsx)(Xo, { className: "w-3.5 h-3.5" }),
                    (0, C.jsx)("span", { children: "Historial" }),
                    l.length > 0 &&
                      (0, C.jsxs)("span", {
                        className: "ml-0.5 text-[10px] font-mono opacity-80",
                        children: ["(", l.length, ")"],
                      }),
                  ],
                }),
              ],
            }),
          }),
          d === "prizes"
            ? (0, C.jsxs)("div", {
                className:
                  "flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar",
                children: [
                  (0, C.jsxs)("div", {
                    className: "flex items-center justify-between px-1 pb-1",
                    children: [
                      (0, C.jsx)("span", {
                        className:
                          "text-[11px] font-semibold uppercase tracking-wider text-slate-400",
                        children: "Tabla de Pagos (4 iguales)",
                      }),
                      (0, C.jsxs)("span", {
                        className: "text-[11px] font-mono text-slate-400",
                        children: [
                          "Apuesta: ",
                          (0, C.jsx)("strong", {
                            className: "text-slate-200",
                            children: fmtAmt(e, a),
                          }),
                        ],
                      }),
                    ],
                  }),
                  tg.map((x) => {
                    let c = Vh(x.id, [], a, e),
                      g = t[x.id] ?? 0,
                      S = x.id === "siete_oro";
                    return (0, C.jsxs)(
                      "div",
                      {
                        className: `flex items-center gap-3 p-2.5 rounded-xl border transition-colors ${S ? "bg-gradient-to-r from-amber-500/18 via-amber-400/6 to-transparent border-amber-400/40" : "bg-white/[0.03] border-white/[0.07] hover:border-white/15"}`,
                        children: [
                          (0, C.jsxs)("div", {
                            className:
                              "relative flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center border border-white/10",
                            style: {
                              background: `radial-gradient(circle at 50% 35%, ${x.accentHex}2a, rgba(9,13,26,0.92))`,
                            },
                            children: [
                              (0, C.jsx)(zl, {
                                symbolId: x.id,
                                className: "w-8 h-8 drop-shadow",
                              }),
                              g > 0 &&
                                (0, C.jsxs)("span", {
                                  className:
                                    "absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-md bg-slate-900 border border-amber-300/40 text-[10px] font-mono font-bold text-amber-200 flex items-center justify-center",
                                  children: ["\xD7", g],
                                }),
                            ],
                          }),
                          (0, C.jsxs)("div", {
                            className: "min-w-0 flex-1",
                            children: [
                              (0, C.jsxs)("div", {
                                className:
                                  "flex items-center justify-between gap-2",
                                children: [
                                  (0, C.jsx)("span", {
                                    className:
                                      "text-sm font-bold text-white truncate",
                                    children: x.name,
                                  }),
                                  (0, C.jsxs)("span", {
                                    className: `text-xs font-mono font-extrabold px-1.5 py-0.5 rounded-md bg-black/45 border border-white/10 ${x.textClass}`,
                                    children: [multOf(e, x.id), "\xD7"],
                                  }),
                                ],
                              }),
                              (0, C.jsxs)("div", {
                                className:
                                  "flex items-center justify-between gap-2 mt-1",
                                children: [
                                  (0, C.jsx)("span", {
                                    className: "text-[11px] text-slate-400",
                                    children: "Completa 4 casillas",
                                  }),
                                  (0, C.jsxs)("span", {
                                    className:
                                      "inline-flex items-center gap-1 text-xs font-mono font-bold text-emerald-300 tabular-nums",
                                    children: [
                                      (0, C.jsxs)("span", {
                                        children: ["+", fmtAmt(e, c)],
                                      }),
                                      (0, C.jsx)(La, { currency: e, size: 13 }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      },
                      x.id,
                    );
                  }),
                ],
              })
            : (0, C.jsxs)("div", {
                className: "flex-1 flex flex-col min-h-0",
                children: [
                  (0, C.jsxs)("div", {
                    className:
                      "grid grid-cols-3 gap-2 p-3 border-b border-white/10 bg-black/20",
                    children: [
                      (0, C.jsxs)("div", {
                        className:
                          "rounded-xl bg-white/[0.03] border border-white/[0.06] px-2.5 py-2 text-center",
                        children: [
                          (0, C.jsx)("div", {
                            className:
                              "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
                            children: "Rondas",
                          }),
                          (0, C.jsx)("div", {
                            className:
                              "text-sm font-mono font-bold text-white mt-0.5 tabular-nums",
                            children: u.totalRounds,
                          }),
                        ],
                      }),
                      (0, C.jsxs)("div", {
                        className:
                          "rounded-xl bg-white/[0.03] border border-white/[0.06] px-2.5 py-2 text-center",
                        children: [
                          (0, C.jsx)("div", {
                            className:
                              "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
                            children: "Bingos",
                          }),
                          (0, C.jsx)("div", {
                            className:
                              "text-sm font-mono font-bold text-emerald-300 mt-0.5 tabular-nums",
                            children: u.totalBingos,
                          }),
                        ],
                      }),
                      (0, C.jsxs)("div", {
                        className:
                          "rounded-xl bg-white/[0.03] border border-white/[0.06] px-2.5 py-2 text-center",
                        children: [
                          (0, C.jsx)("div", {
                            className:
                              "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
                            children: "Mayor \xD7",
                          }),
                          (0, C.jsx)("div", {
                            className:
                              "text-sm font-mono font-bold text-amber-300 mt-0.5 tabular-nums",
                            children:
                              u.biggestMultiplier > 0
                                ? `${u.biggestMultiplier}\xD7`
                                : "\u2014",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, C.jsx)("div", {
                    className:
                      "flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar",
                    children:
                      l.length === 0
                        ? (0, C.jsxs)("div", {
                            className:
                              "h-full min-h-[200px] flex flex-col items-center justify-center text-center px-4 text-slate-400",
                            children: [
                              (0, C.jsx)(ul, {
                                className: "w-7 h-7 text-slate-500 mb-2",
                              }),
                              (0, C.jsx)("p", {
                                className:
                                  "text-xs font-semibold text-slate-300",
                                children: "Sin rondas registradas",
                              }),
                              (0, C.jsx)("p", {
                                className: "text-[11px] text-slate-500 mt-1",
                                children:
                                  "Pulsa Iniciar para lanzar las 4 bolitas de acero y llenar el tablero LED.",
                              }),
                            ],
                          })
                        : l.map((x) => {
                            let c = x.wins.length > 0;
                            return (0, C.jsxs)(
                              "div",
                              {
                                className: `px-2.5 py-2 rounded-xl border ${c ? "bg-emerald-500/[0.09] border-emerald-400/30" : "bg-white/[0.025] border-white/[0.06]"}`,
                                children: [
                                  (0, C.jsxs)("div", {
                                    className:
                                      "flex items-center justify-between gap-2",
                                    children: [
                                      (0, C.jsx)("div", {
                                        className: "flex items-center gap-1",
                                        children: x.landedSymbols.map((g, S) =>
                                          (0, C.jsx)(
                                            "span",
                                            {
                                              className:
                                                "w-6 h-6 rounded-md bg-black/45 border border-white/10 flex items-center justify-center",
                                              children: (0, C.jsx)(zl, {
                                                symbolId: g,
                                                className: "w-4 h-4",
                                              }),
                                            },
                                            `${x.id}-${S}`,
                                          ),
                                        ),
                                      }),
                                      c
                                        ? (0, C.jsxs)("span", {
                                            className:
                                              "inline-flex items-center gap-1 text-xs font-mono font-extrabold text-emerald-300 tabular-nums",
                                            children: [
                                              "+",
                                              fmtAmt(x.currency, x.totalPayout),
                                              (0, C.jsx)(La, {
                                                currency: x.currency,
                                                size: 12,
                                              }),
                                            ],
                                          })
                                        : (0, C.jsxs)("span", {
                                            className:
                                              "inline-flex items-center gap-1 text-xs font-mono font-semibold text-slate-400 tabular-nums",
                                            children: [
                                              "-",
                                              fmtAmt(x.currency, x.bet),
                                              (0, C.jsx)(La, {
                                                currency: x.currency,
                                                size: 12,
                                              }),
                                            ],
                                          }),
                                    ],
                                  }),
                                  (0, C.jsxs)("div", {
                                    className:
                                      "flex items-center justify-between text-[10px] text-slate-400 mt-1.5",
                                    children: [
                                      (0, C.jsx)("span", {
                                        className: c
                                          ? "text-amber-300 font-bold"
                                          : "",
                                        children: c
                                          ? `\xA1BINGO! ${x.wins.map((g) => `${g.symbolName} ${g.multiplier}\xD7`).join(" + ")}`
                                          : "Progreso acumulado en tablero",
                                      }),
                                      (0, C.jsxs)("span", {
                                        className: "font-mono",
                                        children: [
                                          "Aumento ",
                                          x.aumento,
                                          "\xD7",
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              x.id,
                            );
                          }),
                  }),
                  (0, C.jsxs)("div", {
                    className:
                      "px-3 py-2.5 border-t border-white/10 bg-[#080d1a]/80 flex items-center justify-between gap-2",
                    children: [
                      (0, C.jsx)("button", {
                        type: "button",
                        onClick: o,
                        className: `text-xs font-semibold transition-colors cursor-pointer ${i ? "text-amber-300/90 hover:text-amber-200" : "text-sky-300/90 hover:text-sky-200"}`,
                        children: "Ir a la Caja",
                      }),
                      (0, C.jsxs)("button", {
                        type: "button",
                        onClick: f,
                        className:
                          "inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-rose-300 transition-colors cursor-pointer",
                        children: [
                          (0, C.jsx)(Qo, { className: "w-3.5 h-3.5" }),
                          (0, C.jsx)("span", { children: "Borrar historial" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
        ],
      });
    },
    lg = ({ open: e, onClose: a }) =>
      e
        ? (0, C.jsx)("div", {
            className:
              "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": "C\xF3mo se juega Bingo Taiwan\xE9s",
            onClick: a,
            children: (0, C.jsxs)("div", {
              className:
                "w-full max-w-xl max-h-[88vh] flex flex-col rounded-2xl bg-[#0d1426] border border-amber-400/30 shadow-2xl overflow-hidden",
              onClick: (t) => t.stopPropagation(),
              children: [
                (0, C.jsxs)("div", {
                  className:
                    "flex items-center justify-between px-5 py-4 border-b border-white/10 bg-[#090e1c]",
                  children: [
                    (0, C.jsxs)("div", {
                      children: [
                        (0, C.jsx)("h2", {
                          className:
                            "text-lg font-display font-extrabold text-white tracking-tight",
                          children: "C\xF3mo jugar a Bingo Taiwan\xE9s",
                        }),
                        (0, C.jsx)("p", {
                          className: "text-xs text-slate-400 mt-0.5",
                          children:
                            "Lanza las 4 bolitas de acero, ilumina 4 casillas iguales y cobra tu \xA1BINGO!",
                        }),
                      ],
                    }),
                    (0, C.jsx)("button", {
                      type: "button",
                      onClick: a,
                      "aria-label": "Cerrar gu\xEDa",
                      className:
                        "w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer",
                      children: (0, C.jsx)(kl, { className: "w-4 h-4" }),
                    }),
                  ],
                }),
                (0, C.jsxs)("div", {
                  className: "overflow-y-auto p-5 space-y-5 custom-scrollbar",
                  children: [
                    (0, C.jsxs)("div", {
                      className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
                      children: [
                        (0, C.jsxs)("div", {
                          className:
                            "rounded-xl bg-white/[0.03] border border-white/10 p-3",
                          children: [
                            (0, C.jsx)("div", {
                              className:
                                "text-xs font-bold text-amber-300 mb-1",
                              children: "1. Elige Aumento",
                            }),
                            (0, C.jsxs)("p", {
                              className:
                                "text-xs text-slate-300 leading-relaxed",
                              children: [
                                "Pulsa ",
                                (0, C.jsx)("strong", {
                                  children: "Aumentar Apuesta",
                                }),
                                " para multiplicar tu jugada de",
                                " ",
                                (0, C.jsx)("strong", { children: "1\xD7" }),
                                " hasta ",
                                (0, C.jsx)("strong", { children: "5\xD7" }),
                                " antes o durante la partida.",
                              ],
                            }),
                          ],
                        }),
                        (0, C.jsxs)("div", {
                          className:
                            "rounded-xl bg-white/[0.03] border border-white/10 p-3",
                          children: [
                            (0, C.jsx)("div", {
                              className:
                                "text-xs font-bold text-amber-300 mb-1",
                              children: "2. Lanza 4 Bolitas",
                            }),
                            (0, C.jsxs)("p", {
                              className:
                                "text-xs text-slate-300 leading-relaxed",
                              children: [
                                "Presiona ",
                                (0, C.jsx)("strong", { children: "Iniciar" }),
                                " o ",
                                (0, C.jsx)("strong", { children: "Espacio" }),
                                ". Las 4 bolitas rebotan y encienden cada s\xEDmbolo donde caen en el tablero LED.",
                              ],
                            }),
                          ],
                        }),
                        (0, C.jsxs)("div", {
                          className:
                            "rounded-xl bg-white/[0.03] border border-white/10 p-3",
                          children: [
                            (0, C.jsx)("div", {
                              className:
                                "text-xs font-bold text-amber-300 mb-1",
                              children: "3. \xA1BINGO 4/4!",
                            }),
                            (0, C.jsxs)("p", {
                              className:
                                "text-xs text-slate-300 leading-relaxed",
                              children: [
                                "Las casillas se acumulan entre rondas. Al completar ",
                                (0, C.jsx)("strong", { children: "4 iguales" }),
                                " ",
                                "cobras el premio y empieza un tablero nuevo.",
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, C.jsxs)("div", {
                      children: [
                        (0, C.jsx)("h3", {
                          className:
                            "text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5",
                          children: "S\xEDmbolos y multiplicadores del tablero",
                        }),
                        (0, C.jsx)("div", {
                          className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
                          children: tg.map((t) =>
                            (0, C.jsxs)(
                              "div",
                              {
                                className:
                                  "flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08]",
                                children: [
                                  (0, C.jsx)("div", {
                                    className:
                                      "w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10",
                                    style: {
                                      background: `radial-gradient(circle at 50% 35%, ${t.accentHex}30, rgba(9,13,26,0.92))`,
                                    },
                                    children: (0, C.jsx)(zl, {
                                      symbolId: t.id,
                                      className: "w-8 h-8",
                                    }),
                                  }),
                                  (0, C.jsxs)("div", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                      (0, C.jsxs)("div", {
                                        className:
                                          "flex items-center justify-between gap-2",
                                        children: [
                                          (0, C.jsx)("span", {
                                            className:
                                              "text-sm font-bold text-white truncate",
                                            children: t.name,
                                          }),
                                          (0, C.jsxs)("span", {
                                            className: `text-xs font-mono font-extrabold ${t.textClass}`,
                                            children: [
                                              "Paga ",
                                              multOf(e, t.id),
                                              "\xD7",
                                            ],
                                          }),
                                        ],
                                      }),
                                      (0, C.jsxs)("p", {
                                        className:
                                          "text-[11px] text-slate-400 mt-0.5",
                                        children: [
                                          "Completa 4 bolitas en ",
                                          t.name,
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              t.id,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
                (0, C.jsx)("div", {
                  className:
                    "px-5 py-3.5 border-t border-white/10 bg-[#090e1c] flex justify-end",
                  children: (0, C.jsx)("button", {
                    type: "button",
                    onClick: a,
                    className:
                      "px-5 py-2 rounded-xl bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/20 hover:brightness-105 transition cursor-pointer",
                    children: "\xA1Listo, a jugar!",
                  }),
                }),
              ],
            }),
          })
        : null;
  var Jd = React;
  var H = jsxRuntime,
    Kd = 12,
    ug = ({
      currency: e,
      totalBet: a,
      aumento: t,
      ballsDropped: l,
      phase: u,
      board: o,
      lastScoredSymbol: f,
      winningSymbols: d,
    }) => {
      let [r, i] = (0, Jd.useState)(0);
      return (
        (0, Jd.useEffect)(() => {
          let p =
              u === "BINGO_CELEBRATION" ? 95 : u === "LAUNCHING" ? 190 : 420,
            x = window.setInterval(() => {
              i((c) => (c + 1) % Kd);
            }, p);
          return () => window.clearInterval(x);
        }, [u]),
        (0, H.jsxs)("div", {
          className: "space-y-1.5 sm:space-y-2 shrink-0",
          children: [
            (0, H.jsxs)("div", {
              className:
                "grid grid-cols-3 gap-1.5 rounded-xl bg-[#070b14] border border-amber-400/35 px-2 py-1.5 shadow-inner",
              children: [
                (0, H.jsxs)("div", {
                  className: "text-center leading-tight",
                  children: [
                    (0, H.jsx)("div", {
                      className:
                        "text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-rose-300/85",
                      children: "Apuesta",
                    }),
                    (0, H.jsxs)("div", {
                      className:
                        "mt-0.5 flex items-center justify-center gap-1 font-mono font-extrabold text-xs sm:text-base text-rose-400 tabular-nums",
                      children: [
                        (0, H.jsx)("span", { children: fmtAmt(e, a) }),
                        (0, H.jsx)(La, { currency: e, size: 13 }),
                      ],
                    }),
                  ],
                }),
                (0, H.jsxs)("div", {
                  className:
                    "text-center leading-tight border-x border-white/10",
                  children: [
                    (0, H.jsx)("div", {
                      className:
                        "text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-slate-400",
                      children: "Bolitas",
                    }),
                    (0, H.jsxs)("div", {
                      className:
                        "mt-0.5 font-mono font-extrabold text-xs sm:text-base text-white tabular-nums",
                      children: [
                        (0, H.jsx)("span", {
                          className: l > 0 ? "text-amber-300" : "text-white",
                          children: l,
                        }),
                        (0, H.jsx)("span", {
                          className: "text-slate-500 mx-0.5",
                          children: "/",
                        }),
                        (0, H.jsx)("span", { children: Nl }),
                      ],
                    }),
                  ],
                }),
                (0, H.jsxs)("div", {
                  className: "text-center leading-tight",
                  children: [
                    (0, H.jsx)("div", {
                      className:
                        "text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-emerald-300/85",
                      children: "Aumento",
                    }),
                    (0, H.jsxs)("div", {
                      className:
                        "mt-0.5 font-mono font-extrabold text-xs sm:text-base text-emerald-300 tabular-nums",
                      children: [t, "\xD7"],
                    }),
                  ],
                }),
              ],
            }),
            (0, H.jsxs)("div", {
              className:
                "rounded-xl sm:rounded-2xl bg-gradient-to-b from-[#0b1931] via-[#091529] to-[#071122] border border-amber-400/30 px-2 sm:px-2.5 py-1.5 sm:py-2 shadow-inner",
              children: [
                (0, H.jsx)("div", {
                  className: "flex items-center justify-between px-1.5 pb-1.5",
                  "aria-hidden": "true",
                  children: Array.from({ length: Kd }).map((p, x) => {
                    let c =
                      u === "BINGO_CELEBRATION"
                        ? (x + r) % 2 === 0
                        : x % 3 === r % 3;
                    return (0, H.jsx)(
                      "span",
                      {
                        className: `w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-150 ${c ? "bg-amber-300 shadow-[0_0_8px_#fde047,0_0_12px_#f59e0b] scale-110" : "bg-amber-950/80 border border-amber-500/20"}`,
                      },
                      `top-bulb-${x}`,
                    );
                  }),
                }),
                (0, H.jsx)("div", {
                  className: "grid grid-cols-2 gap-1.5",
                  children: El.map((p) => {
                    let x = o.counts[p.id] ?? 0,
                      c = d.includes(p.id) || x >= Ve,
                      g = !c && x === Ve - 1,
                      S = p.id === "siete_oro",
                      M = f === p.id,
                      R = Xh(p.id, o.hitBets[p.id] ?? [], a);
                    return (0, H.jsxs)(
                      "div",
                      {
                        className: `relative flex flex-col xl:flex-row xl:items-center justify-between gap-1 sm:gap-1.5 px-2 py-1.5 rounded-lg sm:rounded-xl border transition-all duration-200 ${c ? "bg-gradient-to-r from-amber-500/28 via-yellow-500/18 to-amber-500/15 border-amber-300 animate-bingo-row-win" : g ? "bg-gradient-to-r from-amber-500/16 via-slate-900/75 to-amber-500/10 border-amber-400/70 animate-bingo-near" : S ? "bg-gradient-to-r from-indigo-950/90 via-[#12163b]/90 to-amber-950/35 border-amber-400/45" : "bg-[#0c1a30]/85 border-white/[0.08]"}`,
                        children: [
                          (0, H.jsx)("div", {
                            className:
                              "flex items-center justify-between gap-1.5 min-w-0",
                            children: (0, H.jsxs)("div", {
                              className: "flex items-center gap-1.5 min-w-0",
                              children: [
                                (0, H.jsx)("div", {
                                  className: `w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center flex-shrink-0 border transition-transform duration-200 ${M ? "scale-110" : "scale-100"} ${c ? "bg-amber-400/25 border-amber-200" : "bg-black/45 border-white/10"}`,
                                  children: (0, H.jsx)(zl, {
                                    symbolId: p.id,
                                    className:
                                      "w-4.5 h-4.5 sm:w-5.5 sm:h-5.5 drop-shadow",
                                  }),
                                }),
                                (0, H.jsxs)("div", {
                                  className: "min-w-0 leading-tight",
                                  children: [
                                    (0, H.jsxs)("div", {
                                      className: "flex items-center gap-1",
                                      children: [
                                        (0, H.jsx)("span", {
                                          className:
                                            "text-[11px] sm:text-xs font-extrabold text-white truncate",
                                          children: p.name,
                                        }),
                                        g &&
                                          (0, H.jsx)("span", {
                                            className:
                                              "text-[9px] font-mono font-black text-amber-300 shrink-0",
                                            children: "\xA1A 1!",
                                          }),
                                        c &&
                                          (0, H.jsx)("span", {
                                            className:
                                              "text-[9px] font-mono font-black text-amber-200 shrink-0",
                                            children: "\xA1BINGO!",
                                          }),
                                      ],
                                    }),
                                    (0, H.jsxs)("div", {
                                      className:
                                        "flex items-center gap-1 text-[10px] font-semibold",
                                      children: [
                                        (0, H.jsxs)("span", {
                                          className: p.textClass,
                                          children: [multOf(e, p.id), "\xD7"],
                                        }),
                                        (0, H.jsx)("span", {
                                          className: "text-slate-600",
                                          "aria-hidden": "true",
                                          children: "\xB7",
                                        }),
                                        (0, H.jsxs)("span", {
                                          className:
                                            "font-mono text-slate-300 tabular-nums truncate",
                                          children: ["+", fmtAmt(e, R)],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          }),
                          (0, H.jsx)("div", {
                            className:
                              "grid grid-cols-4 gap-1 xl:w-[116px] shrink-0",
                            children: Array.from({ length: Ve }).map((m, s) => {
                              let n = s < x,
                                L = n && M && s === x - 1;
                              return (0, H.jsx)(
                                "div",
                                {
                                  className: `h-5 sm:h-6 xl:h-7 rounded-md flex items-center justify-center border transition-all duration-200 ${n ? (c ? "bg-gradient-to-b from-amber-200 via-yellow-300 to-amber-500 border-white shadow-[0_0_10px_rgba(253,224,71,0.85)]" : "bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 border-amber-100/80 shadow-[0_0_8px_rgba(251,191,36,0.5)]") : g && s === Ve - 1 ? "bg-amber-400/12 border-amber-300/70" : "bg-[#070f1d] border-white/10"} ${L ? "animate-bingo-slot" : ""}`,
                                  children: n
                                    ? (0, H.jsx)(zl, {
                                        symbolId: p.id,
                                        className:
                                          "w-4 h-4 sm:w-4.5 sm:h-4.5 drop-shadow-sm",
                                      })
                                    : (0, H.jsx)("span", {
                                        className: `w-1.5 h-1.5 rounded-full ${g && s === Ve - 1 ? "bg-amber-300" : "bg-slate-600/75"}`,
                                      }),
                                },
                                `${p.id}-slot-${s}`,
                              );
                            }),
                          }),
                        ],
                      },
                      p.id,
                    );
                  }),
                }),
                (0, H.jsx)("div", {
                  className: "flex items-center justify-between px-1.5 pt-1.5",
                  "aria-hidden": "true",
                  children: Array.from({ length: Kd }).map((p, x) => {
                    let c =
                      u === "BINGO_CELEBRATION"
                        ? (x + r + 1) % 2 === 0
                        : (Kd - 1 - x) % 3 === r % 3;
                    return (0, H.jsx)(
                      "span",
                      {
                        className: `w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full transition-all duration-150 ${c ? "bg-rose-400 shadow-[0_0_8px_#fb7185,0_0_12px_#e11d48] scale-110" : "bg-rose-950/80 border border-rose-500/20"}`,
                      },
                      `bot-bulb-${x}`,
                    );
                  }),
                }),
              ],
            }),
          ],
        })
      );
    };
  var Wd = React,
    fg = jsxRuntime,
    og = ({ burstKey: e, currency: a, intensity: t }) => {
      let l = (0, Wd.useRef)(null);
      return (
        (0, Wd.useEffect)(() => {
          if (
            e === 0 ||
            (typeof window < "u" &&
              window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          )
            return;
          let u = l.current;
          if (!u) return;
          let o = u.getContext("2d");
          if (!o) return;
          let f = () => {
            ((u.width = window.innerWidth), (u.height = window.innerHeight));
          };
          (f(), window.addEventListener("resize", f));
          let d = t === "jackpot" ? 92 : t === "big" ? 52 : 24,
            r = window.innerWidth * 0.44,
            i = window.innerHeight * 0.42,
            p = [];
          for (let M = 0; M < d; M++) {
            let R = -Math.PI / 2 + (Math.random() - 0.5) * 1.65,
              m = 6 + Math.random() * (t === "jackpot" ? 12 : 8.5);
            p.push({
              x: r + (Math.random() - 0.5) * 180,
              y: i + (Math.random() - 0.5) * 40,
              vx: Math.cos(R) * m,
              vy: Math.sin(R) * m - 1.8,
              size: 6 + Math.random() * 8,
              spin: Math.random() * Math.PI * 2,
              vspin: 0.14 + Math.random() * 0.18,
              tilt: (Math.random() - 0.5) * 0.7,
              alpha: 1,
              kind:
                Math.random() < 0.28 ? "spark" : a === "oro" ? "coin" : "gem",
            });
          }
          let x = 0,
            c = performance.now(),
            g = t === "jackpot" ? 3200 : 2e3,
            S = (M) => {
              let R = M - c;
              o.clearRect(0, 0, u.width, u.height);
              let m = 0;
              for (let s of p)
                if (
                  ((s.vy += 0.3),
                  (s.x += s.vx),
                  (s.y += s.vy),
                  (s.spin += s.vspin),
                  R > g - 500 &&
                    (s.alpha = Math.max(0, 1 - (R - (g - 500)) / 500)),
                  s.y < u.height + 30 && s.alpha > 0.02)
                ) {
                  if (
                    (m++,
                    o.save(),
                    (o.globalAlpha = s.alpha),
                    o.translate(s.x, s.y),
                    o.rotate(s.tilt),
                    s.kind === "spark")
                  )
                    ((o.fillStyle = a === "oro" ? "#fef08a" : "#bae6fd"),
                      o.beginPath(),
                      o.arc(0, 0, s.size * 0.35, 0, Math.PI * 2),
                      o.fill());
                  else if (s.kind === "coin") {
                    let n = Math.max(0.2, Math.abs(Math.cos(s.spin)));
                    o.scale(n, 1);
                    let L = o.createRadialGradient(-2, -2, 1, 0, 0, s.size);
                    (L.addColorStop(0, "#fffbeb"),
                      L.addColorStop(0.45, "#facc15"),
                      L.addColorStop(1, "#92400e"),
                      o.beginPath(),
                      o.arc(0, 0, s.size, 0, Math.PI * 2),
                      (o.fillStyle = L),
                      o.fill(),
                      (o.strokeStyle = "#fef08a"),
                      (o.lineWidth = 1.2),
                      o.stroke());
                  } else {
                    let n = Math.max(0.28, Math.abs(Math.cos(s.spin)));
                    o.scale(n, 1);
                    let L = o.createLinearGradient(
                      -s.size,
                      -s.size,
                      s.size,
                      s.size,
                    );
                    (L.addColorStop(0, "#f0f9ff"),
                      L.addColorStop(0.5, "#38bdf8"),
                      L.addColorStop(1, "#1d4ed8"),
                      o.beginPath(),
                      o.moveTo(0, -s.size),
                      o.lineTo(s.size * 0.85, 0),
                      o.lineTo(0, s.size),
                      o.lineTo(-s.size * 0.85, 0),
                      o.closePath(),
                      (o.fillStyle = L),
                      o.fill(),
                      (o.strokeStyle = "#e0f2fe"),
                      (o.lineWidth = 1.2),
                      o.stroke());
                  }
                  o.restore();
                }
              m > 0 && R < g + 300
                ? (x = requestAnimationFrame(S))
                : o.clearRect(0, 0, u.width, u.height);
            };
          return (
            (x = requestAnimationFrame(S)),
            () => {
              (cancelAnimationFrame(x),
                window.removeEventListener("resize", f));
            }
          );
        }, [e, a, t]),
        e === 0
          ? null
          : (0, fg.jsx)("canvas", {
              ref: l,
              className: "pointer-events-none fixed inset-0 z-50",
              "aria-hidden": "true",
            })
      );
    };
  var B = jsxRuntime,
    ii = 10;
  export function BingoTaiwanesGame(props: BingoTaiwanesGameProps) {
    let latestRef = React.useRef(props);
    latestRef.current = props;
    let pendingStartRef = React.useRef(false);
    let balanceOf = (cur) => (cur === "oro" ? latestRef.current.user.coins : latestRef.current.user.balance);
    let [e, a] = (0, Y.useState)(() => jh()),
      [t, l] = (0, Y.useState)("IDLE"),
      [u, o] = (0, Y.useState)(0),
      [f, d] = (0, Y.useState)(null),
      [r, i] = (0, Y.useState)([]),
      [p, x] = (0, Y.useState)(null),
      [c, g] = (0, Y.useState)(null),
      [S, M] = (0, Y.useState)(!1),
      [R, m] = (0, Y.useState)(0),
      [s, n] = (0, Y.useState)(!1),
      [L, v] = (0, Y.useState)(!1),
      [E, b] = (0, Y.useState)(0),
      [I, ae] = (0, Y.useState)("small"),
      k = (0, Y.useRef)(e);
    k.current = e;
    let Je = (0, Y.useRef)(t);
    Je.current = t;
    let ol = (0, Y.useRef)(0),
      tf = (0, Y.useRef)(0),
      ql = (0, Y.useRef)(null),
      ya = (0, Y.useRef)(!1),
      vt = (0, Y.useRef)(0),
      _e = (0, Y.useRef)(null),
      me = e.currency === "oro",
      Sa = balanceOf(e.currency),
      we = e.baseBet * e.aumento,
      D = t === "LAUNCHING",
      Va = Sa >= we;
    (0, Y.useEffect)(() => {
      (qe.setEnabled(e.soundEnabled), Qh(e));
    }, [e]);
    let De = (0, Y.useCallback)(() => {
      ((ya.current = !1),
        (vt.current = 0),
        M(!1),
        m(0),
        _e.current !== null &&
          (window.clearTimeout(_e.current), (_e.current = null)));
    }, []);
    (0, Y.useEffect)(
      () => () => {
        _e.current !== null && window.clearTimeout(_e.current);
      },
      [],
    );
    let Xe = (0, Y.useCallback)(() => {
        let O = k.current,
          X = O.baseBet * O.aumento,
          cur = O.currency;
        if (pendingStartRef.current || balanceOf(cur) < X) return (De(), !1);
        let A = Object.values(O.board.counts).some((_) => _ >= Ve)
            ? af()
            : {
                counts: { ...O.board.counts },
                hitBets: {
                  cereza: [...O.board.hitBets.cereza],
                  naranja: [...O.board.hitBets.naranja],
                  sandia: [...O.board.hitBets.sandia],
                  campana: [...O.board.hitBets.campana],
                  estrella: [...O.board.hitBets.estrella],
                  siete_oro: [...O.board.hitBets.siete_oro],
                },
              },
          N = gatePockets(A.counts, cur);
        pendingStartRef.current = true;
        latestRef.current
          .onStartRound({
            betKind: cur === "oro" ? "coins" : "cash",
            stakeAmount: X,
            summary: `Bingo Taiwan\u00e9s \u00b7 ${fmtAmt(cur, X)}`,
          })
          .then((roundId) => {
            pendingStartRef.current = false;
            if (!roundId) return (De(), undefined);
            ol.current += 1;
            let w = ol.current;
            ql.current = {
              volleyId: w,
              roundId,
              bet: X,
              aumento: O.aumento,
              currency: cur,
              landedSymbols: [],
              boardSnapshot: A,
              completedInVolley: new Set(),
            };
            i([]);
            d(null);
            o(0);
            l("LAUNCHING");
            a((_) => ({
              ..._,
              board: A,
              stats: { ..._.stats, totalWagered: _.stats.totalWagered + X },
            }));
            x({ volleyId: w, bet: X, aumento: O.aumento, pockets: N });
          })
          .catch((err) => {
            pendingStartRef.current = false;
            De();
            latestRef.current.onToast(err instanceof Error ? err.message : "No se pudo iniciar la jugada.");
          });
        return !0;
      }, [De]),
      Ua = (0, Y.useCallback)(() => {
        if (Je.current !== "LAUNCHING") {
          if (ya.current) {
            De();
            return;
          }
          balanceOf(k.current.currency) <
            k.current.baseBet * k.current.aumento || (qe.playSelect(660), Xe());
        }
      }, [Xe, De]),
      zu = (0, Y.useCallback)((O, X) => {
        let h = ql.current;
        if (!h) return;
        let A = X.symbolId;
        h.landedSymbols.push(A);
        let N = h.boardSnapshot.counts[A] ?? 0,
          w = Math.min(Ve, N + 1);
        ((h.boardSnapshot.counts[A] = w),
          h.boardSnapshot.hitBets[A].length < Ve &&
            h.boardSnapshot.hitBets[A].push(h.bet),
          N < Ve && w >= Ve && h.completedInVolley.add(A),
          qe.playPocketScore(w, A === "siete_oro"),
          o(O + 1),
          d(A));
        let _ = {
          counts: { ...h.boardSnapshot.counts },
          hitBets: {
            cereza: [...h.boardSnapshot.hitBets.cereza],
            naranja: [...h.boardSnapshot.hitBets.naranja],
            sandia: [...h.boardSnapshot.hitBets.sandia],
            campana: [...h.boardSnapshot.hitBets.campana],
            estrella: [...h.boardSnapshot.hitBets.estrella],
            siete_oro: [...h.boardSnapshot.hitBets.siete_oro],
          },
        };
        a((he) => ({ ...he, board: _ }));
      }, []),
      $d = (0, Y.useCallback)(
        (O) => {
          if (tf.current === O) return;
          tf.current = O;
          let X = ql.current;
          if (!X || X.volleyId !== O) return;
          let h = Array.from(X.completedInVolley).map((w) => {
              let _ = Ul[w],
                he = Vh(w, X.boardSnapshot.hitBets[w], X.bet, X.currency);
              return {
                symbolId: w,
                symbolName: _.name,
                multiplier: multOf(X.currency, w),
                payout: he,
              };
            }),
            A = Yh({
              currency: X.currency,
              bet: X.bet,
              aumento: X.aumento,
              landedSymbols: [...X.landedSymbols],
              wins: h,
            });
          g(A);
          {
            let won = A.totalPayout > 0;
            latestRef.current
              .onSettleRound({
                roundId: X.roundId,
                betKind: X.currency === "oro" ? "coins" : "cash",
                stakeAmount: X.bet,
                outcome: won ? "won" : "lost",
                multiplierBps: won ? Math.round((A.totalPayout / X.bet) * 100) : 0,
                payoutAmount: A.totalPayout,
                coinReward: 0,
                summary: `Bingo Taiwan\u00e9s \u00b7 ${fmtAmt(X.currency, X.bet)} \u00b7 ${won ? "premio " + fmtAmt(X.currency, A.totalPayout) : "sin premio"}`,
              })
              .catch((err) => latestRef.current.onToast(err instanceof Error ? err.message : "No se pudo registrar la jugada."));
          }
          let N = h.reduce((w, _) => Math.max(w, _.multiplier), 0);
          if (
            (h.length > 0
              ? (i(h.map((w) => w.symbolId)),
                l("BINGO_CELEBRATION"),
                qe.playBingoFanfare(N),
                ae(
                  N >= 10 || h.length > 1
                    ? "jackpot"
                    : N >= 4
                      ? "big"
                      : "small",
                ),
                b((w) => w + 1))
              : l("IDLE"),
            a((w) => {
              let _ = { ...w.symbolBingos };
              for (let he of h) _[he.symbolId] = (_[he.symbolId] ?? 0) + 1;
              return {
                ...w,
                symbolBingos: _,
                history: [A, ...w.history].slice(0, 40),
                stats: {
                  ...w.stats,
                  totalRounds: w.stats.totalRounds + 1,
                  totalBingos: w.stats.totalBingos + h.length,
                  biggestMultiplier: Math.max(w.stats.biggestMultiplier, N),
                  biggestPayout: Math.max(w.stats.biggestPayout, A.totalPayout),
                  totalWon: w.stats.totalWon + A.totalPayout,
                },
              };
            }),
            ya.current)
          )
            if (vt.current > 0) {
              let w =
                h.length > 0
                  ? k.current.speed === 2
                    ? 1100
                    : 1550
                  : k.current.speed === 2
                    ? 340
                    : 580;
              _e.current = window.setTimeout(() => {
                if (!ya.current) return;
                ((vt.current -= 1), m(vt.current), Xe() || De());
              }, w);
            } else
              _e.current = window.setTimeout(
                () => {
                  De();
                },
                h.length > 0 ? 1100 : 350,
              );
        },
        [Xe, De],
      );
    (0, Y.useEffect)(() => {
      let O = (X) => {
        if (X.key === "Escape") {
          (s && n(!1), L && v(!1));
          return;
        }
        if (!(s || L) && (X.key === " " || X.key === "Enter")) {
          if (
            document.activeElement &&
            document.activeElement.tagName === "BUTTON" &&
            X.key === "Enter"
          )
            return;
          (X.preventDefault(), Ua());
        }
      };
      return (
        window.addEventListener("keydown", O),
        () => window.removeEventListener("keydown", O)
      );
    }, [s, L, Ua]);
    let qu = () => {
        if (D || S) return;
        let O = ef.indexOf(e.aumento),
          X = ef[(O + 1) % ef.length];
        (qe.playSelect(520 + X * 70), a((h) => ({ ...h, aumento: X })));
      },
      lf = () => {
        if (S) {
          (De(), qe.playSelect(460));
          return;
        }
        D ||
          !Va ||
          (qe.playSelect(720),
          (ya.current = !0),
          (vt.current = ii - 1),
          M(!0),
          m(ii - 1),
          Xe());
      },
      uf = () => {
        let O = e.speed === 1 ? 2 : 1;
        (qe.playSelect(O === 2 ? 780 : 540), a((X) => ({ ...X, speed: O })));
      },
      Ca = (O) => {
        D ||
          S ||
          (O !== e.currency &&
            (qe.playSelect(O === "oro" ? 680 : 580),
            a((X) => ({ ...X, currency: O }))));
      },
      Hu = () => {
        (qe.playSelect(780), latestRef.current.onGoWallet());
      },
      fl = () => {
        (De(),
          qe.playSelect(460),
          g(null),
          i([]),
          d(null),
          o(0),
          l("IDLE"),
          a((st) => ({ ...st, history: [], stats: { ...Gh }, symbolBingos: { ...Ph } })));
      };
    return (0, B.jsxs)("div", {
      className: `h-[100dvh] min-h-[540px] flex flex-col overflow-y-auto text-slate-100 transition-colors duration-500 ${me ? "bingo-bg-oro" : "bingo-bg-creditos"}`,
      children: [
        (0, B.jsx)("style", { children: BINGO_CSS }),
        (0, B.jsx)(og, { burstKey: E, currency: e.currency, intensity: I }),
        (0, B.jsx)("header", {
          className:
            "shrink-0 z-30 border-b border-white/[0.08] bg-[#080914]/90 backdrop-blur-md",
          children: (0, B.jsxs)("div", {
            className:
              "max-w-[1160px] mx-auto px-2.5 sm:px-5 h-11 sm:h-13 flex items-center justify-between gap-2",
            children: [
              (0, B.jsxs)("div", {
                className: "flex items-center gap-2 min-w-0",
                children: [
                  (0, B.jsx)("button", {
                    type: "button",
                    onClick: () => latestRef.current.onGoBack(),
                    "aria-label": "Volver",
                    className: "w-8 h-8 flex-shrink-0 rounded-full bg-white/[0.06] border border-white/10 text-slate-200 flex items-center justify-center text-lg leading-none",
                    children: "\u2190",
                  }),
                  (0, B.jsx)(Wh, {
                    className:
                      "w-7 h-7 sm:w-8 sm:h-8 flex-shrink-0 drop-shadow",
                  }),
                  (0, B.jsx)("h1", {
                    className:
                      "font-display font-black text-base sm:text-xl tracking-tight leading-none bg-gradient-to-r from-amber-200 via-yellow-300 to-rose-300 bg-clip-text text-transparent whitespace-nowrap truncate",
                    children: "Bingo Taiwan\xE9s",
                  }),
                ],
              }),
              (0, B.jsxs)("div", {
                className: "flex items-center gap-1.5 shrink-0",
                children: [
                  (0, B.jsxs)("button", {
                    type: "button",
                    onClick: () => v(!0),
                    className:
                      "lg:hidden inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/10 border border-white/10 text-[11px] font-semibold text-slate-200 transition cursor-pointer whitespace-nowrap",
                    children: [
                      (0, B.jsx)(Ol, {
                        className: "w-3.5 h-3.5 text-amber-300",
                      }),
                      (0, B.jsx)("span", { children: "Premios" }),
                    ],
                  }),
                  (0, B.jsxs)("button", {
                    type: "button",
                    onClick: () => n(!0),
                    className:
                      "inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/[0.06] hover:bg-white/10 border border-white/10 text-[11px] sm:text-xs font-semibold text-slate-200 transition cursor-pointer whitespace-nowrap",
                    children: [
                      (0, B.jsx)(Fa, {
                        className: "w-3.5 h-3.5 text-amber-300",
                      }),
                      (0, B.jsx)("span", {
                        className: "hidden sm:inline",
                        children: "C\xF3mo se juega",
                      }),
                      (0, B.jsx)("span", {
                        className: "sm:hidden",
                        children: "Gu\xEDa",
                      }),
                    ],
                  }),
                  (0, B.jsx)("button", {
                    type: "button",
                    onClick: () =>
                      a((O) => ({ ...O, soundEnabled: !O.soundEnabled })),
                    "aria-label": e.soundEnabled
                      ? "Silenciar sonido"
                      : "Activar sonido",
                    className:
                      "w-8 h-8 rounded-lg bg-white/[0.06] hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-200 transition cursor-pointer",
                    children: e.soundEnabled
                      ? (0, B.jsx)(Ko, { className: "w-4 h-4 text-amber-300" })
                      : (0, B.jsx)(Jo, { className: "w-4 h-4 text-slate-500" }),
                  }),
                ],
              }),
            ],
          }),
        }),
        (0, B.jsx)("main", {
          className:
            "flex-1 min-h-0 w-full max-w-[1160px] mx-auto px-2 sm:px-5 py-2 sm:py-3.5 flex",
          children: (0, B.jsxs)("div", {
            className:
              "flex-1 min-h-0 flex flex-col lg:flex-row gap-2.5 sm:gap-4 items-stretch",
            children: [
              (0, B.jsxs)("section", {
                className:
                  "flex-1 min-w-0 min-h-0 flex flex-col gap-2 sm:gap-2.5",
                children: [
                  (0, B.jsxs)("div", {
                    className:
                      "shrink-0 flex items-center justify-between gap-2 p-1 rounded-xl sm:rounded-2xl bg-[#0c1020]/90 border border-white/10 shadow-md",
                    children: [
                      (0, B.jsxs)("div", {
                        className:
                          "grid grid-cols-2 gap-1 w-[156px] sm:w-[240px] shrink-0",
                        children: [
                          (0, B.jsxs)("button", {
                            type: "button",
                            disabled: D || S,
                            onClick: () => Ca("oro"),
                            className: `flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer disabled:opacity-60 whitespace-nowrap ${me ? "bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 text-slate-950 shadow-sm shadow-amber-500/25" : "text-slate-300 hover:text-white hover:bg-white/5"}`,
                            children: [
                              (0, B.jsx)(La, { currency: "oro", size: 14 }),
                              (0, B.jsx)("span", { children: "Oro" }),
                            ],
                          }),
                          (0, B.jsxs)("button", {
                            type: "button",
                            disabled: D || S,
                            onClick: () => Ca("creditos"),
                            className: `flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg sm:rounded-xl text-xs sm:text-sm font-extrabold transition-all cursor-pointer disabled:opacity-60 whitespace-nowrap ${me ? "text-slate-300 hover:text-white hover:bg-white/5" : "bg-gradient-to-b from-sky-300 via-sky-400 to-blue-500 text-slate-950 shadow-sm shadow-sky-500/25"}`,
                            children: [
                              (0, B.jsx)(La, {
                                currency: "creditos",
                                size: 14,
                              }),
                              (0, B.jsx)("span", {
                                className: "sm:hidden",
                                children: "Cr",
                              }),
                              (0, B.jsx)("span", {
                                className: "hidden sm:inline",
                                children: "Cr\xE9ditos",
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, B.jsxs)("div", {
                        className: "flex items-center gap-1.5 pr-0.5 min-w-0",
                        children: [
                          (0, B.jsxs)("div", {
                            className:
                              "flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl bg-black/45 border border-white/10",
                            children: [
                              (0, B.jsx)(La, {
                                currency: e.currency,
                                size: 15,
                              }),
                              (0, B.jsx)("span", {
                                className:
                                  "font-mono font-extrabold text-sm sm:text-base text-white tabular-nums",
                                children: fmtAmt(e.currency, Sa),
                              }),
                            ],
                          }),
                          !Va &&
                            !D &&
                            (0, B.jsx)("button", {
                              type: "button",
                              onClick: Hu,
                              className:
                                "px-2.5 py-1 sm:py-1.5 rounded-lg sm:rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-[11px] sm:text-xs font-bold text-emerald-200 transition cursor-pointer whitespace-nowrap",
                              children: "+2,500",
                            }),
                        ],
                      }),
                    ],
                  }),
                  (0, B.jsxs)("div", {
                    className:
                      "bingo-cabinet-frame flex-1 min-h-0 rounded-2xl sm:rounded-3xl p-2 sm:p-3 flex flex-col gap-2 sm:gap-2.5",
                    children: [
                      (0, B.jsx)(ug, {
                        currency: e.currency,
                        totalBet: we,
                        aumento: e.aumento,
                        ballsDropped: u,
                        phase: t,
                        board: e.board,
                        lastScoredSymbol: f,
                        winningSymbols: r,
                      }),
                      (0, B.jsx)(eg, {
                        currency: e.currency,
                        phase: t,
                        speed: e.speed,
                        board: e.board,
                        volleyCommand: p,
                        lastRecord: c,
                        onBallLanded: zu,
                        onVolleyComplete: $d,
                      }),
                      (0, B.jsxs)("div", {
                        className: "shrink-0 space-y-1.5",
                        children: [
                          (0, B.jsxs)("div", {
                            className: "flex items-stretch gap-2",
                            children: [
                              (0, B.jsxs)("button", {
                                type: "button",
                                disabled: D || S,
                                onClick: qu,
                                className:
                                  "w-[38%] sm:w-[40%] min-h-[46px] sm:h-12 px-2.5 rounded-xl sm:rounded-2xl bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 text-slate-950 font-display font-black text-xs sm:text-sm tracking-tight flex items-center justify-center gap-1.5 shadow-[0_5px_16px_rgba(245,158,11,0.3)] hover:brightness-105 active:scale-[0.98] transition cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed whitespace-nowrap",
                                children: [
                                  (0, B.jsx)(ll, {
                                    className: "w-4 h-4 stroke-[2.5] shrink-0",
                                  }),
                                  (0, B.jsxs)("span", {
                                    className: "sm:hidden",
                                    children: ["Aumentar ", e.aumento, "\xD7"],
                                  }),
                                  (0, B.jsxs)("span", {
                                    className: "hidden sm:inline",
                                    children: [
                                      "AUMENTAR (",
                                      e.aumento,
                                      "\xD7)",
                                    ],
                                  }),
                                ],
                              }),
                              (0, B.jsx)("button", {
                                type: "button",
                                disabled: D || (!S && !Va),
                                onClick: Ua,
                                className: `flex-1 min-h-[46px] sm:h-12 px-3 rounded-xl sm:rounded-2xl font-display font-black text-sm sm:text-base tracking-wide flex items-center justify-center gap-2 transition active:scale-[0.98] cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap ${S ? "bg-gradient-to-b from-rose-500 to-rose-700 text-white shadow-[0_5px_18px_rgba(225,29,72,0.38)]" : "bg-gradient-to-b from-emerald-300 via-emerald-400 to-teal-500 text-slate-950 shadow-[0_5px_18px_rgba(16,185,129,0.38)] hover:brightness-105"}`,
                                children: S
                                  ? (0, B.jsxs)(B.Fragment, {
                                      children: [
                                        (0, B.jsx)(Zo, {
                                          className:
                                            "w-4 h-4 fill-current shrink-0",
                                        }),
                                        (0, B.jsxs)("span", {
                                          children: [
                                            "DETENER (",
                                            R + (D ? 1 : 0),
                                            ")",
                                          ],
                                        }),
                                      ],
                                    })
                                  : D
                                    ? (0, B.jsxs)("span", {
                                        children: [
                                          "BOLITAS \xB7 ",
                                          u,
                                          " / ",
                                          Nl,
                                        ],
                                      })
                                    : (0, B.jsxs)(B.Fragment, {
                                        children: [
                                          (0, B.jsx)(Yo, {
                                            className:
                                              "w-4 h-4 sm:w-5 sm:h-5 fill-current shrink-0",
                                          }),
                                          (0, B.jsx)("span", {
                                            children:
                                              t === "BINGO_CELEBRATION"
                                                ? `OTRA (${fmtAmt(e.currency, we)})`
                                                : `INICIAR (${fmtAmt(e.currency, we)})`,
                                          }),
                                          (0, B.jsx)(La, {
                                            currency: e.currency,
                                            size: 17,
                                          }),
                                        ],
                                      }),
                              }),
                            ],
                          }),
                          (0, B.jsxs)("div", {
                            className: "grid grid-cols-2 gap-1.5",
                            children: [
                              (0, B.jsxs)("button", {
                                type: "button",
                                onClick: uf,
                                className: `h-8 rounded-lg sm:rounded-xl border text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer whitespace-nowrap ${e.speed === 2 ? "bg-amber-400/20 border-amber-300/60 text-amber-200" : "bg-black/35 border-white/12 text-slate-200 hover:bg-black/50"}`,
                                children: [
                                  (0, B.jsx)(Wo, {
                                    className: "w-3.5 h-3.5 shrink-0",
                                  }),
                                  (0, B.jsx)("span", {
                                    children:
                                      e.speed === 2 ? "Turbo x2" : "Normal x1",
                                  }),
                                ],
                              }),
                              (0, B.jsxs)("button", {
                                type: "button",
                                disabled: D && !S,
                                onClick: lf,
                                className: `h-8 rounded-lg sm:rounded-xl border text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer disabled:opacity-50 whitespace-nowrap ${S ? "bg-rose-500/25 border-rose-400/60 text-rose-100" : "bg-black/35 border-white/12 text-slate-200 hover:bg-black/50"}`,
                                children: [
                                  (0, B.jsx)(jo, {
                                    className: "w-3.5 h-3.5 shrink-0",
                                  }),
                                  (0, B.jsx)("span", {
                                    children: S
                                      ? `Auto (${R + (D ? 1 : 0)})`
                                      : `Auto ${ii}\xD7`,
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, B.jsx)("aside", {
                className: "hidden lg:flex lg:w-[325px] shrink-0 min-h-0",
                children: (0, B.jsx)("div", {
                  className: "w-full h-full",
                  children: (0, B.jsx)(si, {
                    currency: e.currency,
                    totalBet: we,
                    symbolBingos: e.symbolBingos,
                    history: e.history,
                    stats: e.stats,
                    onTopUp: Hu,
                    onResetAll: fl,
                  }),
                }),
              }),
            ],
          }),
        }),
        L &&
          (0, B.jsx)("div", {
            className:
              "fixed inset-0 z-50 lg:hidden flex justify-end bg-black/70 backdrop-blur-sm",
            onClick: () => v(!1),
            children: (0, B.jsxs)("div", {
              className:
                "w-full max-w-sm h-full bg-[#090e1c] p-3 flex flex-col gap-2",
              onClick: (O) => O.stopPropagation(),
              children: [
                (0, B.jsxs)("div", {
                  className: "flex items-center justify-between px-1",
                  children: [
                    (0, B.jsx)("span", {
                      className: "font-display font-bold text-sm text-white",
                      children: "Premios e Historial",
                    }),
                    (0, B.jsx)("button", {
                      type: "button",
                      onClick: () => v(!1),
                      "aria-label": "Cerrar panel",
                      className:
                        "w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300",
                      children: (0, B.jsx)(kl, { className: "w-4 h-4" }),
                    }),
                  ],
                }),
                (0, B.jsx)("div", {
                  className: "flex-1 min-h-0",
                  children: (0, B.jsx)(si, {
                    currency: e.currency,
                    totalBet: we,
                    symbolBingos: e.symbolBingos,
                    history: e.history,
                    stats: e.stats,
                    onTopUp: Hu,
                    onResetAll: fl,
                  }),
                }),
              ],
            }),
          }),
        (0, B.jsx)(lg, { open: s, onClose: () => n(!1) }),
      ],
    });
  }
