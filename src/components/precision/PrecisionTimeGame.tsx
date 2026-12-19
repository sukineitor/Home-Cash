// @ts-nocheck
// Precision Time (Crono Neon): diseño de referencia integrado en Home Cash.
import * as React from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import { formatCredits } from '../../utils/storage';

export interface PrecisionTimeGameProps {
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

export const PRECISION_CSS = `.crono-bg{background:radial-gradient(68% 52% at 50% 18%,#f59e0b26 0%,#0000 62%),radial-gradient(52% 44% at 84% 82%,#22d3ee1f 0%,#0000 58%),radial-gradient(46% 40% at 14% 78%,#10b9811a 0%,#0000 60%),linear-gradient(#090b14 0%,#060811 54%,#03050b 100%)}.crono-bg-creditos{background:radial-gradient(68% 52% at 50% 18%,#38bdf82e 0%,#0000 62%),radial-gradient(52% 44% at 84% 82%,#a855f729 0%,#0000 58%),radial-gradient(46% 40% at 14% 78%,#f43f5e1f 0%,#0000 60%),linear-gradient(#080a1a 0%,#050713 54%,#03040a 100%)}.crono-glass-card{-webkit-backdrop-filter:blur(22px);background:linear-gradient(165deg,#11192cc7 0%,#0a0f1cdb 55%,#080c18eb 100%);box-shadow:0 30px 90px #000000c7,0 0 0 1px #ffffff17,inset 0 1px #ffffff1f}.led-glow-idle{color:#e2e8f0;text-shadow:0 0 14px #94a3b859,0 0 28px #38bdf824}.led-glow-cyan{color:#67e8f9;text-shadow:0 0 10px #22d3eeeb,0 0 28px #22d3ee94,0 0 54px #06b6d45c}.led-glow-green{color:#6ee7b7;text-shadow:0 0 12px #34d399f5,0 0 32px #10b981ad,0 0 64px #10b9816b}.led-glow-amber{color:#fde68a;text-shadow:0 0 12px #fbbf24f2,0 0 30px #f59e0b9e,0 0 56px #d977065c}.led-glow-red{color:#fda4af;text-shadow:0 0 12px #f43f5ef2,0 0 30px #e11d48a3,0 0 56px #be123c61}@keyframes cronoRunPulse{0%,to{box-shadow:inset 0 0 28px #22d3ee1f,0 0 22px #22d3ee29}50%{box-shadow:inset 0 0 42px #22d3ee3d,0 0 36px #22d3ee52}}.animate-crono-pulse{animation:1.05s ease-in-out infinite cronoRunPulse}@keyframes cronoWinZoom{0%{transform:scale(.92)}42%{transform:scale(1.075)}72%{transform:scale(.985)}to{transform:scale(1)}}.animate-crono-win{animation:.55s cubic-bezier(.16,1,.3,1) forwards cronoWinZoom}@keyframes cronoNearPop{0%{transform:scale(.95)}50%{transform:scale(1.04)}to{transform:scale(1)}}.animate-crono-near{animation:.36s cubic-bezier(.16,1,.3,1) forwards cronoNearPop}@keyframes cronoMissShake{0%,to{transform:translate(0)}16%{transform:translate(-8px)}32%{transform:translate(7px)}48%{transform:translate(-6px)}64%{transform:translate(5px)}80%{transform:translate(-2px)}}.animate-crono-shake{animation:.44s cubic-bezier(.36,.07,.19,.97) both cronoMissShake}@keyframes cronoToastIn{0%{opacity:0;transform:translateY(8px)scale(.96)}to{opacity:1;transform:translateY(0)scale(1)}}.animate-crono-toast{animation:.28s cubic-bezier(.16,1,.3,1) forwards cronoToastIn}.btn-arcade-green{background:linear-gradient(#34d399 0%,#10b981 52%,#059669 100%);transition:transform 80ms,box-shadow 80ms,filter .15s;box-shadow:0 6px #065f46,0 12px 28px #10b98161,inset 0 1px #ffffff73}.btn-arcade-green:hover:not(:disabled){filter:brightness(1.06)}.btn-arcade-green:active:not(:disabled){transform:translateY(4px);box-shadow:0 2px #065f46,0 5px 14px #10b98152,inset 0 1px #ffffff59}.btn-arcade-red{background:linear-gradient(#fb7185 0%,#f43f5e 48%,#e11d48 100%);transition:transform 60ms,box-shadow 60ms,filter .12s;box-shadow:0 6px #881337,0 12px 32px #f43f5e7a,inset 0 1px #ffffff6b}.btn-arcade-red:hover:not(:disabled){filter:brightness(1.06)}.btn-arcade-red:active:not(:disabled){transform:translateY(4px);box-shadow:0 2px #881337,0 5px 16px #f43f5e66,inset 0 1px #ffffff52}@keyframes cronoCenterWinIn{0%{opacity:0;transform:scale(.58)translateY(18px)}58%{opacity:1;transform:scale(1.07)translateY(-4px)}80%{transform:scale(.98)translateY(0)}to{opacity:1;transform:scale(1)translateY(0)}}.animate-crono-center-win{animation:.52s cubic-bezier(.16,1,.3,1) forwards cronoCenterWinIn}@keyframes cronoCenterFloat{0%,to{transform:translateY(0)scale(1)}50%{transform:translateY(-5px)scale(1.02)}}.animate-crono-center-float{animation:2s ease-in-out infinite cronoCenterFloat}@media (prefers-reduced-motion:reduce){.animate-impact-ring,.animate-result-pop,.animate-coin-float,.animate-sheen-glide,.animate-catch-banner,.animate-chest-drop,.animate-chest-rumble,.animate-treasure-rise,.animate-chest-rays,.animate-dust-puff,.animate-imperial-win,.animate-bingo-slot,.animate-bingo-near,.animate-bingo-row-win,.animate-crono-pulse,.animate-crono-win,.animate-crono-near,.animate-crono-shake,.animate-crono-toast,.animate-crono-center-win,.animate-crono-center-float{animation:none!important}}@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}@property --tw-rotate-x{syntax:"*";inherits:false}@property --tw-rotate-y{syntax:"*";inherits:false}@property --tw-rotate-z{syntax:"*";inherits:false}@property --tw-skew-x{syntax:"*";inherits:false}@property --tw-skew-y{syntax:"*";inherits:false}@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-divide-x-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-divide-y-reverse{syntax:"*";inherits:false;initial-value:0}@property --tw-gradient-position{syntax:"*";inherits:false}@property --tw-gradient-from{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-via{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-to{syntax:"<color>";inherits:false;initial-value:#0000}@property --tw-gradient-stops{syntax:"*";inherits:false}@property --tw-gradient-via-stops{syntax:"*";inherits:false}@property --tw-gradient-from-position{syntax:"<length-percentage>";inherits:false;initial-value:0%}@property --tw-gradient-via-position{syntax:"<length-percentage>";inherits:false;initial-value:50%}@property --tw-gradient-to-position{syntax:"<length-percentage>";inherits:false;initial-value:100%}@property --tw-leading{syntax:"*";inherits:false}@property --tw-font-weight{syntax:"*";inherits:false}@property --tw-tracking{syntax:"*";inherits:false}@property --tw-ordinal{syntax:"*";inherits:false}@property --tw-slashed-zero{syntax:"*";inherits:false}@property --tw-numeric-figure{syntax:"*";inherits:false}@property --tw-numeric-spacing{syntax:"*";inherits:false}@property --tw-numeric-fraction{syntax:"*";inherits:false}@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-shadow-color{syntax:"*";inherits:false}@property --tw-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-shadow-color{syntax:"*";inherits:false}@property --tw-inset-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-ring-color{syntax:"*";inherits:false}@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-inset-ring-color{syntax:"*";inherits:false}@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-ring-inset{syntax:"*";inherits:false}@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}@property --tw-blur{syntax:"*";inherits:false}@property --tw-brightness{syntax:"*";inherits:false}@property --tw-contrast{syntax:"*";inherits:false}@property --tw-grayscale{syntax:"*";inherits:false}@property --tw-hue-rotate{syntax:"*";inherits:false}@property --tw-invert{syntax:"*";inherits:false}@property --tw-opacity{syntax:"*";inherits:false}@property --tw-saturate{syntax:"*";inherits:false}@property --tw-sepia{syntax:"*";inherits:false}@property --tw-drop-shadow{syntax:"*";inherits:false}@property --tw-drop-shadow-color{syntax:"*";inherits:false}@property --tw-drop-shadow-alpha{syntax:"<percentage>";inherits:false;initial-value:100%}@property --tw-drop-shadow-size{syntax:"*";inherits:false}@property --tw-backdrop-blur{syntax:"*";inherits:false}@property --tw-backdrop-brightness{syntax:"*";inherits:false}@property --tw-backdrop-contrast{syntax:"*";inherits:false}@property --tw-backdrop-grayscale{syntax:"*";inherits:false}@property --tw-backdrop-hue-rotate{syntax:"*";inherits:false}@property --tw-backdrop-invert{syntax:"*";inherits:false}@property --tw-backdrop-opacity{syntax:"*";inherits:false}@property --tw-backdrop-saturate{syntax:"*";inherits:false}@property --tw-backdrop-sepia{syntax:"*";inherits:false}@property --tw-duration{syntax:"*";inherits:false}@property --tw-ease{syntax:"*";inherits:false}@keyframes spin{to{transform:rotate(360deg)}}
`;

  var G = React;
  var Cd = React;
  var pL = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
    hC = (e) =>
      e.replace(/^([A-Z])|[\s-_]+(\w)/g, (a, t, l) =>
        l ? l.toUpperCase() : t.toLowerCase(),
      ),
    Bs = (e) => {
      let a = hC(e);
      return a.charAt(0).toUpperCase() + a.slice(1);
    },
    gd = (...e) =>
      e
        .filter((a, t, l) => !!a && a.trim() !== "" && l.indexOf(a) === t)
        .join(" ")
        .trim(),
    LL = (e) => {
      for (let a in e)
        if (a.startsWith("aria-") || a === "role" || a === "title") return !0;
    };
  var co = React;
  var xL = {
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
  var hL = (0, co.forwardRef)(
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
      n,
    ) =>
      (0, co.createElement)(
        "svg",
        {
          ref: n,
          ...xL,
          width: a,
          height: a,
          stroke: e,
          strokeWidth: l ? (Number(t) * 24) / Number(a) : t,
          className: gd("lucide", u),
          ...(!o && !LL(d) && { "aria-hidden": "true" }),
          ...d,
        },
        [
          ...f.map(([s, p]) => (0, co.createElement)(s, p)),
          ...(Array.isArray(o) ? o : [o]),
        ],
      ),
  );
  var he = (e, a) => {
    let t = (0, Cd.forwardRef)(({ className: l, ...u }, o) =>
      (0, Cd.createElement)(hL, {
        ref: o,
        iconNode: a,
        className: gd(`lucide-${pL(Bs(e))}`, `lucide-${e}`, l),
        ...u,
      }),
    );
    return ((t.displayName = Bs(e)), t);
  };
  var gC = [
      [
        "path",
        {
          d: "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4",
          key: "1slcih",
        },
      ],
    ],
    mo = he("flame", gC);
  var CC = [
      ["path", { d: "m12 14 4-4", key: "9kzdfg" }],
      ["path", { d: "M3.34 19a10 10 0 1 1 17.32 0", key: "19p75a" }],
    ],
    po = he("gauge", CC);
  var SC = [
      ["path", { d: "M5 12h14", key: "1ays0h" }],
      ["path", { d: "M12 5v14", key: "s699le" }],
    ],
    Lo = he("plus", SC);
  var yC = [
      [
        "path",
        {
          d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
          key: "oel41y",
        },
      ],
      ["path", { d: "M12 8v4", key: "1got3b" }],
      ["path", { d: "M12 16h.01", key: "1drbdi" }],
    ],
    xo = he("shield-alert", yC);
  var IC = [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
      ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
    ],
    ho = he("target", IC);
  var vC = [
      ["line", { x1: "10", x2: "14", y1: "2", y2: "2", key: "14vaq8" }],
      ["line", { x1: "12", x2: "15", y1: "14", y2: "11", key: "17fdiu" }],
      ["circle", { cx: "12", cy: "14", r: "8", key: "1e1u0o" }],
    ],
    go = he("timer", vC);
  var bC = [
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
    fu = he("trophy", bC);
  var TC = [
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
    Co = he("volume-2", TC);
  var AC = [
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
    So = he("volume-x", AC);
  var gL = "crono_neon_apuestas_v2",
    yo = 1e3,
    MC = 5,
    Es = { oro: 4500, creditos: 2500 },
    Us = [
      {
        id: "facil",
        label: "F\xE1cil",
        targets: [2, 3, 4],
        betOptions: [10, 25, 50, 100],
        creditosBetOptions: [100, 250, 500, 1000],
        oroMultiplier: 2,
        creditosMultiplier: 3,
        oroSpeed: 1,
        creditosSpeed: 1.65,
        accentText: "text-emerald-300",
        accentBorder: "border-emerald-400/55",
      },
      {
        id: "medio",
        label: "Medio",
        targets: [5, 6, 7],
        betOptions: [25, 50, 100, 150],
        creditosBetOptions: [250, 500, 1000, 1500],
        oroMultiplier: 3,
        creditosMultiplier: 5,
        oroSpeed: 1.4,
        creditosSpeed: 2.25,
        accentText: "text-cyan-300",
        accentBorder: "border-cyan-400/55",
      },
      {
        id: "dificil",
        label: "Dif\xEDcil",
        targets: [8, 9, 10],
        betOptions: [50, 100, 150, 250],
        creditosBetOptions: [500, 1000, 1500, 2500],
        oroMultiplier: 5,
        creditosMultiplier: 10,
        oroSpeed: 1.85,
        creditosSpeed: 2.95,
        accentText: "text-amber-300",
        accentBorder: "border-amber-400/60",
      },
    ],
    du = Us.reduce((e, a) => ((e[a.id] = a), e), {}),
    Os = {
      balances: { ...Es },
      currency: "oro",
      bet: 25,
      levelId: "facil",
      soundEnabled: !0,
      streak: 0,
      bestStreak: 0,
      exactWins: 0,
      totalPlays: 0,
      history: [],
    };
  function qs(e, cur) {
    return cur === "creditos" ? du[e].creditosBetOptions : du[e].betOptions;
  }
  function zs(e, a, cur) {
    let t = qs(e, cur);
    return t.includes(a) ? a : (t.find((u) => u >= a) ?? t[t.length - 1]);
  }
  function Sd(e, a) {
    let t = du[e];
    return a === "creditos" ? t.creditosMultiplier : t.oroMultiplier;
  }
  function Io(e, a) {
    let t = du[e];
    return a === "creditos" ? t.creditosSpeed : t.oroSpeed;
  }
  function DC(e) {
    if (typeof window < "u" && window.crypto?.getRandomValues) {
      let a = new Uint32Array(1);
      return (window.crypto.getRandomValues(a), a[0] % e);
    }
    return Math.floor(Math.random() * e);
  }
  function vo(e, a) {
    let t = du[e].targets,
      l = a !== void 0 && t.length > 1 ? t.filter((u) => u !== a) : t;
    return l[DC(l.length)];
  }
  function CL(e) {
    let a = du[e.levelId],
      t = Sd(e.levelId, e.currency),
      l = Io(e.levelId, e.currency),
      u = e.targetSeconds * 100,
      o = e.stoppedCenti - u,
      f = Math.abs(o),
      d = "miss",
      n = 0;
    return (
      f === 0
        ? ((d = "win"), (n = e.currency === "creditos" ? Math.floor((e.bet * t) / 10) * 10 : Math.round(e.bet * t)))
        : e.currency === "oro" && f <= MC && ((d = "near"), (n = e.bet)),
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: Date.now(),
        currency: e.currency,
        levelId: e.levelId,
        levelLabel: a.label,
        speedUsed: l,
        targetSeconds: e.targetSeconds,
        stoppedCenti: e.stoppedCenti,
        diffCenti: o,
        outcome: d,
        bet: e.bet,
        multiplier: t,
        payout: n,
      }
    );
  }
  function ca(e) {
    return Math.floor(e).toLocaleString("es-ES");
  }
  function bo(e) {
    let a = Math.max(0, Math.round(e)),
      t = Math.floor(a / 100),
      l = a % 100;
    return `${String(t).padStart(2, "0")}.${String(l).padStart(2, "0")}`;
  }
  function yd(e) {
    return e === 0
      ? "0.00s"
      : `${e > 0 ? "+" : "-"}${(Math.abs(e) / 100).toFixed(2)}s`;
  }
  function Id(e) {
    return `${e.toFixed(e % 1 === 0 ? 1 : 2).replace(/0$/, "")}\xD7`;
  }
  function ks() {
    if (typeof window > "u") return Os;
    try {
      let e = window.localStorage.getItem(gL);
      if (!e) return Os;
      let a = JSON.parse(e),
        t =
          typeof a.balances?.oro == "number" && Number.isFinite(a.balances.oro)
            ? Math.max(0, Math.floor(a.balances.oro))
            : Es.oro,
        l =
          typeof a.balances?.creditos == "number" &&
          Number.isFinite(a.balances.creditos)
            ? Math.max(0, Math.floor(a.balances.creditos))
            : Es.creditos,
        u = a.currency === "creditos" ? "creditos" : "oro",
        o =
          a.levelId === "medio" || a.levelId === "dificil"
            ? a.levelId
            : "facil",
        f =
          typeof a.bet == "number" && Number.isFinite(a.bet)
            ? zs(o, a.bet, u)
            : qs(o, u)[0];
      return {
        balances: { oro: t, creditos: l },
        currency: u,
        bet: f,
        levelId: o,
        soundEnabled: a.soundEnabled !== !1,
        streak: typeof a.streak == "number" ? Math.max(0, a.streak) : 0,
        bestStreak:
          typeof a.bestStreak == "number" ? Math.max(0, a.bestStreak) : 0,
        exactWins:
          typeof a.exactWins == "number" ? Math.max(0, a.exactWins) : 0,
        totalPlays:
          typeof a.totalPlays == "number" ? Math.max(0, a.totalPlays) : 0,
        history: Array.isArray(a.history) ? a.history.slice(0, 4) : [],
      };
    } catch {
      return Os;
    }
  }
  function SL(e) {
    if (!(typeof window > "u"))
      try {
        window.localStorage.setItem(gL, JSON.stringify(e));
      } catch {}
  }
  function fmtNum(cur, v) {
    return cur === "creditos" ? formatCredits(v) : Math.floor(v).toLocaleString("es-ES");
  }
  var Ns = class {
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
      playClick(a = 640) {
        let t = this.getContext();
        if (!t) return;
        let l = t.currentTime,
          u = t.createOscillator(),
          o = t.createGain();
        ((u.type = "triangle"),
          u.frequency.setValueAtTime(a, l),
          u.frequency.exponentialRampToValueAtTime(a * 1.18, l + 0.04),
          o.gain.setValueAtTime(0.05, l),
          o.gain.exponentialRampToValueAtTime(0.001, l + 0.055),
          u.connect(o),
          o.connect(t.destination),
          u.start(l),
          u.stop(l + 0.06));
      }
      playStart() {
        let a = this.getContext();
        if (!a) return;
        let t = a.currentTime,
          l = a.createOscillator(),
          u = a.createGain();
        ((l.type = "sine"),
          l.frequency.setValueAtTime(523.25, t),
          l.frequency.exponentialRampToValueAtTime(880, t + 0.09),
          u.gain.setValueAtTime(0.08, t),
          u.gain.exponentialRampToValueAtTime(0.001, t + 0.11),
          l.connect(u),
          u.connect(a.destination),
          l.start(t),
          l.stop(t + 0.12));
      }
      playSecondTick(a) {
        let t = this.getContext();
        if (!t) return;
        let l = t.currentTime,
          u = t.createOscillator(),
          o = t.createGain();
        ((u.type = "sine"),
          u.frequency.setValueAtTime(a ? 980 : 720, l),
          o.gain.setValueAtTime(a ? 0.045 : 0.025, l),
          o.gain.exponentialRampToValueAtTime(0.001, l + 0.045),
          u.connect(o),
          o.connect(t.destination),
          u.start(l),
          u.stop(l + 0.05));
      }
      playExactWin(a) {
        let t = this.getContext();
        if (!t) return;
        let l = t.currentTime,
          u =
            a >= 5
              ? [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093]
              : [523.25, 659.25, 783.99, 1046.5, 1318.51];
        u.forEach((o, f) => {
          let d = l + f * 0.055,
            n = t.createOscillator(),
            s = t.createGain();
          ((n.type = f >= u.length - 2 ? "triangle" : "sine"),
            n.frequency.setValueAtTime(o, d),
            s.gain.setValueAtTime(0.001, d),
            s.gain.linearRampToValueAtTime(0.1, d + 0.012),
            s.gain.exponentialRampToValueAtTime(0.001, d + 0.42),
            n.connect(s),
            s.connect(t.destination),
            n.start(d),
            n.stop(d + 0.44));
        });
      }
      playNearRefund() {
        let a = this.getContext();
        if (!a) return;
        let t = a.currentTime;
        [587.33, 783.99].forEach((l, u) => {
          let o = t + u * 0.075,
            f = a.createOscillator(),
            d = a.createGain();
          ((f.type = "triangle"),
            f.frequency.setValueAtTime(l, o),
            d.gain.setValueAtTime(0.075, o),
            d.gain.exponentialRampToValueAtTime(0.001, o + 0.24),
            f.connect(d),
            d.connect(a.destination),
            f.start(o),
            f.stop(o + 0.26));
        });
      }
      playMiss() {
        let a = this.getContext();
        if (!a) return;
        let t = a.currentTime,
          l = a.createOscillator(),
          u = a.createGain();
        ((l.type = "sawtooth"),
          l.frequency.setValueAtTime(210, t),
          l.frequency.exponentialRampToValueAtTime(92, t + 0.22));
        let o = a.createBiquadFilter();
        ((o.type = "lowpass"),
          o.frequency.setValueAtTime(480, t),
          u.gain.setValueAtTime(0.075, t),
          u.gain.exponentialRampToValueAtTime(0.001, t + 0.24),
          l.connect(o),
          o.connect(u),
          u.connect(a.destination),
          l.start(t),
          l.stop(t + 0.26));
      }
    },
    ma = new Ns();
  var bL = React,
    k = jsxRuntime,
    ya = ({ currency: e, size: a = 20, className: t = "" }) => {
      let l = (0, bL.useId)().replace(/:/g, "");
      return e === "oro"
        ? (0, k.jsxs)("svg", {
            width: a,
            height: a,
            viewBox: "0 0 32 32",
            fill: "none",
            className: `shrink-0 ${t}`,
            "aria-hidden": "true",
            children: [
              (0, k.jsxs)("defs", {
                children: [
                  (0, k.jsxs)("radialGradient", {
                    id: `oroRim-${l}`,
                    cx: "32%",
                    cy: "24%",
                    r: "76%",
                    children: [
                      (0, k.jsx)("stop", {
                        offset: "0%",
                        stopColor: "#fff9d6",
                      }),
                      (0, k.jsx)("stop", {
                        offset: "42%",
                        stopColor: "#f5c342",
                      }),
                      (0, k.jsx)("stop", {
                        offset: "82%",
                        stopColor: "#b87314",
                      }),
                      (0, k.jsx)("stop", {
                        offset: "100%",
                        stopColor: "#6f3f06",
                      }),
                    ],
                  }),
                  (0, k.jsxs)("radialGradient", {
                    id: `oroCore-${l}`,
                    cx: "38%",
                    cy: "30%",
                    r: "72%",
                    children: [
                      (0, k.jsx)("stop", {
                        offset: "0%",
                        stopColor: "#35260e",
                      }),
                      (0, k.jsx)("stop", {
                        offset: "100%",
                        stopColor: "#140e06",
                      }),
                    ],
                  }),
                ],
              }),
              (0, k.jsx)("circle", {
                cx: "16",
                cy: "16",
                r: "14.5",
                fill: `url(#oroRim-${l})`,
              }),
              (0, k.jsx)("circle", {
                cx: "16",
                cy: "16",
                r: "11.2",
                fill: `url(#oroCore-${l})`,
                stroke: "#ffe58c",
                strokeOpacity: "0.85",
                strokeWidth: "1",
              }),
              (0, k.jsx)("path", {
                d: "M11 19.6L10.3 13.1L13.6 15.2L16 11.4L18.4 15.2L21.7 13.1L21 19.6H11Z",
                fill: "#fde073",
                stroke: "#fff7cf",
                strokeWidth: "0.6",
                strokeLinejoin: "round",
              }),
              (0, k.jsx)("rect", {
                x: "11.2",
                y: "20.5",
                width: "9.6",
                height: "1.7",
                rx: "0.85",
                fill: "#f5c342",
              }),
            ],
          })
        : (0, k.jsxs)("svg", {
            width: a,
            height: a,
            viewBox: "0 0 32 32",
            fill: "none",
            className: `shrink-0 ${t}`,
            "aria-hidden": "true",
            children: [
              (0, k.jsxs)("defs", {
                children: [
                  (0, k.jsxs)("linearGradient", {
                    id: `credTop-${l}`,
                    x1: "0%",
                    y1: "0%",
                    x2: "100%",
                    y2: "100%",
                    children: [
                      (0, k.jsx)("stop", {
                        offset: "0%",
                        stopColor: "#f0f9ff",
                      }),
                      (0, k.jsx)("stop", {
                        offset: "48%",
                        stopColor: "#60a5fa",
                      }),
                      (0, k.jsx)("stop", {
                        offset: "100%",
                        stopColor: "#1d4ed8",
                      }),
                    ],
                  }),
                  (0, k.jsxs)("linearGradient", {
                    id: `credBody-${l}`,
                    x1: "15%",
                    y1: "0%",
                    x2: "85%",
                    y2: "100%",
                    children: [
                      (0, k.jsx)("stop", {
                        offset: "0%",
                        stopColor: "#7dd3fc",
                      }),
                      (0, k.jsx)("stop", {
                        offset: "50%",
                        stopColor: "#2563eb",
                      }),
                      (0, k.jsx)("stop", {
                        offset: "100%",
                        stopColor: "#1e3a8a",
                      }),
                    ],
                  }),
                ],
              }),
              (0, k.jsx)("polygon", {
                points: "16,2.5 29.5,14 16,29.5 2.5,14",
                fill: `url(#credBody-${l})`,
                stroke: "#bae6fd",
                strokeWidth: "1",
                strokeLinejoin: "round",
              }),
              (0, k.jsx)("polygon", {
                points: "16,2.5 23,14 16,29.5 9,14",
                fill: `url(#credTop-${l})`,
                opacity: "0.92",
              }),
              (0, k.jsx)("polygon", {
                points: "16,2.5 29.5,14 23,14",
                fill: "#e0f2fe",
                opacity: "0.68",
              }),
              (0, k.jsx)("polygon", {
                points: "16,2.5 2.5,14 9,14",
                fill: "#93c5fd",
                opacity: "0.54",
              }),
              (0, k.jsx)("path", {
                d: "M9 14H23",
                stroke: "#e0f2fe",
                strokeOpacity: "0.85",
                strokeWidth: "0.9",
              }),
            ],
          });
    };
  var bd = React,
    AL = jsxRuntime,
    TL = ({ burstKey: e, outcome: a }) => {
      let t = (0, bd.useRef)(null);
      return (
        (0, bd.useEffect)(() => {
          if (
            e === 0 ||
            !a ||
            a === "miss" ||
            (typeof window < "u" &&
              window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          )
            return;
          let l = t.current;
          if (!l) return;
          let u = l.getContext("2d");
          if (!u) return;
          let o = Math.min(window.devicePixelRatio || 1, 2),
            f = window.innerWidth,
            d = window.innerHeight;
          ((l.width = Math.round(f * o)),
            (l.height = Math.round(d * o)),
            u.setTransform(o, 0, 0, o, 0, 0));
          let n = f * 0.5,
            s = d * 0.44,
            p = a === "win",
            g = p ? 72 : 28,
            i = p
              ? ["#34d399", "#6ee7b7", "#22d3ee", "#fde047", "#ffffff"]
              : ["#fbbf24", "#fde68a", "#f59e0b"],
            L = Array.from({ length: g }, () => {
              let r = Math.random() * Math.PI * 2,
                m = (p ? 140 : 90) + Math.random() * (p ? 340 : 180);
              return {
                x: n + (Math.random() - 0.5) * 40,
                y: s + (Math.random() - 0.5) * 20,
                vx: Math.cos(r) * m,
                vy: Math.sin(r) * m - (p ? 70 : 30),
                size: (p ? 2.5 : 2) + Math.random() * 3.5,
                life: 0,
                maxLife: 0.55 + Math.random() * 0.55,
                color: i[Math.floor(Math.random() * i.length)],
              };
            }),
            y = [
              {
                x: n,
                y: s,
                r: 24,
                maxR: p ? Math.min(f, d) * 0.42 : 160,
                life: 0,
                maxLife: p ? 0.55 : 0.4,
                color: p ? "#34d399" : "#fbbf24",
              },
            ];
          p &&
            y.push({
              x: n,
              y: s,
              r: 12,
              maxR: Math.min(f, d) * 0.28,
              life: -0.09,
              maxLife: 0.48,
              color: "#22d3ee",
            });
          let I = 0,
            A = performance.now(),
            c = (r) => {
              let m = Math.min(0.04, (r - A) / 1e3);
              ((A = r), u.clearRect(0, 0, f, d));
              let x = !1;
              for (let S of y) {
                if (((S.life += m), S.life < 0 || S.life >= S.maxLife)) {
                  S.life < S.maxLife && (x = !0);
                  continue;
                }
                x = !0;
                let D = S.life / S.maxLife,
                  b = 1 - Math.pow(1 - D, 3),
                  T = 20 + (S.maxR - 20) * b;
                (u.save(),
                  (u.strokeStyle = S.color),
                  (u.globalAlpha = (1 - D) * 0.8),
                  (u.lineWidth = 3 * (1 - D) + 1),
                  u.beginPath(),
                  u.arc(S.x, S.y, T, 0, Math.PI * 2),
                  u.stroke(),
                  u.restore());
              }
              for (let S of L) {
                if (((S.life += m), S.life >= S.maxLife)) continue;
                ((x = !0),
                  (S.x += S.vx * m),
                  (S.y += S.vy * m),
                  (S.vy += 420 * m),
                  (S.vx *= 0.985));
                let D = 1 - S.life / S.maxLife;
                (u.save(),
                  (u.globalAlpha = D),
                  (u.fillStyle = S.color),
                  (u.shadowColor = S.color),
                  (u.shadowBlur = 10),
                  u.beginPath(),
                  u.arc(S.x, S.y, S.size * D, 0, Math.PI * 2),
                  u.fill(),
                  u.restore());
              }
              x
                ? (I = window.requestAnimationFrame(c))
                : u.clearRect(0, 0, f, d);
            };
          return (
            (I = window.requestAnimationFrame(c)),
            () => {
              (window.cancelAnimationFrame(I), u.clearRect(0, 0, f, d));
            }
          );
        }, [e, a]),
        (0, AL.jsx)("canvas", {
          ref: t,
          "aria-hidden": "true",
          className: "pointer-events-none fixed inset-0 z-40 w-full h-full",
        })
      );
    };
  var h = jsxRuntime;
  export function PrecisionTimeGame(props: PrecisionTimeGameProps) {
    let latestRef = G.useRef(props);
    latestRef.current = props;
    let pendingStartRef = G.useRef(false);
    let roundIdRef = G.useRef(null);
    let balanceOf = (cur) => (cur === "oro" ? latestRef.current.user.coins : latestRef.current.user.balance);
    let [e, a] = (0, G.useState)(() => ks()),
      [t, l] = (0, G.useState)("IDLE"),
      [u, o] = (0, G.useState)(() => vo(ks().levelId)),
      [f, d] = (0, G.useState)(null),
      [n, s] = (0, G.useState)(0),
      [p, g] = (0, G.useState)(0),
      [i, L] = (0, G.useState)(null),
      [y, I] = (0, G.useState)(!1),
      [A, c] = (0, G.useState)(null),
      r = (0, G.useRef)(null),
      m = (0, G.useRef)(null),
      x = (0, G.useRef)(0),
      S = (0, G.useRef)(null),
      D = (0, G.useRef)(0),
      b = (0, G.useRef)(1),
      T = (0, G.useRef)(0),
      $ = (0, G.useRef)(0),
      R = (0, G.useRef)(t);
    R.current = t;
    let aa = (0, G.useRef)(e);
    aa.current = e;
    let tt = (0, G.useRef)(u);
    tt.current = u;
    let fl = e.currency === "oro",
      dl = e.currency === "creditos",
      Hs = balanceOf(e.currency),
      _s = qs(e.levelId, e.currency),
      RL = _s[0],
      Gs = Sd(e.levelId, e.currency),
      Fs = Io(e.levelId, e.currency),
      BL = Math.round(e.bet * Gs),
      Ve = t === "RUNNING",
      OL = Hs >= e.bet;
    (0, G.useEffect)(() => {
      (ma.setEnabled(e.soundEnabled), SL(e));
    }, [e]);
    let To = (0, G.useCallback)((v) => {
        if (R.current !== "RUNNING") return;
        x.current && (window.cancelAnimationFrame(x.current), (x.current = 0));
        let Mo = Math.max(0, v - D.current) * b.current,
          pa = Math.round(Mo / 10);
        r.current &&
          ((r.current.textContent = bo(pa)), (r.current.style.opacity = "1"));
        let nu = aa.current,
          Do = tt.current,
          Ue = CL({
            currency: nu.currency,
            levelId: nu.levelId,
            bet: nu.bet,
            targetSeconds: Do,
            stoppedCenti: pa,
          });
        if (m.current) {
          let fe = Math.min(100, (pa / (Do * 100)) * 100);
          m.current.style.width = `${fe}%`;
        }
        {
          let roundId = roundIdRef.current;
          roundIdRef.current = null;
          let won = Ue.outcome === "win";
          let refund = Ue.outcome === "near";
          if (roundId) {
            latestRef.current
              .onSettleRound({
                roundId,
                betKind: Ue.currency === "oro" ? "coins" : "cash",
                stakeAmount: Ue.bet,
                outcome: won || refund ? "won" : "lost",
                multiplierBps: won ? Math.round(Ue.multiplier * 100) : refund ? 100 : 0,
                payoutAmount: Ue.payout,
                coinReward: 0,
                summary: `Precision Time \u00b7 ${Ue.levelLabel} \u00b7 ${won ? "acierto" : refund ? "recuperada" : "fallo"}`,
              })
              .catch((err) => latestRef.current.onToast(err instanceof Error ? err.message : "No se pudo registrar la jugada."));
          }
        }
        ((R.current = "RESULT"),
          l("RESULT"),
          d(Ue),
          s((fe) => fe + 1),
          Ue.outcome === "win"
            ? (ma.playExactWin(Ue.multiplier),
              L("win"),
              g((fe) => fe + 1),
              c(Ue),
              S.current !== null && window.clearTimeout(S.current),
              (S.current = window.setTimeout(() => {
                (c(null), (S.current = null));
              }, 2600)))
            : Ue.outcome === "near"
              ? (ma.playNearRefund(), L("near"), g((fe) => fe + 1))
              : ma.playMiss(),
          a((fe) => {
            let De =
              Ue.outcome === "win"
                ? fe.streak + 1
                : Ue.outcome === "near"
                  ? fe.streak
                  : 0;
            return {
              ...fe,
              streak: De,
              bestStreak: Math.max(fe.bestStreak, De),
              exactWins: fe.exactWins + (Ue.outcome === "win" ? 1 : 0),
              totalPlays: fe.totalPlays + 1,
              history: [Ue, ...fe.history].slice(0, 4),
            };
          }));
      }, []),
      Vs = (0, G.useCallback)(() => {
        if (R.current === "RUNNING") return;
        let v = performance.now();
        if (v - $.current < 140) return;
        $.current = v;
        let F = aa.current;
        if (pendingStartRef.current || balanceOf(F.currency) < F.bet) {
          if (!pendingStartRef.current) {
            ma.playClick(760);
            I(!0);
            window.setTimeout(() => I(!1), 550);
          }
          return;
        }
        let pa = R.current === "RESULT" ? vo(F.levelId, tt.current) : tt.current,
          nu = Io(F.levelId, F.currency),
          Do = F.currency === "creditos";
        pendingStartRef.current = true;
        latestRef.current
          .onStartRound({
            betKind: F.currency === "oro" ? "coins" : "cash",
            stakeAmount: F.bet,
            summary: `Precision Time \u00b7 ${fmtNum(F.currency, F.bet)}`,
          })
          .then((roundId) => {
            pendingStartRef.current = false;
            if (!roundId) return;
            roundIdRef.current = roundId;
          ((tt.current = pa),
            (b.current = nu),
            o(pa),
            d(null),
            c(null),
            S.current !== null &&
              (window.clearTimeout(S.current), (S.current = null)),
            ma.playStart(),
            (D.current = performance.now()),
            (T.current = 0),
            (R.current = "RUNNING"),
            l("RUNNING"),
            r.current &&
              ((r.current.textContent = "00.00"),
              (r.current.style.opacity = "1")),
            m.current && (m.current.style.width = "0%"));
          let Ue = (pa + 4) * 1e3,
            fe = (De) => {
              if (R.current !== "RUNNING") return;
              let wo = Math.max(0, De - D.current) * b.current,
                _L = Math.round(wo / 10),
                Td = wo / (pa * 1e3);
              if (r.current)
                if (((r.current.textContent = bo(_L)), Do && Td > 0.62)) {
                  let Ad = Math.max(0.16, 1 - (Td - 0.62) * 3.1);
                  r.current.style.opacity = Ad.toFixed(2);
                } else r.current.style.opacity = "1";
              if (m.current) {
                let Ad = Math.min(100, Td * 100);
                m.current.style.width = `${Ad}%`;
              }
              let Ro = Math.floor(wo / 1e3);
              if (
                (Ro > T.current &&
                  Ro > 0 &&
                  ((T.current = Ro), ma.playSecondTick(Ro >= pa - 1)),
                wo >= Ue)
              ) {
                To(De);
                return;
              }
              x.current = window.requestAnimationFrame(fe);
            };
          x.current = window.requestAnimationFrame(fe);
          })
          .catch((err) => {
            pendingStartRef.current = false;
            latestRef.current.onToast(err instanceof Error ? err.message : "No se pudo iniciar la jugada.");
          });
      }, [To]),
      Ao = (0, G.useCallback)(() => {
        let v = performance.now();
        R.current === "RUNNING" ? (($.current = v), To(v)) : Vs();
      }, [Vs, To]);
    ((0, G.useEffect)(() => {
      let v = (F) => {
        if (F.code === "Space" || F.key === " ") {
          if (F.repeat) return;
          (F.preventDefault(), Ao());
        }
      };
      return (
        window.addEventListener("keydown", v),
        () => window.removeEventListener("keydown", v)
      );
    }, [Ao]),
      (0, G.useEffect)(
        () => () => {
          (x.current && window.cancelAnimationFrame(x.current),
            S.current !== null && window.clearTimeout(S.current));
        },
        [],
      ));
    let Ps = (v) => {
        ((tt.current = v),
          o(v),
          d(null),
          c(null),
          l("IDLE"),
          r.current &&
            ((r.current.textContent = "00.00"),
            (r.current.style.opacity = "1")),
          m.current && (m.current.style.width = "0%"));
      },
      Xs = (v) => {
        Ve ||
          v === e.currency ||
          (ma.playClick(v === "creditos" ? 780 : 620),
          Ps(vo(e.levelId)),
          a((F) => ({ ...F, currency: v, bet: zs(F.levelId, F.bet, v) })));
      },
      EL = (v) => {
        Ve ||
          v === e.levelId ||
          (ma.playClick(v === "dificil" ? 760 : v === "medio" ? 660 : 580),
          Ps(vo(v)),
          a((F) => ({ ...F, levelId: v, bet: zs(v, F.bet, F.currency) })));
      },
      UL = (v) => {
        Ve ||
          v === e.bet ||
          (ma.playClick(540 + v), a((F) => ({ ...F, bet: v })));
      },
      qL = () => {
        ma.playClick(820);
        latestRef.current.onGoWallet();
      },
      Na = t === "RESULT" ? (f?.outcome ?? null) : null,
      zL = Ve
        ? "led-glow-cyan"
        : Na === "win"
          ? "led-glow-green"
          : Na === "near"
            ? "led-glow-amber"
            : Na === "miss"
              ? "led-glow-red"
              : "led-glow-idle",
      kL = Ve
        ? "border-cyan-400/55 animate-crono-pulse"
        : Na === "win"
          ? "border-emerald-400/80 shadow-[inset_0_0_36px_rgba(16,185,129,0.28),0_0_32px_rgba(16,185,129,0.3)] animate-crono-win"
          : Na === "near"
            ? "border-amber-400/75 shadow-[inset_0_0_32px_rgba(245,158,11,0.22),0_0_26px_rgba(245,158,11,0.24)] animate-crono-near"
            : Na === "miss"
              ? "border-rose-500/75 shadow-[inset_0_0_30px_rgba(244,63,94,0.22),0_0_24px_rgba(244,63,94,0.22)] animate-crono-shake"
              : dl
                ? "border-sky-400/30 shadow-[inset_0_2px_20px_rgba(0,0,0,0.8)]"
                : "border-white/12 shadow-[inset_0_2px_20px_rgba(0,0,0,0.75)]",
      NL = Ve
        ? dl
          ? "bg-gradient-to-r from-sky-500 via-fuchsia-400 to-white shadow-[0_0_12px_#38bdf8]"
          : "bg-gradient-to-r from-cyan-500 via-cyan-300 to-white shadow-[0_0_12px_#22d3ee]"
        : Na === "win"
          ? "bg-gradient-to-r from-emerald-500 via-emerald-300 to-white shadow-[0_0_12px_#34d399]"
          : Na === "near"
            ? "bg-gradient-to-r from-amber-500 via-amber-300 to-white shadow-[0_0_12px_#fbbf24]"
            : Na === "miss"
              ? "bg-gradient-to-r from-rose-600 via-rose-400 to-rose-200 shadow-[0_0_12px_#f43f5e]"
              : "bg-slate-600",
      HL = f ? Math.max(4, Math.min(96, 50 + (f.diffCenti / 25) * 46)) : 50;
    return (0, h.jsxs)("div", {
      className: `h-[100dvh] min-h-[580px] w-full flex flex-col items-center justify-center p-2 sm:p-4 overflow-y-auto text-slate-100 select-none transition-colors duration-500 ${fl ? "crono-bg" : "crono-bg-creditos"}`,
      children: [
        (0, h.jsx)("style", { children: PRECISION_CSS }),
        (0, h.jsx)("button", {
          type: "button",
          onClick: () => latestRef.current.onGoBack(),
          "aria-label": "Volver",
          className: "fixed top-3 left-3 z-[60] w-9 h-9 rounded-xl bg-black/60 border border-white/15 text-slate-100 flex items-center justify-center text-lg leading-none",
          children: "\u2190",
        }),
        (0, h.jsx)(TL, { burstKey: p, outcome: i }),
        A &&
          (0, h.jsx)(
            "div",
            {
              onClick: () => c(null),
              className:
                "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[3px] cursor-pointer",
              children: (0, h.jsx)("div", {
                className:
                  "animate-crono-center-win relative w-full max-w-[330px] rounded-3xl bg-gradient-to-b from-[#0b1f1c]/95 via-[#07131a]/95 to-[#060c16]/98 border-2 border-emerald-400/85 px-6 py-6 text-center shadow-[0_0_70px_rgba(16,185,129,0.48),0_24px_60px_rgba(0,0,0,0.85)]",
                children: (0, h.jsxs)("div", {
                  className: "animate-crono-center-float",
                  children: [
                    (0, h.jsx)("div", {
                      className:
                        "mx-auto w-14 h-14 rounded-2xl bg-gradient-to-b from-emerald-300/25 to-emerald-500/10 border border-emerald-300/60 flex items-center justify-center shadow-[0_0_24px_rgba(52,211,153,0.45)] mb-3",
                      children: (0, h.jsx)(fu, {
                        className: "w-8 h-8 text-emerald-300",
                      }),
                    }),
                    (0, h.jsx)("div", {
                      className:
                        "text-xs font-mono font-extrabold uppercase tracking-[0.18em] text-emerald-300",
                      children: "\xA1ACIERTO!",
                    }),
                    (0, h.jsxs)("div", {
                      className:
                        "mt-1.5 flex items-center justify-center gap-2 font-mono font-black text-4xl sm:text-5xl text-white tabular-nums led-glow-green",
                      children: [
                        (0, h.jsxs)("span", { children: ["+", fmtNum(A.currency, A.payout)] }),
                        (0, h.jsx)(ya, { currency: A.currency, size: 32 }),
                      ],
                    }),
                    (0, h.jsxs)("div", {
                      className:
                        "mt-2.5 text-xs sm:text-sm font-bold text-slate-200",
                      children: [
                        "Premio",
                        " ",
                        (0, h.jsxs)("span", {
                          className: "text-amber-300 font-mono",
                          children: ["\xD7", A.multiplier],
                        }),
                        " ",
                        "\xB7 Nivel ",
                        A.levelLabel,
                      ],
                    }),
                    (0, h.jsx)("div", {
                      className: "mt-1 text-[11px] text-slate-400",
                      children: "Toca o pulsa ESPACIO para continuar",
                    }),
                  ],
                }),
              }),
            },
            `center-win-${n}`,
          ),
        (0, h.jsxs)("main", {
          className:
            "crono-glass-card relative z-10 w-full max-w-[465px] rounded-2xl sm:rounded-3xl p-3 sm:p-5 flex flex-col gap-2.5 sm:gap-3.5",
          children: [
            (0, h.jsxs)("header", {
              className: "flex items-center justify-between gap-2",
              children: [
                (0, h.jsxs)("div", {
                  className: "flex items-center gap-2 min-w-0",
                  children: [
                    (0, h.jsx)("div", {
                      className: `w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${fl ? "bg-amber-400/12 border-amber-400/40 text-amber-300" : "bg-sky-400/14 border-sky-400/45 text-sky-300"}`,
                      children: (0, h.jsx)(go, { className: "w-4.5 h-4.5" }),
                    }),
                    (0, h.jsxs)("div", {
                      className: "min-w-0 leading-tight",
                      children: [
                        (0, h.jsx)("h1", {
                          className:
                            "font-display font-black text-base sm:text-lg tracking-tight text-white truncate",
                          children: "Precision Time",
                        }),
                        (0, h.jsx)("p", {
                          className: "text-[10px] text-slate-400 truncate",
                          children: dl
                            ? "Modo Cr\xE9ditos \xB7 Alta Dificultad"
                            : "Apuesta de precisi\xF3n",
                        }),
                      ],
                    }),
                  ],
                }),
                (0, h.jsxs)("div", {
                  className: "flex items-center gap-1.5 shrink-0",
                  children: [
                    (0, h.jsxs)("div", {
                      className: `flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/50 border transition-colors ${y ? "border-emerald-400 text-emerald-300" : "border-white/10 text-white"}`,
                      children: [
                        (0, h.jsx)(ya, { currency: e.currency, size: 15 }),
                        (0, h.jsx)("span", {
                          className:
                            "font-mono font-extrabold text-sm tabular-nums",
                          children: fmtNum(e.currency, Hs),
                        }),
                      ],
                    }),
                    (0, h.jsxs)("button", {
                      type: "button",
                      onClick: qL,
                      title: "Ir a la Caja",
                      className:
                        "h-8 px-2 rounded-xl bg-emerald-500/16 hover:bg-emerald-500/26 active:scale-95 border border-emerald-400/40 text-emerald-300 font-mono font-extrabold text-[11px] flex items-center gap-0.5 transition cursor-pointer whitespace-nowrap",
                      children: [
                        (0, h.jsx)(Lo, { className: "w-3 h-3 stroke-[2.8]" }),
                        (0, h.jsx)("span", { children: "Caja" }),
                      ],
                    }),
                    (0, h.jsx)("button", {
                      type: "button",
                      onClick: () => latestRef.current.onGoBack(),
                      title: "Salir del juego",
                      "aria-label": "Salir del juego",
                      className:
                        "h-8 px-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] active:scale-95 border border-white/15 text-slate-200 font-mono font-extrabold text-[11px] flex items-center gap-0.5 transition cursor-pointer whitespace-nowrap",
                      children: "Salir",
                    }),
                    (0, h.jsx)("button", {
                      type: "button",
                      onClick: () =>
                        a((v) => ({ ...v, soundEnabled: !v.soundEnabled })),
                      "aria-label": e.soundEnabled
                        ? "Silenciar sonido"
                        : "Activar sonido",
                      className:
                        "w-8 h-8 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 transition cursor-pointer",
                      children: e.soundEnabled
                        ? (0, h.jsx)(Co, { className: "w-4 h-4 text-cyan-300" })
                        : (0, h.jsx)(So, {
                            className: "w-4 h-4 text-slate-500",
                          }),
                    }),
                  ],
                }),
              ],
            }),
            (0, h.jsxs)("section", {
              className:
                "grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-black/45 border border-white/[0.08]",
              children: [
                (0, h.jsxs)("button", {
                  type: "button",
                  disabled: Ve,
                  onClick: () => Xs("oro"),
                  className: `flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-lg text-xs sm:text-sm font-extrabold transition-all cursor-pointer disabled:opacity-55 whitespace-nowrap ${fl ? "bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 text-slate-950 shadow-sm shadow-amber-500/25" : "text-slate-300 hover:text-white hover:bg-white/5"}`,
                  children: [
                    (0, h.jsx)(ya, { currency: "oro", size: 14 }),
                    (0, h.jsx)("span", { children: "Oro" }),
                  ],
                }),
                (0, h.jsxs)("button", {
                  type: "button",
                  disabled: Ve,
                  onClick: () => Xs("creditos"),
                  className: `flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-lg text-xs sm:text-sm font-extrabold transition-all cursor-pointer disabled:opacity-55 whitespace-nowrap ${dl ? "bg-gradient-to-b from-sky-300 via-sky-400 to-indigo-500 text-slate-950 shadow-sm shadow-sky-500/30" : "text-slate-300 hover:text-white hover:bg-white/5"}`,
                  children: [
                    (0, h.jsx)(ya, { currency: "creditos", size: 14 }),
                    (0, h.jsx)("span", {
                      children: "Cr\xE9ditos \xB7 Extremo",
                    }),
                  ],
                }),
              ],
            }),
            (0, h.jsx)("section", {
              "aria-label": "Nivel de velocidad",
              className:
                "grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-black/40 border border-white/[0.07]",
              children: Us.map((v) => {
                let F = e.levelId === v.id,
                  Mo = Sd(v.id, e.currency),
                  pa = Io(v.id, e.currency);
                return (0, h.jsxs)(
                  "button",
                  {
                    type: "button",
                    disabled: Ve,
                    onClick: () => EL(v.id),
                    className: `py-1.5 px-1.5 rounded-lg text-center transition-all cursor-pointer disabled:opacity-55 ${F ? `bg-white/[0.11] border ${v.accentBorder} shadow-sm` : "border border-transparent hover:bg-white/[0.04]"}`,
                    children: [
                      (0, h.jsx)("div", {
                        className: `text-xs font-extrabold leading-tight ${F ? "text-white" : "text-slate-300"}`,
                        children: v.label,
                      }),
                      (0, h.jsxs)("div", {
                        className:
                          "mt-0.5 text-[10px] font-mono text-slate-400 whitespace-nowrap",
                        children: [
                          (0, h.jsxs)("span", {
                            className: F ? v.accentText : "text-slate-300",
                            children: ["\xD7", Mo],
                          }),
                          (0, h.jsx)("span", {
                            className: "mx-1 text-slate-600",
                            children: "\xB7",
                          }),
                          (0, h.jsx)("span", { children: Id(pa) }),
                        ],
                      }),
                    ],
                  },
                  v.id,
                );
              }),
            }),
            (0, h.jsxs)("section", {
              className: "flex items-center gap-1.5",
              children: [
                (0, h.jsxs)("div", {
                  className: "leading-tight shrink-0",
                  children: [
                    (0, h.jsx)("div", {
                      className:
                        "text-[10px] font-bold uppercase tracking-wider text-slate-400",
                      children: "Apuesta",
                    }),
                    (0, h.jsxs)("div", {
                      className: "text-[9px] font-mono text-slate-500",
                      children: ["M\xEDn. ", fmtNum(e.currency, RL)],
                    }),
                  ],
                }),
                (0, h.jsx)("div", {
                  className: "grid grid-cols-4 gap-1.5 flex-1",
                  children: _s.map((v) => {
                    let F = e.bet === v;
                    return (0, h.jsxs)(
                      "button",
                      {
                        type: "button",
                        disabled: Ve,
                        onClick: () => UL(v),
                        className: `py-1.5 rounded-xl font-mono font-extrabold text-xs border flex items-center justify-center gap-1 transition cursor-pointer disabled:opacity-55 ${F ? (fl ? "bg-amber-400/20 border-amber-300/75 text-amber-200" : "bg-sky-400/20 border-sky-300/75 text-sky-200") : "bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]"}`,
                        children: [
                          (0, h.jsx)(ya, { currency: e.currency, size: 12 }),
                          (0, h.jsx)("span", { children: fmtNum(e.currency, v) }),
                        ],
                      },
                      v,
                    );
                  }),
                }),
              ],
            }),
            (0, h.jsxs)("section", {
              className:
                "grid grid-cols-3 gap-1.5 px-2.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08]",
              children: [
                (0, h.jsxs)("div", {
                  className: "flex items-center gap-1.5 min-w-0",
                  children: [
                    (0, h.jsx)(ho, {
                      className: "w-3.5 h-3.5 text-cyan-300 shrink-0",
                    }),
                    (0, h.jsxs)("div", {
                      className: "leading-tight min-w-0",
                      children: [
                        (0, h.jsx)("div", {
                          className:
                            "text-[9px] font-semibold uppercase tracking-wider text-slate-400",
                          children: "Meta",
                        }),
                        (0, h.jsxs)("div", {
                          className:
                            "font-mono font-black text-sm sm:text-base text-white tabular-nums",
                          children: [u.toFixed(2), "s"],
                        }),
                      ],
                    }),
                  ],
                }),
                (0, h.jsx)("div", {
                  className:
                    "flex items-center justify-center gap-1 border-x border-white/[0.07] px-1",
                  children:
                    e.streak > 0
                      ? (0, h.jsxs)("div", {
                          className:
                            "inline-flex items-center gap-1 text-amber-300 font-mono font-extrabold text-xs",
                          children: [
                            (0, h.jsx)(mo, {
                              className: "w-3.5 h-3.5 fill-amber-400/30",
                            }),
                            (0, h.jsxs)("span", {
                              children: ["\xD7", e.streak],
                            }),
                          ],
                        })
                      : (0, h.jsxs)("div", {
                          className: "text-center leading-tight",
                          children: [
                            (0, h.jsxs)("div", {
                              className:
                                "text-[9px] font-semibold uppercase tracking-wider text-slate-400 flex items-center justify-center gap-0.5",
                              children: [
                                (0, h.jsx)(po, { className: "w-2.5 h-2.5" }),
                                (0, h.jsx)("span", { children: "Vel." }),
                              ],
                            }),
                            (0, h.jsx)("div", {
                              className: `font-mono font-extrabold text-xs sm:text-sm tabular-nums ${dl ? "text-fuchsia-300" : "text-cyan-300"}`,
                              children: Id(Fs),
                            }),
                          ],
                        }),
                }),
                (0, h.jsxs)("div", {
                  className:
                    "flex items-center justify-end gap-1.5 text-right min-w-0",
                  children: [
                    (0, h.jsxs)("div", {
                      className: "leading-tight min-w-0",
                      children: [
                        (0, h.jsxs)("div", {
                          className:
                            "text-[9px] font-semibold uppercase tracking-wider text-slate-400",
                          children: ["Premio \xD7", Gs],
                        }),
                        (0, h.jsxs)("div", {
                          className:
                            "font-mono font-black text-sm sm:text-base text-emerald-300 tabular-nums inline-flex items-center gap-1",
                          children: [
                            (0, h.jsxs)("span", { children: ["+", fmtNum(e.currency, BL)] }),
                            (0, h.jsx)(ya, { currency: e.currency, size: 13 }),
                          ],
                        }),
                      ],
                    }),
                    (0, h.jsx)(fu, {
                      className:
                        "w-3.5 h-3.5 text-emerald-300 shrink-0 hidden sm:block",
                    }),
                  ],
                }),
              ],
            }),
            (0, h.jsxs)(
              "section",
              {
                className: `relative rounded-2xl bg-[#04070f] border px-3.5 py-4 sm:py-5 overflow-hidden transition-colors duration-200 ${kL}`,
                children: [
                  (0, h.jsx)("div", {
                    "aria-hidden": "true",
                    className:
                      "pointer-events-none absolute inset-0 opacity-[0.07]",
                    style: {
                      backgroundImage:
                        "repeating-linear-gradient(0deg, rgba(255,255,255,0.6) 0px, rgba(255,255,255,0.6) 1px, transparent 1px, transparent 4px)",
                    },
                  }),
                  dl &&
                    (0, h.jsxs)("div", {
                      className:
                        "relative flex items-center justify-center gap-1 text-[10px] font-bold text-fuchsia-300/90 mb-1",
                      children: [
                        (0, h.jsx)(xo, { className: "w-3 h-3" }),
                        (0, h.jsx)("span", {
                          children:
                            "Para el reloj en el centisegundo exacto \xB7 Reloj oculto al final",
                        }),
                      ],
                    }),
                  (0, h.jsxs)("div", {
                    className: "relative flex items-baseline justify-center",
                    children: [
                      (0, h.jsx)("span", {
                        "aria-hidden": "true",
                        className:
                          "pointer-events-none select-none font-mono font-black text-[3.3rem] sm:text-[4.3rem] leading-none tracking-tight text-white/[0.04] tabular-nums",
                        children: "88.88",
                      }),
                      (0, h.jsx)("span", {
                        ref: r,
                        className: `absolute font-mono font-black text-[3.3rem] sm:text-[4.3rem] leading-none tracking-tight tabular-nums transition-colors duration-150 ${zL}`,
                        children: f ? bo(f.stoppedCenti) : "00.00",
                      }),
                    ],
                  }),
                  (0, h.jsx)("div", {
                    className:
                      "relative mt-3.5 h-1.5 w-full rounded-full bg-white/[0.07] overflow-hidden",
                    children: (0, h.jsx)("div", {
                      ref: m,
                      className: `h-full rounded-full transition-colors duration-150 ${NL}`,
                      style: {
                        width: f
                          ? `${Math.min(100, (f.stoppedCenti / (f.targetSeconds * 100)) * 100)}%`
                          : "0%",
                      },
                    }),
                  }),
                  (0, h.jsxs)("div", {
                    className:
                      "mt-2.5 flex items-center justify-between gap-2 text-[10px] font-mono text-slate-500",
                    children: [
                      (0, h.jsx)("span", { children: "-0.25s" }),
                      (0, h.jsxs)("div", {
                        className:
                          "relative flex-1 h-2 rounded-full bg-white/[0.06] overflow-hidden",
                        children: [
                          fl &&
                            (0, h.jsx)("div", {
                              className:
                                "absolute inset-y-0 bg-amber-400/25 border-x border-amber-400/45",
                              style: { left: "40.8%", width: "18.4%" },
                            }),
                          (0, h.jsx)("div", {
                            className:
                              "absolute inset-y-0 left-1/2 -translate-x-1/2 w-0.5 bg-emerald-400",
                          }),
                          t === "RESULT" &&
                            f &&
                            (0, h.jsx)("div", {
                              className: `absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full border border-white transition-all ${f.outcome === "win" ? "bg-emerald-400 shadow-[0_0_10px_#34d399]" : f.outcome === "near" ? "bg-amber-400 shadow-[0_0_10px_#fbbf24]" : "bg-rose-500 shadow-[0_0_10px_#f43f5e]"}`,
                              style: { left: `${HL}%` },
                            }),
                        ],
                      }),
                      (0, h.jsx)("span", { children: "+0.25s" }),
                    ],
                  }),
                ],
              },
              n,
            ),
            (0, h.jsx)("div", {
              className:
                "min-h-[38px] flex items-center justify-center text-center",
              children:
                t === "RESULT" && f
                  ? (0, h.jsx)(
                      "div",
                      {
                        className: `animate-crono-toast w-full px-3 py-1.5 rounded-xl border text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 ${f.outcome === "win" ? "bg-emerald-500/15 border-emerald-400/45 text-emerald-200" : f.outcome === "near" ? "bg-amber-500/15 border-amber-400/45 text-amber-200" : "bg-rose-500/15 border-rose-500/40 text-rose-200"}`,
                        children:
                          f.outcome === "win"
                            ? (0, h.jsxs)(h.Fragment, {
                                children: [
                                  (0, h.jsx)("span", {
                                    children: "\xA1ACIERTO! Ganaste",
                                  }),
                                  (0, h.jsxs)("strong", {
                                    className: "font-mono text-emerald-300",
                                    children: ["+", fmtNum(f.currency, f.payout)],
                                  }),
                                  (0, h.jsx)(ya, {
                                    currency: f.currency,
                                    size: 14,
                                  }),
                                ],
                              })
                            : f.outcome === "near"
                              ? (0, h.jsxs)(h.Fragment, {
                                  children: [
                                    (0, h.jsxs)("span", {
                                      children: [
                                        "\xA1CASI! (",
                                        yd(f.diffCenti),
                                        ") \xB7 Reembolso",
                                      ],
                                    }),
                                    (0, h.jsxs)("strong", {
                                      className: "font-mono text-amber-300",
                                      children: ["+", fmtNum(f.currency, f.payout)],
                                    }),
                                    (0, h.jsx)(ya, {
                                      currency: f.currency,
                                      size: 14,
                                    }),
                                  ],
                                })
                              : (0, h.jsxs)("span", {
                                  children: [
                                    f.diffCenti < 0
                                      ? "\xA1Muy pronto!"
                                      : "\xA1Te pasaste!",
                                    " (",
                                    (0, h.jsx)("strong", {
                                      className: "font-mono",
                                      children: yd(f.diffCenti),
                                    }),
                                    ")",
                                  ],
                                }),
                      },
                      `toast-${n}`,
                    )
                  : Ve
                    ? (0, h.jsxs)("p", {
                        className:
                          "text-xs sm:text-sm font-semibold text-cyan-300/95",
                        children: [
                          "Det\xE9n en",
                          " ",
                          (0, h.jsxs)("strong", {
                            className: "font-mono text-white",
                            children: [u.toFixed(2), "s"],
                          }),
                          " ",
                          "\xB7 Velocidad ",
                          Id(Fs),
                        ],
                      })
                    : (0, h.jsx)("p", {
                        className: "text-[11px] sm:text-xs text-slate-400",
                        children: fl
                          ? "Para el centisegundo exacto para multiplicar \xB7 \xB10.05s recupera tu apuesta"
                          : "En Cr\xE9ditos no hay reembolso y el reloj acelera y se desvanece",
                      }),
            }),
            (0, h.jsx)("button", {
              type: "button",
              onTouchStart: (v) => {
                (v.preventDefault(), Ao());
              },
              onMouseDown: (v) => {
                v.button === 0 && Ao();
              },
              className: `w-full h-13 sm:h-15 rounded-2xl font-display font-black text-base sm:text-xl tracking-wider uppercase flex items-center justify-center gap-2 cursor-pointer touch-manipulation ${Ve ? "btn-arcade-red text-white" : "btn-arcade-green text-slate-950"}`,
              children: Ve
                ? (0, h.jsx)("span", { children: "\xA1DETENER!" })
                : OL
                  ? (0, h.jsxs)(h.Fragment, {
                      children: [
                        (0, h.jsxs)("span", {
                          children: ["JUGAR \xB7 ", fmtNum(e.currency, e.bet)],
                        }),
                        (0, h.jsx)(ya, { currency: e.currency, size: 18 }),
                      ],
                    })
                  : (0, h.jsxs)("span", { children: "IR A LA CAJA" }),
            }),
            (0, h.jsxs)("section", {
              className: "pt-1 border-t border-white/[0.07]",
              children: [
                (0, h.jsxs)("div", {
                  className:
                    "flex items-center justify-between text-[10px] sm:text-[11px] text-slate-400 mb-1.5",
                  children: [
                    (0, h.jsx)("span", {
                      className: "font-semibold uppercase tracking-wider",
                      children: "\xDAltimos 4 intentos",
                    }),
                    (0, h.jsxs)("span", {
                      className: "font-mono tabular-nums",
                      children: [
                        "Exactos: ",
                        (0, h.jsx)("strong", {
                          className: "text-emerald-300",
                          children: e.exactWins,
                        }),
                      ],
                    }),
                  ],
                }),
                e.history.length === 0
                  ? (0, h.jsx)("div", {
                      className:
                        "py-2 text-center text-[11px] text-slate-500 rounded-xl bg-black/25 border border-white/[0.04]",
                      children:
                        "Toca JUGAR o pulsa ESPACIO para tu primer intento",
                    })
                  : (0, h.jsx)("div", {
                      className: "grid grid-cols-2 gap-1.5",
                      children: e.history
                        .slice(0, 4)
                        .map((v) =>
                          (0, h.jsxs)(
                            "div",
                            {
                              className: `px-2 py-1.5 rounded-xl border flex items-center justify-between gap-1 text-xs ${v.outcome === "win" ? "bg-emerald-500/[0.08] border-emerald-400/30" : v.outcome === "near" ? "bg-amber-500/[0.08] border-amber-400/30" : "bg-white/[0.02] border-white/[0.06]"}`,
                              children: [
                                (0, h.jsxs)("div", {
                                  className: "min-w-0 leading-tight",
                                  children: [
                                    (0, h.jsxs)("div", {
                                      className:
                                        "font-mono font-bold text-slate-100 text-[11px] tabular-nums",
                                      children: [
                                        bo(v.stoppedCenti),
                                        "s",
                                        (0, h.jsxs)("span", {
                                          className:
                                            "text-[9px] text-slate-500 font-normal ml-0.5",
                                          children: ["/", v.targetSeconds, "s"],
                                        }),
                                      ],
                                    }),
                                    (0, h.jsx)("div", {
                                      className: `text-[10px] font-mono tabular-nums ${v.outcome === "win" ? "text-emerald-300" : v.outcome === "near" ? "text-amber-300" : "text-rose-400"}`,
                                      children: yd(v.diffCenti),
                                    }),
                                  ],
                                }),
                                (0, h.jsxs)("div", {
                                  className: `inline-flex items-center gap-0.5 font-mono font-extrabold text-[11px] tabular-nums shrink-0 ${v.outcome === "win" ? "text-emerald-300" : v.outcome === "near" ? "text-amber-300" : "text-rose-400/85"}`,
                                  children: [
                                    (0, h.jsx)("span", {
                                      children:
                                        v.outcome === "win"
                                          ? `+${fmtNum(v.currency, v.payout)}`
                                          : v.outcome === "near"
                                            ? `=${fmtNum(v.currency, v.payout)}`
                                            : `-${fmtNum(v.currency, v.bet)}`,
                                    }),
                                    (0, h.jsx)(ya, {
                                      currency: v.currency,
                                      size: 11,
                                    }),
                                  ],
                                }),
                              ],
                            },
                            v.id,
                          ),
                        ),
                    }),
              ],
            }),
          ],
        }),
      ],
    });
  }
