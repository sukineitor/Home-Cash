// @ts-nocheck
// Garra Gold: diseño del archivo de referencia, economía de Home Cash.
import { winRateFor } from '../../utils/odds';
import * as React from 'react';
import * as jsxRuntime from 'react/jsx-runtime';
import { formatCreditsLabel } from '../../utils/storage';

export interface GarraGoldGameProps {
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

export const GARRA_CSS = `.coin-bg-oro,.scratch-bg-oro{background:radial-gradient(66% 52% at 44% 26%,#d0983436 0%,#0000 62%),radial-gradient(52% 46% at 84% 80%,#844e1226 0%,#0000 60%),linear-gradient(#0b0e17 0%,#080b12 56%,#05070c 100%)}.coin-bg-creditos,.scratch-bg-creditos{background:radial-gradient(66% 52% at 44% 26%,#388ae03b 0%,#0000 62%),radial-gradient(52% 46% at 84% 80%,#1c42982b 0%,#0000 60%),linear-gradient(#080e1c 0%,#060a15 56%,#04070e 100%)}.arena-shell-oro{background:radial-gradient(85% 58% at 50% 18%,#f6cc6c21 0%,#0000 66%),radial-gradient(70% 42% at 50% 96%,#b478201a 0%,#0000 70%),linear-gradient(170deg,#171410 0%,#100e0c 52%,#15110c 100%);box-shadow:0 30px 76px #000000c2,0 0 0 1px #e8ba5a57,inset 0 1px #ffeeb83d}.arena-shell-creditos{background:radial-gradient(85% 58% at 50% 18%,#60aeff26 0%,#0000 66%),radial-gradient(70% 42% at 50% 96%,#2563eb1f 0%,#0000 70%),linear-gradient(170deg,#0f1626 0%,#0a0f1c 52%,#0d1526 100%);box-shadow:0 30px 76px #000000c7,0 0 0 1px #66aefc5c,inset 0 1px #c4e2ff3d}.coin-perspective{perspective:1100px}.coin-3d-body{transform-style:preserve-3d;will-change:transform}.coin-face-layer{backface-visibility:hidden}@keyframes impactRingExpand{0%{opacity:.92;transform:scale(.55)}to{opacity:0;transform:scale(1.95)}}@keyframes resultPopIn{0%{opacity:0;transform:translateY(8px)scale(.92)}60%{opacity:1;transform:translateY(-2px)scale(1.03)}to{opacity:1;transform:translateY(0)scale(1)}}@keyframes idleCoinFloat{0%,to{transform:translateY(0)}50%{transform:translateY(-7px)}}@keyframes sheenGlide{0%{transform:translate(-160%)skew(-24deg)}to{transform:translate(260%)skew(-24deg)}}.animate-impact-ring{animation:.68s cubic-bezier(.16,1,.3,1) forwards impactRingExpand}.animate-result-pop{animation:.36s cubic-bezier(.16,1,.3,1) forwards resultPopIn}.animate-coin-float{animation:3.6s ease-in-out infinite idleCoinFloat}.animate-sheen-glide{animation:4.8s cubic-bezier(.25,.8,.25,1) infinite sheenGlide}.ocean-bg-oro{background:radial-gradient(68% 50% at 44% 18%,#1492b838 0%,#0000 62%),radial-gradient(54% 44% at 78% 24%,#e0a83824 0%,#0000 58%),radial-gradient(56% 48% at 80% 86%,#0c4a6e33 0%,#0000 62%),linear-gradient(#061321 0%,#050d18 54%,#030811 100%)}.ocean-bg-creditos{background:radial-gradient(68% 50% at 44% 18%,#3898f03d 0%,#0000 62%),radial-gradient(54% 44% at 78% 24%,#0ea5e929 0%,#0000 58%),radial-gradient(56% 48% at 80% 86%,#1d4ed833 0%,#0000 62%),linear-gradient(#051126 0%,#040b1a 54%,#030712 100%)}.ocean-tank-oro{box-shadow:0 28px 72px #000000b8,0 0 0 1px #e8ba5a52,inset 0 1px #ffeeb83d}.ocean-tank-creditos{box-shadow:0 28px 72px #000000bd,0 0 0 1px #60aefc5c,inset 0 1px #c4e2ff3d}@keyframes catchBannerIn{0%{opacity:0;transform:translateY(12px)scale(.95)}65%{opacity:1;transform:translateY(-2px)scale(1.015)}to{opacity:1;transform:translateY(0)scale(1)}}.animate-catch-banner{animation:.38s cubic-bezier(.16,1,.3,1) forwards catchBannerIn}.vault-bg-oro{background:radial-gradient(64% 48% at 45% 20%,#eaa82e33 0%,#0000 60%),radial-gradient(52% 46% at 84% 78%,#92400e2b 0%,#0000 60%),linear-gradient(#100c09 0%,#0b0908 56%,#060505 100%)}.vault-bg-creditos{background:radial-gradient(64% 48% at 45% 20%,#3898f838 0%,#0000 60%),radial-gradient(52% 46% at 84% 78%,#1e40af2e 0%,#0000 60%),linear-gradient(#070e1f 0%,#060a16 56%,#04060d 100%)}.vault-chamber-oro{background:radial-gradient(78% 54% at 50% 18%,#f5b94224 0%,#0000 68%),radial-gradient(68% 44% at 50% 96%,#b4601424 0%,#0000 72%),linear-gradient(175deg,#18120c 0%,#110d0a 54%,#150f0a 100%);box-shadow:0 28px 74px #000000c7,0 0 0 1px #e8b65457,inset 0 1px #ffecb238}.vault-chamber-creditos{background:radial-gradient(78% 54% at 50% 18%,#60aeff29 0%,#0000 68%),radial-gradient(68% 44% at 50% 96%,#2563eb24 0%,#0000 72%),linear-gradient(175deg,#0d1527 0%,#090f1d 54%,#0c1425 100%);box-shadow:0 28px 74px #000000c7,0 0 0 1px #60aefc5c,inset 0 1px #c4e2ff38}@keyframes chestShuffleDrop{0%{opacity:0;transform:translateY(-22px)scale(.86)}65%{opacity:1;transform:translateY(4px)scale(1.04)}to{opacity:1;transform:translateY(0)scale(1)}}@keyframes chestRumble{0%,to{transform:translate(0)rotate(0)scale(1.05)}15%{transform:translate(-4px,-2px)rotate(-3.5deg)scale(1.07)}30%{transform:translate(4px,1px)rotate(3.5deg)scale(1.04)}45%{transform:translate(-5px,-3px)rotate(-4deg)scale(1.09)}60%{transform:translate(5px,1px)rotate(4deg)scale(1.05)}75%{transform:translate(-3px,-4px)rotate(-2.5deg)scale(1.11)}90%{transform:translate(3px,-2px)rotate(2.5deg)scale(1.08)}}@keyframes chestTreasureRise{0%{opacity:0;transform:translateY(16px)scale(.6)}60%{opacity:1;transform:translateY(-5px)scale(1.08)}to{opacity:1;transform:translateY(0)scale(1)}}@keyframes chestRaysSpin{0%{transform:rotate(0)}to{transform:rotate(360deg)}}@keyframes dustPuffRise{0%{opacity:.78;transform:translateY(8px)scale(.72)}to{opacity:0;transform:translateY(-22px)scale(1.38)}}.animate-chest-drop{animation:.42s cubic-bezier(.16,1,.3,1) both chestShuffleDrop}.animate-chest-rumble{animation:.38s ease-in-out infinite chestRumble}.animate-treasure-rise{animation:.46s cubic-bezier(.16,1,.3,1) forwards chestTreasureRise}.animate-chest-rays{animation:14s linear infinite chestRaysSpin}.animate-dust-puff{animation:.95s ease-out forwards dustPuffRise}.imperial-bg-oro{background:radial-gradient(68% 50% at 44% 18%,#eaae3436 0%,#0000 62%),radial-gradient(52% 44% at 86% 80%,#10805c24 0%,#0000 60%),radial-gradient(46% 42% at 14% 78%,#be185d1f 0%,#0000 60%),linear-gradient(#0b0d17 0%,#070912 56%,#04050a 100%)}.imperial-bg-creditos{background:radial-gradient(68% 50% at 44% 18%,#3898f83b 0%,#0000 62%),radial-gradient(52% 44% at 86% 80%,#1e40af2e 0%,#0000 60%),radial-gradient(46% 42% at 14% 78%,#0ea5e921 0%,#0000 60%),linear-gradient(#070d1d 0%,#050916 56%,#03060e 100%)}.imperial-stage-oro{background:radial-gradient(74% 60% at 50% 42%,#f5be4821 0%,#0000 68%),radial-gradient(64% 40% at 50% 100%,#b478201f 0%,#0000 72%),linear-gradient(175deg,#13131d 0%,#0b0c14 54%,#100e12 100%);box-shadow:0 30px 78px #000c,0 0 0 1px #eabc5a57,inset 0 1px #fff0bc38}.imperial-stage-creditos{background:radial-gradient(74% 60% at 50% 42%,#60aeff26 0%,#0000 68%),radial-gradient(64% 40% at 50% 100%,#2563eb21 0%,#0000 72%),linear-gradient(175deg,#0d1527 0%,#080d1a 54%,#0b1222 100%);box-shadow:0 30px 78px #000c,0 0 0 1px #60aefc5c,inset 0 1px #c4e2ff38}@keyframes imperialWinPulse{0%,to{opacity:.72;transform:scale(.98)}50%{opacity:1;transform:scale(1.04)}}.animate-imperial-win{animation:1.6s ease-in-out infinite imperialWinPulse}.arcade-bg-oro{background:radial-gradient(68% 50% at 44% 18%,#f5b23433 0%,#0000 62%),radial-gradient(52% 46% at 84% 78%,#db277724 0%,#0000 60%),radial-gradient(46% 42% at 14% 78%,#38bdf81f 0%,#0000 60%),linear-gradient(#0c0e1c 0%,#080914 56%,#05060c 100%)}.arcade-bg-creditos{background:radial-gradient(68% 50% at 44% 18%,#3898f83b 0%,#0000 62%),radial-gradient(52% 46% at 84% 78%,#7c3aed29 0%,#0000 60%),radial-gradient(46% 42% at 14% 78%,#0ea5e924 0%,#0000 60%),linear-gradient(#070d1f 0%,#050917 56%,#03060e 100%)}.claw-cabinet-oro{box-shadow:0 30px 80px #000c,0 0 0 1px #f5c0545c,inset 0 1px #fff0be40}.claw-cabinet-creditos{box-shadow:0 30px 80px #000000d1,0 0 0 1px #60aefc61,inset 0 1px #c4e2ff40}@media (prefers-reduced-motion:reduce){.animate-impact-ring,.animate-result-pop,.animate-coin-float,.animate-sheen-glide,.animate-catch-banner,.animate-chest-drop,.animate-chest-rumble,.animate-treasure-rise,.animate-chest-rays,.animate-dust-puff,.animate-imperial-win{animation:none!important}}`;

  var K = React;
  var Qr = React;
  var Eh = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
    Vx = (e) =>
      e.replace(/^([A-Z])|[\s-_]+(\w)/g, (a, t, l) =>
        l ? l.toUpperCase() : t.toLowerCase(),
      ),
    ls = (e) => {
      let a = Vx(e);
      return a.charAt(0).toUpperCase() + a.slice(1);
    },
    jr = (...e) =>
      e
        .filter((a, t, l) => !!a && a.trim() !== "" && l.indexOf(a) === t)
        .join(" ")
        .trim(),
    Uh = (e) => {
      for (let a in e)
        if (a.startsWith("aria-") || a === "role" || a === "title") return !0;
    };
  var Po = React;
  var zh = {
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
  var Nh = (0, Po.forwardRef)(
    (
      {
        color: e = "currentColor",
        size: a = 24,
        strokeWidth: t = 2,
        absoluteStrokeWidth: l,
        className: u = "",
        children: o,
        iconNode: f,
        ...r
      },
      d,
    ) =>
      (0, Po.createElement)(
        "svg",
        {
          ref: d,
          ...zh,
          width: a,
          height: a,
          stroke: e,
          strokeWidth: l ? (Number(t) * 24) / Number(a) : t,
          className: jr("lucide", u),
          ...(!o && !Uh(r) && { "aria-hidden": "true" }),
          ...r,
        },
        [
          ...f.map(([i, c]) => (0, Po.createElement)(i, c)),
          ...(Array.isArray(o) ? o : [o]),
        ],
      ),
  );
  var pe = (e, a) => {
    let t = (0, Qr.forwardRef)(({ className: l, ...u }, o) =>
      (0, Qr.createElement)(Nh, {
        ref: o,
        iconNode: a,
        className: jr(`lucide-${Eh(ls(e))}`, `lucide-${e}`, l),
        ...u,
      }),
    );
    return ((t.displayName = ls(e)), t);
  };
  var Xx = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]],
    _o = pe("chevron-left", Xx);
  var Yx = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]],
    Go = pe("chevron-right", Yx);
  var jx = [
      ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
      ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
      ["path", { d: "M12 17h.01", key: "p32p05" }],
    ],
    Va = pe("circle-question-mark", jx);
  var Qx = [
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
    Fo = pe("history", Qx);
  var Zx = [
      [
        "path",
        {
          d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
          key: "10ikf1",
        },
      ],
    ],
    Vo = pe("play", Zx);
  var Kx = [
      [
        "path",
        {
          d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
          key: "1357e3",
        },
      ],
      ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
    ],
    Xo = pe("rotate-ccw", Kx);
  var Wx = [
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
    ul = pe("sparkles", Wx);
  var Jx = [
      [
        "rect",
        { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" },
      ],
    ],
    Yo = pe("square", Jx);
  var $x = [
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
    kl = pe("trophy", $x);
  var eC = [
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
    jo = pe("volume-2", eC);
  var aC = [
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
    Qo = pe("volume-x", aC);
  var tC = [
      ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
      ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
    ],
    El = pe("x", tC);
  var qh = "garra_gold_arcade_v1",
    os = [10, 25, 50, 100],
    Hh = [10, 20, 30],
    Ph = [1, 1.5, 2],
    us = { oro: 4655, creditos: 2500 },
    Ko = [
      {
        id: "llavero",
        creditMultiplier: 1,
        name: "Llavero Estrella",
        category: "Llavero",
        rarity: "comun",
        rarityLabel: "Com\xFAn",
        multiplier: 2,
        catchChance: 0.45,
        pileWeight: 26,
        radius: 22,
        accentHex: "#38bdf8",
        textClass: "text-sky-300",
        description:
          "Llavero met\xE1lico con estrella esmaltada, ligero y f\xE1cil de sujetar.",
      },
      {
        id: "pollito",
        creditMultiplier: 1,
        name: "Pollito Peluche",
        category: "Peluche",
        rarity: "comun",
        rarityLabel: "Com\xFAn",
        multiplier: 2,
        catchChance: 0.45,
        pileWeight: 22,
        radius: 24,
        accentHex: "#fde047",
        textClass: "text-yellow-300",
        description: "Tierno pollito mullido con mejillas rosadas.",
      },
      {
        id: "osito",
        creditMultiplier: 2,
        name: "Osito Miel",
        category: "Osito",
        rarity: "comun",
        rarityLabel: "Com\xFAn",
        multiplier: 3,
        catchChance: 0.3,
        pileWeight: 20,
        radius: 26,
        accentHex: "#fb923c",
        textClass: "text-orange-300",
        description:
          "Cl\xE1sico osito de peluche con mo\xF1o rojo de colecci\xF3n.",
      },
      {
        id: "conejito",
        creditMultiplier: 3,
        name: "Conejito Kawaii",
        category: "Peluche",
        rarity: "poco_comun",
        rarityLabel: "Poco com\xFAn",
        multiplier: 4,
        catchChance: 0.225,
        pileWeight: 14,
        radius: 26,
        accentHex: "#f472b6",
        textClass: "text-pink-300",
        description:
          "Conejito rosa pastel con orejas suaves y gran recompensa.",
      },
      {
        id: "capsula",
        creditMultiplier: 3,
        name: "C\xE1psula Dorada",
        category: "Sorpresa",
        rarity: "raro",
        rarityLabel: "Raro",
        multiplier: 5,
        catchChance: 0.18,
        pileWeight: 9,
        radius: 24,
        accentHex: "#a78bfa",
        textClass: "text-violet-300",
        description:
          "Esfera sorpresa brillante rellena de premios de alto valor.",
      },
      {
        id: "panda",
        creditMultiplier: 5,
        name: "Panda Imperial",
        category: "Peluche",
        rarity: "epico",
        rarityLabel: "\xC9pico",
        multiplier: 8,
        catchChance: 0.1125,
        pileWeight: 6,
        radius: 28,
        accentHex: "#34d399",
        textClass: "text-emerald-300",
        description: "Exclusivo panda de felpa con coronita real.",
      },
      {
        id: "osito_rey",
        creditMultiplier: 10,
        name: "Osito Rey 24K",
        category: "Edici\xF3n Oro",
        rarity: "legendario",
        rarityLabel: "Legendario",
        multiplier: 15,
        catchChance: 0.06,
        pileWeight: 3,
        radius: 30,
        accentHex: "#fbbf24",
        textClass: "text-amber-300",
        description:
          "El peluche dorado m\xE1s codiciado de toda la m\xE1quina.",
      },
    ],
    Ia = Ko.reduce((e, a) => ((e[a.id] = a), e), {}),
    _h = {
      llavero: 0,
      pollito: 0,
      osito: 0,
      conejito: 0,
      capsula: 0,
      panda: 0,
      osito_rey: 0,
    },
    Gh = {
      totalPlays: 0,
      totalWins: 0,
      biggestMultiplier: 0,
      biggestPayout: 0,
      currentStreak: 0,
      bestStreak: 0,
      totalWagered: 0,
      totalWon: 0,
    },
    Zo = {
          currency: "oro",
      bet: 25,
      speed: 1,
      soundEnabled: !0,
      collection: { ..._h },
      history: [],
      stats: { ...Gh },
    };
  function Fh() {
    if (typeof window < "u" && window.crypto?.getRandomValues) {
      let e = new Uint32Array(1);
      return (window.crypto.getRandomValues(e), e[0] / 4294967296);
    }
    return Math.random();
  }
  function Vh() {
    let e = Ko.reduce((t, l) => t + l.pileWeight, 0),
      a = Fh() * e;
    for (let t of Ko) {
      if (a < t.pileWeight) return t.id;
      a -= t.pileWeight;
    }
    return "osito";
  }
  function Xh(e, a = 1, cur = "creditos") {
    // Primero se decide si la garra atrapa un premio (oro: 70%; créditos: 40%).
    return Fh() < winRateFor(cur);
  }
  function Yh(e) {
    let a = Ia[e.targetPrizeId] || Ia.llavero,
      t = e.won ? payoutFor(e.currency, e.bet, prizeMult(a, e.currency)) : 0;
    return {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: Date.now(),
      currency: e.currency,
      bet: e.bet,
      targetPrizeId: e.targetPrizeId,
      prizeName: e.miss ? "Sin premio" : a.name,
      won: e.won,
      multiplier: e.won ? prizeMult(a, e.currency) : 0,
      payout: t,
    };
  }
  function Wo(e) {
    switch (e) {
      case "legendario":
        return "text-amber-300";
      case "epico":
        return "text-emerald-300";
      case "raro":
        return "text-violet-300";
      case "poco_comun":
        return "text-pink-300";
      default:
        return "text-sky-300";
    }
  }
  function jh() {
    if (typeof window > "u") return Zo;
    try {
      let e = window.localStorage.getItem(qh);
      if (!e) return Zo;
      let a = JSON.parse(e),
        t =
          typeof a.balances?.oro == "number" && Number.isFinite(a.balances.oro)
            ? Math.max(0, Math.floor(a.balances.oro))
            : us.oro,
        l =
          typeof a.balances?.creditos == "number" &&
          Number.isFinite(a.balances.creditos)
            ? Math.max(0, Math.floor(a.balances.creditos))
            : us.creditos,
        u = a.currency === "creditos" ? "creditos" : "oro",
        o = a.speed === 1.5 || a.speed === 2 ? a.speed : 1,
        f = typeof a.bet == "number" ? a.bet : 25;
      return {
                currency: u,
        bet: f,
        speed: o,
        soundEnabled: a.soundEnabled !== !1,
        collection: { ..._h, ...(a.collection ?? {}) },
        history: Array.isArray(a.history) ? a.history.slice(0, 40) : [],
        stats: { ...Gh, ...(a.stats ?? {}) },
      };
    } catch {
      return Zo;
    }
  }
  function Qh(e) {
    if (!(typeof window > "u"))
      try {
        window.localStorage.setItem(qh, JSON.stringify(e));
      } catch {}
  }
  function sa(e) {
    return Math.floor(e).toLocaleString("es-ES");
  }
  function ol(e) {
    return Number.isInteger(e) ? `${e}\xD7` : `${e.toFixed(1)}\xD7`;
  }
  var fs = class {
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
      playSelect(a = 600) {
        let t = this.getContext();
        if (!t) return;
        let l = t.currentTime,
          u = t.createOscillator(),
          o = t.createGain();
        ((u.type = "triangle"),
          u.frequency.setValueAtTime(a, l),
          u.frequency.exponentialRampToValueAtTime(a * 1.24, l + 0.04),
          o.gain.setValueAtTime(0.05, l),
          o.gain.exponentialRampToValueAtTime(0.001, l + 0.055),
          u.connect(o),
          o.connect(t.destination),
          u.start(l),
          u.stop(l + 0.06));
      }
      playDropMotor() {
        let a = this.getContext();
        if (!a) return;
        let t = a.currentTime,
          l = a.createOscillator(),
          u = a.createGain();
        ((l.type = "sawtooth"),
          l.frequency.setValueAtTime(240, t),
          l.frequency.linearRampToValueAtTime(165, t + 0.36));
        let o = a.createBiquadFilter();
        ((o.type = "lowpass"),
          o.frequency.setValueAtTime(520, t),
          u.gain.setValueAtTime(0.001, t),
          u.gain.linearRampToValueAtTime(0.032, t + 0.04),
          u.gain.exponentialRampToValueAtTime(0.001, t + 0.38),
          l.connect(o),
          o.connect(u),
          u.connect(a.destination),
          l.start(t),
          l.stop(t + 0.4));
      }
      playClawClamp() {
        let a = this.getContext();
        if (!a) return;
        let t = a.currentTime,
          l = a.createOscillator(),
          u = a.createGain();
        ((l.type = "square"),
          l.frequency.setValueAtTime(840, t),
          l.frequency.exponentialRampToValueAtTime(260, t + 0.055),
          u.gain.setValueAtTime(0.045, t),
          u.gain.exponentialRampToValueAtTime(0.001, t + 0.065),
          l.connect(u),
          u.connect(a.destination),
          l.start(t),
          l.stop(t + 0.07));
      }
      playLiftMotor() {
        let a = this.getContext();
        if (!a) return;
        let t = a.currentTime,
          l = a.createOscillator(),
          u = a.createGain();
        ((l.type = "triangle"),
          l.frequency.setValueAtTime(190, t),
          l.frequency.linearRampToValueAtTime(310, t + 0.42),
          u.gain.setValueAtTime(0.001, t),
          u.gain.linearRampToValueAtTime(0.042, t + 0.05),
          u.gain.exponentialRampToValueAtTime(0.001, t + 0.44),
          l.connect(u),
          u.connect(a.destination),
          l.start(t),
          l.stop(t + 0.46));
      }
      playSlipMiss() {
        let a = this.getContext();
        if (!a) return;
        let t = a.currentTime,
          l = a.createOscillator(),
          u = a.createGain();
        ((l.type = "triangle"),
          l.frequency.setValueAtTime(640, t),
          l.frequency.exponentialRampToValueAtTime(320, t + 0.04),
          u.gain.setValueAtTime(0.05, t),
          u.gain.exponentialRampToValueAtTime(0.001, t + 0.05),
          l.connect(u),
          u.connect(a.destination),
          l.start(t),
          l.stop(t + 0.055));
        let o = a.createOscillator(),
          f = a.createGain();
        ((o.type = "sine"),
          o.frequency.setValueAtTime(420, t + 0.04),
          o.frequency.exponentialRampToValueAtTime(145, t + 0.34),
          f.gain.setValueAtTime(0.055, t + 0.04),
          f.gain.exponentialRampToValueAtTime(0.001, t + 0.36),
          o.connect(f),
          f.connect(a.destination),
          o.start(t + 0.04),
          o.stop(t + 0.38));
      }
      playPlushBounce() {
        let a = this.getContext();
        if (!a) return;
        let t = a.currentTime,
          l = a.createOscillator(),
          u = a.createGain();
        ((l.type = "sine"),
          l.frequency.setValueAtTime(155, t),
          l.frequency.exponentialRampToValueAtTime(78, t + 0.11),
          u.gain.setValueAtTime(0.075, t),
          u.gain.exponentialRampToValueAtTime(0.001, t + 0.13),
          l.connect(u),
          u.connect(a.destination),
          l.start(t),
          l.stop(t + 0.14));
      }
      playPrizeWin(a) {
        let t = this.getContext();
        if (!t) return;
        let l = t.currentTime,
          o = {
            comun: [523.25, 659.25, 783.99, 1046.5],
            poco_comun: [587.33, 739.99, 880, 1174.66],
            raro: [523.25, 659.25, 783.99, 1046.5, 1318.51],
            epico: [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98],
            legendario: [
              523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98, 2093,
            ],
          }[a];
        o.forEach((f, r) => {
          let d = l + r * 0.052,
            i = t.createOscillator(),
            c = t.createGain();
          ((i.type = r >= o.length - 2 ? "triangle" : "sine"),
            i.frequency.setValueAtTime(f, d),
            c.gain.setValueAtTime(0.001, d),
            c.gain.linearRampToValueAtTime(0.09, d + 0.012),
            c.gain.exponentialRampToValueAtTime(0.001, d + 0.42),
            i.connect(c),
            c.connect(t.destination),
            i.start(d),
            i.stop(d + 0.44));
        });
      }
    },
    Te = new fs();
  var rs = React,
    x = jsxRuntime,
    ku = ({ prizeId: e, className: a = "w-11 h-11" }) => {
      let t = (0, rs.useId)().replace(/:/g, "");
      switch (e) {
        case "llavero":
          return (0, x.jsxs)("svg", {
            viewBox: "0 0 56 56",
            className: a,
            "aria-hidden": "true",
            children: [
              (0, x.jsx)("defs", {
                children: (0, x.jsxs)("linearGradient", {
                  id: `ll-star-${t}`,
                  x1: "0%",
                  y1: "0%",
                  x2: "100%",
                  y2: "100%",
                  children: [
                    (0, x.jsx)("stop", { offset: "0%", stopColor: "#bae6fd" }),
                    (0, x.jsx)("stop", { offset: "50%", stopColor: "#38bdf8" }),
                    (0, x.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#0284c7",
                    }),
                  ],
                }),
              }),
              (0, x.jsx)("circle", {
                cx: "28",
                cy: "11",
                r: "6",
                fill: "none",
                stroke: "#fde047",
                strokeWidth: "2.8",
              }),
              (0, x.jsx)("circle", {
                cx: "28",
                cy: "11",
                r: "4.5",
                fill: "none",
                stroke: "#92400e",
                strokeWidth: "0.9",
              }),
              (0, x.jsx)("line", {
                x1: "28",
                y1: "17",
                x2: "28",
                y2: "22",
                stroke: "#facc15",
                strokeWidth: "2.4",
                strokeLinecap: "round",
              }),
              (0, x.jsx)("path", {
                d: "M28 19 L32.8 29 L43.8 30.4 L35.6 38 L37.8 48.8 L28 43.4 L18.2 48.8 L20.4 38 L12.2 30.4 L23.2 29 Z",
                fill: `url(#ll-star-${t})`,
                stroke: "#fef08a",
                strokeWidth: "2",
                strokeLinejoin: "round",
              }),
              (0, x.jsx)("circle", {
                cx: "24",
                cy: "34",
                r: "1.8",
                fill: "#0f172a",
              }),
              (0, x.jsx)("circle", {
                cx: "32",
                cy: "34",
                r: "1.8",
                fill: "#0f172a",
              }),
              (0, x.jsx)("circle", {
                cx: "24.6",
                cy: "33.3",
                r: "0.6",
                fill: "#ffffff",
              }),
              (0, x.jsx)("circle", {
                cx: "32.6",
                cy: "33.3",
                r: "0.6",
                fill: "#ffffff",
              }),
              (0, x.jsx)("path", {
                d: "M26 37.5 Q28 39.5 30 37.5",
                stroke: "#0f172a",
                strokeWidth: "1.4",
                fill: "none",
                strokeLinecap: "round",
              }),
              (0, x.jsx)("ellipse", {
                cx: "21",
                cy: "36.5",
                rx: "2",
                ry: "1.1",
                fill: "#fb7185",
                opacity: "0.7",
              }),
              (0, x.jsx)("ellipse", {
                cx: "35",
                cy: "36.5",
                rx: "2",
                ry: "1.1",
                fill: "#fb7185",
                opacity: "0.7",
              }),
            ],
          });
        case "pollito":
          return (0, x.jsxs)("svg", {
            viewBox: "0 0 56 56",
            className: a,
            "aria-hidden": "true",
            children: [
              (0, x.jsx)("defs", {
                children: (0, x.jsxs)("radialGradient", {
                  id: `po-body-${t}`,
                  cx: "42%",
                  cy: "32%",
                  r: "65%",
                  children: [
                    (0, x.jsx)("stop", { offset: "0%", stopColor: "#fef9c3" }),
                    (0, x.jsx)("stop", { offset: "55%", stopColor: "#facc15" }),
                    (0, x.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#eab308",
                    }),
                  ],
                }),
              }),
              (0, x.jsx)("path", {
                d: "M25 12 Q28 5 31 12 M29 12 Q33 6 34 13",
                stroke: "#eab308",
                strokeWidth: "2.6",
                fill: "none",
                strokeLinecap: "round",
              }),
              (0, x.jsx)("ellipse", {
                cx: "11",
                cy: "34",
                rx: "5",
                ry: "7.5",
                fill: "#eab308",
                stroke: "#a16207",
                strokeWidth: "1.2",
                transform: "rotate(22 11 34)",
              }),
              (0, x.jsx)("ellipse", {
                cx: "45",
                cy: "34",
                rx: "5",
                ry: "7.5",
                fill: "#eab308",
                stroke: "#a16207",
                strokeWidth: "1.2",
                transform: "rotate(-22 45 34)",
              }),
              (0, x.jsx)("ellipse", {
                cx: "28",
                cy: "32",
                rx: "18",
                ry: "19",
                fill: `url(#po-body-${t})`,
                stroke: "#ca8a04",
                strokeWidth: "1.5",
              }),
              (0, x.jsx)("ellipse", {
                cx: "28",
                cy: "39",
                rx: "10",
                ry: "7.5",
                fill: "#fef9c3",
                opacity: "0.82",
              }),
              (0, x.jsx)("circle", {
                cx: "21",
                cy: "27",
                r: "2.8",
                fill: "#18181b",
              }),
              (0, x.jsx)("circle", {
                cx: "35",
                cy: "27",
                r: "2.8",
                fill: "#18181b",
              }),
              (0, x.jsx)("circle", {
                cx: "22",
                cy: "26",
                r: "1",
                fill: "#ffffff",
              }),
              (0, x.jsx)("circle", {
                cx: "36",
                cy: "26",
                r: "1",
                fill: "#ffffff",
              }),
              (0, x.jsx)("ellipse", {
                cx: "16.5",
                cy: "31",
                rx: "3",
                ry: "1.8",
                fill: "#fb7185",
                opacity: "0.65",
              }),
              (0, x.jsx)("ellipse", {
                cx: "39.5",
                cy: "31",
                rx: "3",
                ry: "1.8",
                fill: "#fb7185",
                opacity: "0.65",
              }),
              (0, x.jsx)("polygon", {
                points: "28,28 32.5,32 28,35.5 23.5,32",
                fill: "#f97316",
                stroke: "#c2410c",
                strokeWidth: "1",
                strokeLinejoin: "round",
              }),
            ],
          });
        case "osito":
          return (0, x.jsxs)("svg", {
            viewBox: "0 0 56 56",
            className: a,
            "aria-hidden": "true",
            children: [
              (0, x.jsx)("defs", {
                children: (0, x.jsxs)("radialGradient", {
                  id: `os-fur-${t}`,
                  cx: "42%",
                  cy: "32%",
                  r: "68%",
                  children: [
                    (0, x.jsx)("stop", { offset: "0%", stopColor: "#fdba74" }),
                    (0, x.jsx)("stop", { offset: "52%", stopColor: "#c2692c" }),
                    (0, x.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#7c3812",
                    }),
                  ],
                }),
              }),
              (0, x.jsx)("circle", {
                cx: "14.5",
                cy: "14.5",
                r: "7.5",
                fill: `url(#os-fur-${t})`,
                stroke: "#5c2509",
                strokeWidth: "1.3",
              }),
              (0, x.jsx)("circle", {
                cx: "14.5",
                cy: "14.5",
                r: "4",
                fill: "#fde68a",
                opacity: "0.85",
              }),
              (0, x.jsx)("circle", {
                cx: "41.5",
                cy: "14.5",
                r: "7.5",
                fill: `url(#os-fur-${t})`,
                stroke: "#5c2509",
                strokeWidth: "1.3",
              }),
              (0, x.jsx)("circle", {
                cx: "41.5",
                cy: "14.5",
                r: "4",
                fill: "#fde68a",
                opacity: "0.85",
              }),
              (0, x.jsx)("ellipse", {
                cx: "28",
                cy: "43",
                rx: "13",
                ry: "10",
                fill: `url(#os-fur-${t})`,
                stroke: "#5c2509",
                strokeWidth: "1.3",
              }),
              (0, x.jsx)("ellipse", {
                cx: "28",
                cy: "44",
                rx: "7.5",
                ry: "6",
                fill: "#fed7aa",
                opacity: "0.82",
              }),
              (0, x.jsx)("circle", {
                cx: "28",
                cy: "26",
                r: "15.5",
                fill: `url(#os-fur-${t})`,
                stroke: "#5c2509",
                strokeWidth: "1.4",
              }),
              (0, x.jsx)("ellipse", {
                cx: "28",
                cy: "30.5",
                rx: "7.2",
                ry: "5.5",
                fill: "#fef3c7",
              }),
              (0, x.jsx)("ellipse", {
                cx: "28",
                cy: "28.3",
                rx: "3.2",
                ry: "2.2",
                fill: "#291206",
              }),
              (0, x.jsx)("path", {
                d: "M28 30.5 L28 33 M25.5 32.5 Q28 34.5 30.5 32.5",
                stroke: "#291206",
                strokeWidth: "1.2",
                fill: "none",
                strokeLinecap: "round",
              }),
              (0, x.jsx)("circle", {
                cx: "21.5",
                cy: "23.5",
                r: "2.5",
                fill: "#18181b",
              }),
              (0, x.jsx)("circle", {
                cx: "34.5",
                cy: "23.5",
                r: "2.5",
                fill: "#18181b",
              }),
              (0, x.jsx)("circle", {
                cx: "22.3",
                cy: "22.7",
                r: "0.9",
                fill: "#ffffff",
              }),
              (0, x.jsx)("circle", {
                cx: "35.3",
                cy: "22.7",
                r: "0.9",
                fill: "#ffffff",
              }),
              (0, x.jsx)("polygon", {
                points: "28,40 21,36.5 21,43.5",
                fill: "#ef4444",
                stroke: "#991b1b",
                strokeWidth: "0.9",
              }),
              (0, x.jsx)("polygon", {
                points: "28,40 35,36.5 35,43.5",
                fill: "#ef4444",
                stroke: "#991b1b",
                strokeWidth: "0.9",
              }),
              (0, x.jsx)("circle", {
                cx: "28",
                cy: "40",
                r: "2.4",
                fill: "#fca5a5",
                stroke: "#991b1b",
                strokeWidth: "0.9",
              }),
            ],
          });
        case "conejito":
          return (0, x.jsxs)("svg", {
            viewBox: "0 0 56 56",
            className: a,
            "aria-hidden": "true",
            children: [
              (0, x.jsx)("defs", {
                children: (0, x.jsxs)("radialGradient", {
                  id: `co-fur-${t}`,
                  cx: "42%",
                  cy: "32%",
                  r: "68%",
                  children: [
                    (0, x.jsx)("stop", { offset: "0%", stopColor: "#fce7f3" }),
                    (0, x.jsx)("stop", { offset: "55%", stopColor: "#f472b6" }),
                    (0, x.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#be185d",
                    }),
                  ],
                }),
              }),
              (0, x.jsx)("ellipse", {
                cx: "20",
                cy: "14",
                rx: "5.2",
                ry: "12",
                fill: `url(#co-fur-${t})`,
                stroke: "#9d174d",
                strokeWidth: "1.3",
                transform: "rotate(-12 20 14)",
              }),
              (0, x.jsx)("ellipse", {
                cx: "20",
                cy: "14",
                rx: "2.6",
                ry: "7.8",
                fill: "#fbcfe8",
                transform: "rotate(-12 20 14)",
              }),
              (0, x.jsx)("ellipse", {
                cx: "36",
                cy: "14",
                rx: "5.2",
                ry: "12",
                fill: `url(#co-fur-${t})`,
                stroke: "#9d174d",
                strokeWidth: "1.3",
                transform: "rotate(12 36 14)",
              }),
              (0, x.jsx)("ellipse", {
                cx: "36",
                cy: "14",
                rx: "2.6",
                ry: "7.8",
                fill: "#fbcfe8",
                transform: "rotate(12 36 14)",
              }),
              (0, x.jsx)("ellipse", {
                cx: "28",
                cy: "44",
                rx: "12",
                ry: "9",
                fill: `url(#co-fur-${t})`,
                stroke: "#9d174d",
                strokeWidth: "1.3",
              }),
              (0, x.jsx)("ellipse", {
                cx: "28",
                cy: "31",
                rx: "15",
                ry: "13.5",
                fill: `url(#co-fur-${t})`,
                stroke: "#9d174d",
                strokeWidth: "1.4",
              }),
              (0, x.jsx)("circle", {
                cx: "21.5",
                cy: "30",
                r: "2.8",
                fill: "#18181b",
              }),
              (0, x.jsx)("circle", {
                cx: "34.5",
                cy: "30",
                r: "2.8",
                fill: "#18181b",
              }),
              (0, x.jsx)("circle", {
                cx: "22.4",
                cy: "29",
                r: "1.1",
                fill: "#ffffff",
              }),
              (0, x.jsx)("circle", {
                cx: "35.4",
                cy: "29",
                r: "1.1",
                fill: "#ffffff",
              }),
              (0, x.jsx)("ellipse", {
                cx: "16.5",
                cy: "34",
                rx: "2.8",
                ry: "1.6",
                fill: "#fda4af",
                opacity: "0.85",
              }),
              (0, x.jsx)("ellipse", {
                cx: "39.5",
                cy: "34",
                rx: "2.8",
                ry: "1.6",
                fill: "#fda4af",
                opacity: "0.85",
              }),
              (0, x.jsx)("polygon", {
                points: "28,33 30.5,35.5 25.5,35.5",
                fill: "#831843",
              }),
              (0, x.jsx)("path", {
                d: "M25.5 37 Q28 39 30.5 37",
                stroke: "#831843",
                strokeWidth: "1.2",
                fill: "none",
                strokeLinecap: "round",
              }),
            ],
          });
        case "capsula":
          return (0, x.jsxs)("svg", {
            viewBox: "0 0 56 56",
            className: a,
            "aria-hidden": "true",
            children: [
              (0, x.jsxs)("defs", {
                children: [
                  (0, x.jsxs)("radialGradient", {
                    id: `ca-top-${t}`,
                    cx: "36%",
                    cy: "28%",
                    r: "70%",
                    children: [
                      (0, x.jsx)("stop", {
                        offset: "0%",
                        stopColor: "#ddd6fe",
                      }),
                      (0, x.jsx)("stop", {
                        offset: "52%",
                        stopColor: "#8b5cf6",
                      }),
                      (0, x.jsx)("stop", {
                        offset: "100%",
                        stopColor: "#4c1d95",
                      }),
                    ],
                  }),
                  (0, x.jsxs)("linearGradient", {
                    id: `ca-bot-${t}`,
                    x1: "0%",
                    y1: "0%",
                    x2: "100%",
                    y2: "100%",
                    children: [
                      (0, x.jsx)("stop", {
                        offset: "0%",
                        stopColor: "#fef08a",
                      }),
                      (0, x.jsx)("stop", {
                        offset: "55%",
                        stopColor: "#f59e0b",
                      }),
                      (0, x.jsx)("stop", {
                        offset: "100%",
                        stopColor: "#92400e",
                      }),
                    ],
                  }),
                ],
              }),
              (0, x.jsx)("circle", {
                cx: "28",
                cy: "28",
                r: "21",
                fill: `url(#ca-bot-${t})`,
                stroke: "#fef08a",
                strokeWidth: "1.8",
              }),
              (0, x.jsx)("path", {
                d: "M7 28 A21 21 0 0 1 49 28 Z",
                fill: `url(#ca-top-${t})`,
              }),
              (0, x.jsx)("rect", {
                x: "6",
                y: "25.5",
                width: "44",
                height: "5",
                rx: "2.5",
                fill: "#fef08a",
                stroke: "#78350f",
                strokeWidth: "1.2",
              }),
              (0, x.jsx)("circle", {
                cx: "28",
                cy: "28",
                r: "5",
                fill: "#ffffff",
                stroke: "#78350f",
                strokeWidth: "1.6",
              }),
              (0, x.jsx)("circle", {
                cx: "28",
                cy: "28",
                r: "2.2",
                fill: "#f59e0b",
              }),
              (0, x.jsx)("path", {
                d: "M14 19 A15 15 0 0 1 26 11",
                stroke: "#ffffff",
                strokeWidth: "3",
                strokeLinecap: "round",
                fill: "none",
                opacity: "0.65",
              }),
              (0, x.jsx)("path", {
                d: "M36 14 L37.3 17 L40.5 18 L37.3 19 L36 22 L34.7 19 L31.5 18 L34.7 17 Z",
                fill: "#fef08a",
              }),
            ],
          });
        case "panda":
          return (0, x.jsxs)("svg", {
            viewBox: "0 0 56 56",
            className: a,
            "aria-hidden": "true",
            children: [
              (0, x.jsx)("circle", {
                cx: "14",
                cy: "17",
                r: "7",
                fill: "#18181b",
                stroke: "#3f3f46",
                strokeWidth: "1",
              }),
              (0, x.jsx)("circle", {
                cx: "42",
                cy: "17",
                r: "7",
                fill: "#18181b",
                stroke: "#3f3f46",
                strokeWidth: "1",
              }),
              (0, x.jsx)("ellipse", {
                cx: "28",
                cy: "45",
                rx: "13.5",
                ry: "9",
                fill: "#18181b",
              }),
              (0, x.jsx)("ellipse", {
                cx: "28",
                cy: "45",
                rx: "8",
                ry: "6",
                fill: "#f8fafc",
              }),
              (0, x.jsx)("ellipse", {
                cx: "28",
                cy: "29",
                rx: "16.5",
                ry: "14.5",
                fill: "#f8fafc",
                stroke: "#cbd5e1",
                strokeWidth: "1.4",
              }),
              (0, x.jsx)("ellipse", {
                cx: "20.5",
                cy: "28.5",
                rx: "5.2",
                ry: "4.4",
                fill: "#18181b",
                transform: "rotate(-18 20.5 28.5)",
              }),
              (0, x.jsx)("ellipse", {
                cx: "35.5",
                cy: "28.5",
                rx: "5.2",
                ry: "4.4",
                fill: "#18181b",
                transform: "rotate(18 35.5 28.5)",
              }),
              (0, x.jsx)("circle", {
                cx: "21",
                cy: "28",
                r: "1.8",
                fill: "#ffffff",
              }),
              (0, x.jsx)("circle", {
                cx: "35",
                cy: "28",
                r: "1.8",
                fill: "#ffffff",
              }),
              (0, x.jsx)("circle", {
                cx: "21.5",
                cy: "28",
                r: "0.9",
                fill: "#0f172a",
              }),
              (0, x.jsx)("circle", {
                cx: "34.5",
                cy: "28",
                r: "0.9",
                fill: "#0f172a",
              }),
              (0, x.jsx)("ellipse", {
                cx: "28",
                cy: "33",
                rx: "3",
                ry: "2",
                fill: "#18181b",
              }),
              (0, x.jsx)("path", {
                d: "M25.5 36.2 Q28 38.2 30.5 36.2",
                stroke: "#18181b",
                strokeWidth: "1.3",
                fill: "none",
                strokeLinecap: "round",
              }),
              (0, x.jsx)("path", {
                d: "M20 15.5 L18.5 8 L24 11.5 L28 5.5 L32 11.5 L37.5 8 L36 15.5 Z",
                fill: "#facc15",
                stroke: "#92400e",
                strokeWidth: "1.1",
                strokeLinejoin: "round",
              }),
              (0, x.jsx)("circle", {
                cx: "28",
                cy: "12",
                r: "1.6",
                fill: "#10b981",
              }),
            ],
          });
        case "osito_rey":
        default:
          return (0, x.jsxs)("svg", {
            viewBox: "0 0 56 56",
            className: a,
            "aria-hidden": "true",
            children: [
              (0, x.jsx)("defs", {
                children: (0, x.jsxs)("radialGradient", {
                  id: `kr-gold-${t}`,
                  cx: "38%",
                  cy: "30%",
                  r: "70%",
                  children: [
                    (0, x.jsx)("stop", { offset: "0%", stopColor: "#fef9c3" }),
                    (0, x.jsx)("stop", { offset: "48%", stopColor: "#facc15" }),
                    (0, x.jsx)("stop", {
                      offset: "100%",
                      stopColor: "#b45309",
                    }),
                  ],
                }),
              }),
              (0, x.jsx)("circle", {
                cx: "28",
                cy: "30",
                r: "24",
                fill: "#fde047",
                opacity: "0.2",
              }),
              (0, x.jsx)("path", {
                d: "M12 49 L17 36 L39 36 L44 49 Z",
                fill: "#dc2626",
                stroke: "#fef08a",
                strokeWidth: "1.3",
              }),
              (0, x.jsx)("circle", {
                cx: "14.5",
                cy: "18",
                r: "6.8",
                fill: `url(#kr-gold-${t})`,
                stroke: "#78350f",
                strokeWidth: "1.3",
              }),
              (0, x.jsx)("circle", {
                cx: "41.5",
                cy: "18",
                r: "6.8",
                fill: `url(#kr-gold-${t})`,
                stroke: "#78350f",
                strokeWidth: "1.3",
              }),
              (0, x.jsx)("ellipse", {
                cx: "28",
                cy: "45",
                rx: "12",
                ry: "8.5",
                fill: `url(#kr-gold-${t})`,
                stroke: "#78350f",
                strokeWidth: "1.3",
              }),
              (0, x.jsx)("circle", {
                cx: "28",
                cy: "29",
                r: "14.5",
                fill: `url(#kr-gold-${t})`,
                stroke: "#78350f",
                strokeWidth: "1.5",
              }),
              (0, x.jsx)("ellipse", {
                cx: "28",
                cy: "33",
                rx: "6.6",
                ry: "5",
                fill: "#fffbeb",
              }),
              (0, x.jsx)("ellipse", {
                cx: "28",
                cy: "31",
                rx: "2.8",
                ry: "2",
                fill: "#451a03",
              }),
              (0, x.jsx)("circle", {
                cx: "22",
                cy: "26.5",
                r: "2.5",
                fill: "#1c1917",
              }),
              (0, x.jsx)("circle", {
                cx: "34",
                cy: "26.5",
                r: "2.5",
                fill: "#1c1917",
              }),
              (0, x.jsx)("circle", {
                cx: "22.8",
                cy: "25.6",
                r: "1",
                fill: "#fef08a",
              }),
              (0, x.jsx)("circle", {
                cx: "34.8",
                cy: "25.6",
                r: "1",
                fill: "#fef08a",
              }),
              (0, x.jsx)("path", {
                d: "M18 16.5 L16 7.5 L23 12 L28 4.5 L33 12 L40 7.5 L38 16.5 Z",
                fill: "#fef08a",
                stroke: "#92400e",
                strokeWidth: "1.2",
                strokeLinejoin: "round",
              }),
              (0, x.jsx)("circle", {
                cx: "28",
                cy: "12",
                r: "2.2",
                fill: "#e11d48",
              }),
              (0, x.jsx)("path", {
                d: "M8 10 L9.2 13 L12 14 L9.2 15 L8 18 L6.8 15 L4 14 L6.8 13 Z",
                fill: "#fef08a",
              }),
              (0, x.jsx)("path", {
                d: "M48 11 L49 13.5 L51.5 14.5 L49 15.5 L48 18 L47 15.5 L44.5 14.5 L47 13.5 Z",
                fill: "#ffffff",
              }),
            ],
          });
      }
    },
    Jh = ({ className: e = "w-9 h-9" }) => {
      let a = (0, rs.useId)().replace(/:/g, "");
      return (0, x.jsxs)("svg", {
        viewBox: "0 0 44 44",
        className: e,
        "aria-hidden": "true",
        children: [
          (0, x.jsxs)("defs", {
            children: [
              (0, x.jsxs)("linearGradient", {
                id: `cb-bg-${a}`,
                x1: "0%",
                y1: "0%",
                x2: "100%",
                y2: "100%",
                children: [
                  (0, x.jsx)("stop", { offset: "0%", stopColor: "#1e293b" }),
                  (0, x.jsx)("stop", { offset: "100%", stopColor: "#090d1a" }),
                ],
              }),
              (0, x.jsxs)("linearGradient", {
                id: `cb-gold-${a}`,
                x1: "0%",
                y1: "0%",
                x2: "100%",
                y2: "100%",
                children: [
                  (0, x.jsx)("stop", { offset: "0%", stopColor: "#fef08a" }),
                  (0, x.jsx)("stop", { offset: "50%", stopColor: "#f59e0b" }),
                  (0, x.jsx)("stop", { offset: "100%", stopColor: "#b45309" }),
                ],
              }),
            ],
          }),
          (0, x.jsx)("rect", {
            x: "2",
            y: "2",
            width: "40",
            height: "40",
            rx: "11",
            fill: `url(#cb-bg-${a})`,
            stroke: `url(#cb-gold-${a})`,
            strokeWidth: "1.8",
          }),
          (0, x.jsx)("line", {
            x1: "22",
            y1: "4",
            x2: "22",
            y2: "13",
            stroke: "#cbd5e1",
            strokeWidth: "2.4",
          }),
          (0, x.jsx)("rect", {
            x: "17",
            y: "12",
            width: "10",
            height: "5",
            rx: "2",
            fill: `url(#cb-gold-${a})`,
          }),
          (0, x.jsx)("path", {
            d: "M18 16 L10 25 L14 33",
            stroke: "#e2e8f0",
            strokeWidth: "2.6",
            fill: "none",
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
          (0, x.jsx)("path", {
            d: "M26 16 L34 25 L30 33",
            stroke: "#e2e8f0",
            strokeWidth: "2.6",
            fill: "none",
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }),
          (0, x.jsx)("circle", {
            cx: "22",
            cy: "30",
            r: "6.5",
            fill: `url(#cb-gold-${a})`,
            stroke: "#fffbeb",
            strokeWidth: "1.2",
          }),
          (0, x.jsx)("circle", {
            cx: "20",
            cy: "28",
            r: "1.8",
            fill: "#ffffff",
            opacity: "0.7",
          }),
        ],
      });
    };
  var Se = React;
  var $h = React,
    Z = jsxRuntime,
    za = ({ currency: e, size: a = 20, className: t = "" }) => {
      let l = (0, $h.useId)().replace(/:/g, "");
      return e === "oro"
        ? (0, Z.jsxs)("svg", {
            width: a,
            height: a,
            viewBox: "0 0 32 32",
            fill: "none",
            className: `shrink-0 ${t}`,
            "aria-hidden": "true",
            children: [
              (0, Z.jsxs)("defs", {
                children: [
                  (0, Z.jsxs)("radialGradient", {
                    id: `oroRim-${l}`,
                    cx: "32%",
                    cy: "24%",
                    r: "76%",
                    children: [
                      (0, Z.jsx)("stop", {
                        offset: "0%",
                        stopColor: "#fff9d6",
                      }),
                      (0, Z.jsx)("stop", {
                        offset: "42%",
                        stopColor: "#f5c342",
                      }),
                      (0, Z.jsx)("stop", {
                        offset: "82%",
                        stopColor: "#b87314",
                      }),
                      (0, Z.jsx)("stop", {
                        offset: "100%",
                        stopColor: "#6f3f06",
                      }),
                    ],
                  }),
                  (0, Z.jsxs)("radialGradient", {
                    id: `oroCore-${l}`,
                    cx: "38%",
                    cy: "30%",
                    r: "72%",
                    children: [
                      (0, Z.jsx)("stop", {
                        offset: "0%",
                        stopColor: "#35260e",
                      }),
                      (0, Z.jsx)("stop", {
                        offset: "100%",
                        stopColor: "#140e06",
                      }),
                    ],
                  }),
                ],
              }),
              (0, Z.jsx)("circle", {
                cx: "16",
                cy: "16",
                r: "14.5",
                fill: `url(#oroRim-${l})`,
              }),
              (0, Z.jsx)("circle", {
                cx: "16",
                cy: "16",
                r: "11.2",
                fill: `url(#oroCore-${l})`,
                stroke: "#ffe58c",
                strokeOpacity: "0.85",
                strokeWidth: "1",
              }),
              (0, Z.jsx)("path", {
                d: "M11 19.6L10.3 13.1L13.6 15.2L16 11.4L18.4 15.2L21.7 13.1L21 19.6H11Z",
                fill: "#fde073",
                stroke: "#fff7cf",
                strokeWidth: "0.6",
                strokeLinejoin: "round",
              }),
              (0, Z.jsx)("rect", {
                x: "11.2",
                y: "20.5",
                width: "9.6",
                height: "1.7",
                rx: "0.85",
                fill: "#f5c342",
              }),
            ],
          })
        : (0, Z.jsxs)("svg", {
            width: a,
            height: a,
            viewBox: "0 0 32 32",
            fill: "none",
            className: `shrink-0 ${t}`,
            "aria-hidden": "true",
            children: [
              (0, Z.jsxs)("defs", {
                children: [
                  (0, Z.jsxs)("linearGradient", {
                    id: `credTop-${l}`,
                    x1: "0%",
                    y1: "0%",
                    x2: "100%",
                    y2: "100%",
                    children: [
                      (0, Z.jsx)("stop", {
                        offset: "0%",
                        stopColor: "#f0f9ff",
                      }),
                      (0, Z.jsx)("stop", {
                        offset: "48%",
                        stopColor: "#60a5fa",
                      }),
                      (0, Z.jsx)("stop", {
                        offset: "100%",
                        stopColor: "#1d4ed8",
                      }),
                    ],
                  }),
                  (0, Z.jsxs)("linearGradient", {
                    id: `credBody-${l}`,
                    x1: "15%",
                    y1: "0%",
                    x2: "85%",
                    y2: "100%",
                    children: [
                      (0, Z.jsx)("stop", {
                        offset: "0%",
                        stopColor: "#7dd3fc",
                      }),
                      (0, Z.jsx)("stop", {
                        offset: "50%",
                        stopColor: "#2563eb",
                      }),
                      (0, Z.jsx)("stop", {
                        offset: "100%",
                        stopColor: "#1e3a8a",
                      }),
                    ],
                  }),
                ],
              }),
              (0, Z.jsx)("polygon", {
                points: "16,2.5 29.5,14 16,29.5 2.5,14",
                fill: `url(#credBody-${l})`,
                stroke: "#bae6fd",
                strokeWidth: "1",
                strokeLinejoin: "round",
              }),
              (0, Z.jsx)("polygon", {
                points: "16,2.5 23,14 16,29.5 9,14",
                fill: `url(#credTop-${l})`,
                opacity: "0.92",
              }),
              (0, Z.jsx)("polygon", {
                points: "16,2.5 29.5,14 23,14",
                fill: "#e0f2fe",
                opacity: "0.68",
              }),
              (0, Z.jsx)("polygon", {
                points: "16,2.5 2.5,14 9,14",
                fill: "#93c5fd",
                opacity: "0.54",
              }),
              (0, Z.jsx)("path", {
                d: "M9 14H23",
                stroke: "#e0f2fe",
                strokeOpacity: "0.85",
                strokeWidth: "0.9",
              }),
            ],
          });
    };
  var se = jsxRuntime,
    eL = 0.195,
    aL = 0.24,
    tL = 0.92,
    Jo = 0.1,
    lL = 1;
  function oC() {
    let e = [
      "llavero",
      "osito",
      "pollito",
      "conejito",
      "capsula",
      "panda",
      "osito_rey",
      "osito",
      "llavero",
      "pollito",
      "conejito",
      "osito",
      "capsula",
      "llavero",
      "pollito",
      "panda",
      "conejito",
    ];
    for (let t = e.length - 1; t > 0; t--) {
      let l = Math.floor(Math.random() * (t + 1));
      [e[t], e[l]] = [e[l], e[t]];
    }
    let a = [];
    for (let t = 0; t < 9; t++) {
      let l = 0.25 + (t / 8) * 0.65 + (Math.random() - 0.5) * 0.025,
        u = 0.72 + (t % 2) * 0.045 + (Math.random() - 0.5) * 0.02;
      a.push({
        uid: lL++,
        prizeId: e[t],
        x: l,
        y: u,
        homeX: l,
        homeY: u,
        rot: (Math.random() - 0.5) * 0.42,
        layer: 0,
        jostle: 0,
        state: "pile",
        vx: 0,
        vy: 0,
        vrot: 0,
        bounces: 0,
      });
    }
    for (let t = 0; t < 8; t++) {
      let l = 0.27 + (t / 7) * 0.62 + (Math.random() - 0.5) * 0.028,
        u = 0.835 + (t % 2) * 0.032 + (Math.random() - 0.5) * 0.015;
      a.push({
        uid: lL++,
        prizeId: e[9 + t],
        x: l,
        y: u,
        homeX: l,
        homeY: u,
        rot: (Math.random() - 0.5) * 0.36,
        layer: 1,
        jostle: 0,
        state: "pile",
        vx: 0,
        vy: 0,
        vrot: 0,
        bounces: 0,
      });
    }
    return a;
  }
  function ds(e, a, t, l, u, o, f, r) {
    if ((e.save(), e.translate(t, l), e.rotate(o), r?.highlight)) {
      let i = Ia[a],
        c = e.createRadialGradient(0, 0, u * 0.3, 0, 0, u * 1.65);
      (c.addColorStop(0, `${i.accentHex}75`),
        c.addColorStop(1, "rgba(0,0,0,0)"),
        (e.fillStyle = c),
        e.beginPath(),
        e.arc(0, 0, u * 1.65, 0, Math.PI * 2),
        e.fill());
    }
    ((e.fillStyle = "rgba(0,0,0,0.34)"),
      e.beginPath(),
      e.ellipse(0, u * 0.82, u * 0.82, u * 0.26, 0, 0, Math.PI * 2),
      e.fill());
    let d = u / 25;
    switch ((e.scale(d, d), r?.dim && (e.globalAlpha = 0.86), a)) {
      case "llavero": {
        ((e.strokeStyle = "#fde047"),
          (e.lineWidth = 2.6),
          e.beginPath(),
          e.arc(0, -19, 5.5, 0, Math.PI * 2),
          e.stroke());
        let i = e.createLinearGradient(-15, -15, 15, 18);
        (i.addColorStop(0, "#bae6fd"),
          i.addColorStop(0.5, "#38bdf8"),
          i.addColorStop(1, "#0284c7"),
          (e.fillStyle = i),
          (e.strokeStyle = "#fef08a"),
          (e.lineWidth = 2),
          e.beginPath());
        for (let c = 0; c < 10; c++) {
          let g = c % 2 === 0 ? 18 : 8.5,
            s = (c * Math.PI) / 5 - Math.PI / 2,
            p = Math.cos(s) * g,
            v = Math.sin(s) * g + 2;
          c === 0 ? e.moveTo(p, v) : e.lineTo(p, v);
        }
        (e.closePath(),
          e.fill(),
          e.stroke(),
          (e.fillStyle = "#0f172a"),
          e.beginPath(),
          e.arc(-4.2, 1.5, 1.8, 0, Math.PI * 2),
          e.arc(4.2, 1.5, 1.8, 0, Math.PI * 2),
          e.fill(),
          (e.strokeStyle = "#0f172a"),
          (e.lineWidth = 1.4),
          e.beginPath(),
          e.arc(0, 4.5, 2.6, 0.2, Math.PI - 0.2),
          e.stroke());
        break;
      }
      case "pollito": {
        ((e.fillStyle = "#eab308"),
          e.beginPath(),
          e.ellipse(-16, 4, 5, 7, 0.35, 0, Math.PI * 2),
          e.ellipse(16, 4, 5, 7, -0.35, 0, Math.PI * 2),
          e.fill(),
          (e.strokeStyle = "#facc15"),
          (e.lineWidth = 2.8),
          (e.lineCap = "round"),
          e.beginPath(),
          e.moveTo(-2, -16),
          e.quadraticCurveTo(0, -24, 4, -16),
          e.stroke());
        let i = e.createRadialGradient(-5, -6, 3, 0, 0, 22);
        (i.addColorStop(0, "#fef9c3"),
          i.addColorStop(0.55, "#facc15"),
          i.addColorStop(1, "#ca8a04"),
          (e.fillStyle = i),
          (e.strokeStyle = "#a16207"),
          (e.lineWidth = 1.4),
          e.beginPath(),
          e.ellipse(0, 2, 17.5, 18.5, 0, 0, Math.PI * 2),
          e.fill(),
          e.stroke(),
          (e.fillStyle = "rgba(251, 113, 133, 0.65)"),
          e.beginPath(),
          e.ellipse(-10, 4, 3.2, 1.8, 0, 0, Math.PI * 2),
          e.ellipse(10, 4, 3.2, 1.8, 0, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#18181b"),
          e.beginPath(),
          e.arc(-6.5, -2, 2.7, 0, Math.PI * 2),
          e.arc(6.5, -2, 2.7, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#ffffff"),
          e.beginPath(),
          e.arc(-5.6, -3, 1, 0, Math.PI * 2),
          e.arc(7.4, -3, 1, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#f97316"),
          (e.strokeStyle = "#c2410c"),
          (e.lineWidth = 1),
          e.beginPath(),
          e.moveTo(0, -1),
          e.lineTo(4.5, 3),
          e.lineTo(0, 6.5),
          e.lineTo(-4.5, 3),
          e.closePath(),
          e.fill(),
          e.stroke());
        break;
      }
      case "osito": {
        let i = e.createRadialGradient(-4, -6, 3, 0, 0, 24);
        (i.addColorStop(0, "#fdba74"),
          i.addColorStop(0.55, "#c2692c"),
          i.addColorStop(1, "#7c3812"),
          (e.fillStyle = i),
          (e.strokeStyle = "#5c2509"),
          (e.lineWidth = 1.3),
          [-13, 13].forEach((c) => {
            (e.beginPath(),
              e.arc(c, -13, 7, 0, Math.PI * 2),
              e.fill(),
              e.stroke(),
              (e.fillStyle = "#fde68a"),
              e.beginPath(),
              e.arc(c, -13, 3.6, 0, Math.PI * 2),
              e.fill(),
              (e.fillStyle = i));
          }),
          e.beginPath(),
          e.ellipse(0, 14, 13, 9.5, 0, 0, Math.PI * 2),
          e.fill(),
          e.stroke(),
          e.beginPath(),
          e.arc(0, -1, 15, 0, Math.PI * 2),
          e.fill(),
          e.stroke(),
          (e.fillStyle = "#fef3c7"),
          e.beginPath(),
          e.ellipse(0, 3.5, 7, 5.2, 0, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#291206"),
          e.beginPath(),
          e.ellipse(0, 1.5, 3, 2, 0, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#18181b"),
          e.beginPath(),
          e.arc(-6, -3.5, 2.4, 0, Math.PI * 2),
          e.arc(6, -3.5, 2.4, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#ffffff"),
          e.beginPath(),
          e.arc(-5.2, -4.3, 0.9, 0, Math.PI * 2),
          e.arc(6.8, -4.3, 0.9, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#ef4444"),
          e.beginPath(),
          e.moveTo(0, 12),
          e.lineTo(-7, 8.5),
          e.lineTo(-7, 15.5),
          e.closePath(),
          e.moveTo(0, 12),
          e.lineTo(7, 8.5),
          e.lineTo(7, 15.5),
          e.closePath(),
          e.fill(),
          (e.fillStyle = "#fca5a5"),
          e.beginPath(),
          e.arc(0, 12, 2.3, 0, Math.PI * 2),
          e.fill());
        break;
      }
      case "conejito": {
        let i = e.createRadialGradient(-4, -5, 3, 0, 2, 23);
        (i.addColorStop(0, "#fce7f3"),
          i.addColorStop(0.55, "#f472b6"),
          i.addColorStop(1, "#be185d"),
          (e.fillStyle = i),
          (e.strokeStyle = "#9d174d"),
          (e.lineWidth = 1.3),
          [-7.5, 7.5].forEach((c, g) => {
            (e.save(),
              e.translate(c, -14),
              e.rotate(g === 0 ? -0.22 : 0.22),
              e.beginPath(),
              e.ellipse(0, 0, 5, 11.5, 0, 0, Math.PI * 2),
              e.fill(),
              e.stroke(),
              (e.fillStyle = "#fbcfe8"),
              e.beginPath(),
              e.ellipse(0, 0, 2.5, 7.2, 0, 0, Math.PI * 2),
              e.fill(),
              e.restore(),
              (e.fillStyle = i));
          }),
          e.beginPath(),
          e.ellipse(0, 14, 12, 9, 0, 0, Math.PI * 2),
          e.fill(),
          e.stroke(),
          e.beginPath(),
          e.ellipse(0, 2, 14.8, 13.5, 0, 0, Math.PI * 2),
          e.fill(),
          e.stroke(),
          (e.fillStyle = "#18181b"),
          e.beginPath(),
          e.arc(-6, 1, 2.7, 0, Math.PI * 2),
          e.arc(6, 1, 2.7, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#ffffff"),
          e.beginPath(),
          e.arc(-5.1, 0, 1.05, 0, Math.PI * 2),
          e.arc(6.9, 0, 1.05, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "rgba(253, 164, 175, 0.85)"),
          e.beginPath(),
          e.ellipse(-10.5, 5, 2.8, 1.6, 0, 0, Math.PI * 2),
          e.ellipse(10.5, 5, 2.8, 1.6, 0, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#831843"),
          e.beginPath(),
          e.moveTo(0, 4),
          e.lineTo(2.5, 6.4),
          e.lineTo(-2.5, 6.4),
          e.closePath(),
          e.fill());
        break;
      }
      case "capsula": {
        let i = e.createLinearGradient(-18, 0, 18, 20);
        (i.addColorStop(0, "#fef08a"),
          i.addColorStop(0.55, "#f59e0b"),
          i.addColorStop(1, "#92400e"),
          (e.fillStyle = i),
          (e.strokeStyle = "#fef08a"),
          (e.lineWidth = 1.6),
          e.beginPath(),
          e.arc(0, 0, 19.5, 0, Math.PI * 2),
          e.fill(),
          e.stroke());
        let c = e.createRadialGradient(-6, -8, 2, 0, -2, 20);
        (c.addColorStop(0, "#ede9fe"),
          c.addColorStop(0.55, "#8b5cf6"),
          c.addColorStop(1, "#4c1d95"),
          (e.fillStyle = c),
          e.beginPath(),
          e.arc(0, 0, 19.2, Math.PI, 0),
          e.closePath(),
          e.fill(),
          (e.fillStyle = "#fef08a"),
          e.fillRect(-19.5, -2.6, 39, 5.2),
          (e.fillStyle = "#ffffff"),
          (e.strokeStyle = "#78350f"),
          (e.lineWidth = 1.6),
          e.beginPath(),
          e.arc(0, 0, 5, 0, Math.PI * 2),
          e.fill(),
          e.stroke(),
          (e.fillStyle = "#f59e0b"),
          e.beginPath(),
          e.arc(0, 0, 2.2, 0, Math.PI * 2),
          e.fill(),
          (e.strokeStyle = "rgba(255,255,255,0.68)"),
          (e.lineWidth = 2.8),
          (e.lineCap = "round"),
          e.beginPath(),
          e.arc(0, 0, 13.5, Math.PI * 1.15, Math.PI * 1.48),
          e.stroke());
        break;
      }
      case "panda": {
        ((e.fillStyle = "#18181b"),
          e.beginPath(),
          e.arc(-13, -10.5, 6.8, 0, Math.PI * 2),
          e.arc(13, -10.5, 6.8, 0, Math.PI * 2),
          e.fill(),
          e.beginPath(),
          e.ellipse(0, 15, 13, 8.5, 0, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#f8fafc"),
          e.beginPath(),
          e.ellipse(0, 15, 7.5, 5.5, 0, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#f8fafc"),
          (e.strokeStyle = "#cbd5e1"),
          (e.lineWidth = 1.4),
          e.beginPath(),
          e.ellipse(0, 1, 16, 14, 0, 0, Math.PI * 2),
          e.fill(),
          e.stroke(),
          (e.fillStyle = "#18181b"),
          e.save(),
          e.translate(-6.8, 0.5),
          e.rotate(-0.3),
          e.beginPath(),
          e.ellipse(0, 0, 5, 4, 0, 0, Math.PI * 2),
          e.fill(),
          e.restore(),
          e.save(),
          e.translate(6.8, 0.5),
          e.rotate(0.3),
          e.beginPath(),
          e.ellipse(0, 0, 5, 4, 0, 0, Math.PI * 2),
          e.fill(),
          e.restore(),
          (e.fillStyle = "#ffffff"),
          e.beginPath(),
          e.arc(-6.4, 0, 1.7, 0, Math.PI * 2),
          e.arc(6.4, 0, 1.7, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#18181b"),
          e.beginPath(),
          e.ellipse(0, 5, 2.8, 1.9, 0, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#facc15"),
          (e.strokeStyle = "#92400e"),
          (e.lineWidth = 1.1),
          e.beginPath(),
          e.moveTo(-7.5, -12),
          e.lineTo(-9, -19),
          e.lineTo(-3.5, -15.5),
          e.lineTo(0, -21.5),
          e.lineTo(3.5, -15.5),
          e.lineTo(9, -19),
          e.lineTo(7.5, -12),
          e.closePath(),
          e.fill(),
          e.stroke());
        break;
      }
      case "osito_rey": {
        let i = e.createRadialGradient(0, 0, 5, 0, 0, 30);
        (i.addColorStop(
          0,
          `rgba(254, 240, 138, ${0.32 + Math.sin(f * 4.5) * 0.12})`,
        ),
          i.addColorStop(1, "rgba(254, 240, 138, 0)"),
          (e.fillStyle = i),
          e.beginPath(),
          e.arc(0, 0, 30, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#dc2626"),
          (e.strokeStyle = "#fef08a"),
          (e.lineWidth = 1.2),
          e.beginPath(),
          e.moveTo(-15, 21),
          e.lineTo(-10, 8),
          e.lineTo(10, 8),
          e.lineTo(15, 21),
          e.closePath(),
          e.fill(),
          e.stroke());
        let c = e.createRadialGradient(-5, -6, 3, 0, 0, 24);
        (c.addColorStop(0, "#fef9c3"),
          c.addColorStop(0.45, "#facc15"),
          c.addColorStop(1, "#b45309"),
          (e.fillStyle = c),
          (e.strokeStyle = "#78350f"),
          (e.lineWidth = 1.4),
          [-12.5, 12.5].forEach((g) => {
            (e.beginPath(),
              e.arc(g, -10.5, 6.4, 0, Math.PI * 2),
              e.fill(),
              e.stroke());
          }),
          e.beginPath(),
          e.ellipse(0, 15, 11.5, 8.2, 0, 0, Math.PI * 2),
          e.fill(),
          e.stroke(),
          e.beginPath(),
          e.arc(0, 1, 14.2, 0, Math.PI * 2),
          e.fill(),
          e.stroke(),
          (e.fillStyle = "#fffbeb"),
          e.beginPath(),
          e.ellipse(0, 5, 6.4, 4.8, 0, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#451a03"),
          e.beginPath(),
          e.ellipse(0, 3, 2.7, 1.9, 0, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#1c1917"),
          e.beginPath(),
          e.arc(-5.6, -1.5, 2.4, 0, Math.PI * 2),
          e.arc(5.6, -1.5, 2.4, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#fef08a"),
          e.beginPath(),
          e.arc(-4.8, -2.3, 0.9, 0, Math.PI * 2),
          e.arc(6.4, -2.3, 0.9, 0, Math.PI * 2),
          e.fill(),
          (e.fillStyle = "#fef08a"),
          (e.strokeStyle = "#92400e"),
          (e.lineWidth = 1.2),
          e.beginPath(),
          e.moveTo(-9.5, -11.5),
          e.lineTo(-11.5, -20.5),
          e.lineTo(-4.5, -16),
          e.lineTo(0, -23.5),
          e.lineTo(4.5, -16),
          e.lineTo(11.5, -20.5),
          e.lineTo(9.5, -11.5),
          e.closePath(),
          e.fill(),
          e.stroke(),
          (e.fillStyle = "#e11d48"),
          e.beginPath(),
          e.arc(0, -16, 2.2, 0, Math.PI * 2),
          e.fill());
        break;
      }
    }
    e.restore();
  }
  var uL = ({
    currency: e,
    bet: a,
    phase: t,
    dropCommand: l,
    moveDirRef: u,
    lastRecord: o,
    speed: f,
    canAim: r,
    onPhaseChange: d,
    onGrabResolved: i,
  }) => {
    let c = (0, Se.useRef)(null),
      g = (0, Se.useRef)(null),
      s = (0, Se.useRef)(oC()),
      p = (0, Se.useRef)([]),
      v = (0, Se.useRef)(e),
      M = (0, Se.useRef)(a),
      R = (0, Se.useRef)(f),
      m = (0, Se.useRef)(r),
      n = (0, Se.useRef)(d),
      h = (0, Se.useRef)(i);
    ((0, Se.useEffect)(() => {
      v.current = e;
    }, [e]),
      (0, Se.useEffect)(() => {
        M.current = a;
      }, [a]),
      (0, Se.useEffect)(() => {
        R.current = f;
      }, [f]),
      (0, Se.useEffect)(() => {
        m.current = r;
      }, [r]),
      (0, Se.useEffect)(() => {
        n.current = d;
      }, [d]),
      (0, Se.useEffect)(() => {
        h.current = i;
      }, [i]));
    let C = (0, Se.useRef)(null),
      A = (0, Se.useRef)({
        stage: "IDLE",
        stageStart: 0,
        cmd: null,
        clawX: 0.56,
        clawVx: 0,
        cableLen: 0.14,
        targetCableLen: 0.72,
        prongOpen: 0.55,
        pendulumAngle: 0,
        pendulumVel: 0,
        grabbedItem: null,
        willWin: !1,
        slipAtLen: 0.42,
        chuteFlash: 0,
        resolved: !1,
      }),
      N = (w) => {
        let ie = null,
          L = 1 / 0;
        for (let Ne of s.current) {
          if (Ne.state !== "pile") continue;
          let Ke = Math.abs(Ne.x - w) - Ne.layer * 0.015;
          Ke < L && ((L = Ke), (ie = Ne));
        }
        if (!ie) return null;
        let X = Math.abs(ie.x - w),
          B = Math.max(0, 1 - X / 0.12);
        return { item: ie, accuracy: B };
      };
    (0, Se.useEffect)(() => {
      if (!l) return;
      let w = A.current,
        ie = performance.now();
      if (
        ((w.cmd = l),
        (w.resolved = !1),
        (w.grabbedItem = null),
        (w.stageStart = ie),
        typeof l.autoTargetX == "number")
      )
        ((w.stage = "MOVING_AUTO"), n.current("MOVING_AUTO"));
      else {
        let L = N(w.clawX);
        ((w.targetCableLen = L ? Math.max(0.56, L.item.y - 0.1) : 0.72),
          (w.stage = "DROPPING"),
          n.current("DROPPING"),
          Te.playDropMotor());
      }
    }, [l]);
    let D = (w) => {
      if (
        !m.current ||
        (A.current.stage !== "IDLE" && A.current.stage !== "RESULT")
      )
        return;
      let ie = g.current;
      if (!ie) return;
      let L = ie.getBoundingClientRect(),
        X = (w - L.left) / L.width;
      C.current = Math.max(aL, Math.min(tL, X));
    };
    return (
      (0, Se.useEffect)(() => {
        let w = c.current,
          ie = g.current;
        if (!w || !ie) return;
        let L = w.getContext("2d");
        if (!L) return;
        let X = 640,
          B = 390,
          Ne = Math.min(window.devicePixelRatio || 1, 2),
          fl = () => {
            let xe = ie.getBoundingClientRect();
            ((X = Math.max(300, Math.floor(xe.width))),
              (B = Math.max(330, Math.floor(xe.height))),
              (Ne = Math.min(window.devicePixelRatio || 1, 2)),
              (w.width = Math.floor(X * Ne)),
              (w.height = Math.floor(B * Ne)),
              (w.style.width = `${X}px`),
              (w.style.height = `${B}px`));
          };
        fl();
        let Ke = new ResizeObserver(fl);
        Ke.observe(ie);
        let rl = (xe, P, rt, S) => {
            for (let Ta = 0; Ta < S; Ta++) {
              let Ie = Math.random() * Math.PI * 2,
                la = 45 + Math.random() * 135;
              p.current.push({
                x: xe,
                y: P,
                vx: Math.cos(Ie) * la,
                vy: Math.sin(Ie) * la - 35,
                r: 1.6 + Math.random() * 2.4,
                life: 0,
                maxLife: 0.45 + Math.random() * 0.35,
                color: rt,
              });
            }
          },
          be = 0,
          Tt = performance.now(),
          va = (xe) => {
            let P = Math.min(0.045, (xe - Tt) / 1e3);
            Tt = xe;
            let rt = xe / 1e3,
              S = A.current,
              Ta = R.current,
              Ie = v.current === "oro",
              la = B * 0.115,
              Eu = S.clawX;
            if (S.stage === "IDLE" || S.stage === "RESULT") {
              let y = u.current;
              if (y !== 0 && m.current)
                ((C.current = null),
                  (S.clawX = Math.max(
                    aL,
                    Math.min(tL, S.clawX + y * 0.56 * P),
                  )));
              else if (C.current !== null && m.current) {
                let E = C.current - S.clawX;
                Math.abs(E) < 0.003
                  ? ((S.clawX = C.current), (C.current = null))
                  : (S.clawX += E * Math.min(1, P * 11));
              }
              ((S.cableLen += (0.14 - S.cableLen) * Math.min(1, P * 8)),
                (S.prongOpen += (0.52 - S.prongOpen) * Math.min(1, P * 8)));
            } else if (S.stage === "MOVING_AUTO" && S.cmd) {
              let y = S.cmd.autoTargetX ?? 0.55,
                E = y - S.clawX,
                De = Math.sign(E) * Math.min(Math.abs(E), 0.75 * Ta * P);
              if (((S.clawX += De), Math.abs(y - S.clawX) < 0.008)) {
                S.clawX = y;
                let zu = N(S.clawX);
                ((S.targetCableLen = zu
                  ? Math.max(0.56, zu.item.y - 0.1)
                  : 0.72),
                  (S.stage = "DROPPING"),
                  (S.stageStart = xe),
                  n.current("DROPPING"),
                  Te.playDropMotor());
              }
            } else if (S.stage === "DROPPING") {
              if (
                ((S.prongOpen += (1 - S.prongOpen) * Math.min(1, P * 10)),
                (S.cableLen += 0.62 * Ta * P),
                S.cableLen >= S.targetCableLen)
              ) {
                ((S.cableLen = S.targetCableLen),
                  (S.stage = "GRABBING"),
                  (S.stageStart = xe),
                  n.current("GRABBING"),
                  Te.playClawClamp());
                let y = N(S.clawX);
                if (y) {
                  ((S.grabbedItem = y.item),
                    (y.item.state = "grabbed"),
                    (y.item.early = !1),
                    (S.willWin = Xh(y.item.prizeId, y.accuracy, v.current)),
                    (S.slipAtLen = 0.28 + Math.random() * 0.18));
                  for (let E of s.current)
                    E !== y.item &&
                      Math.abs(E.x - y.item.x) < 0.13 &&
                      (E.jostle = 1);
                } else S.willWin = !1;
              }
            } else if (S.stage === "GRABBING")
              ((S.prongOpen += (0.14 - S.prongOpen) * Math.min(1, P * 14)),
                xe - S.stageStart >= 300 / Ta &&
                  ((S.stage = "LIFTING"),
                  (S.stageStart = xe),
                  n.current("LIFTING"),
                  Te.playLiftMotor()));
            else if (S.stage === "LIFTING")
              if (
                ((S.cableLen -= 0.44 * Ta * P),
                !S.willWin && S.grabbedItem && S.cableLen <= S.slipAtLen)
              ) {
                let y = S.grabbedItem;
                ((S.grabbedItem = null),
                  (y.state = "falling_back"),
                  (y.vx = (Math.random() - 0.5) * 0.16),
                  (y.vy = 0.05),
                  (y.vrot = (Math.random() > 0.5 ? 1 : -1) * 5.2),
                  (y.bounces = 0),
                  (S.prongOpen = 0.72),
                  (S.pendulumVel += (Math.random() > 0.5 ? 1 : -1) * 3.8),
                  (S.stage = "SLIP_FALL"),
                  (S.stageStart = xe),
                  n.current("SLIP_FALL"),
                  Te.playSlipMiss(),
                  S.cmd && !S.resolved && ((S.resolved = !0), (y.early = !0), h.current({ dropId: S.cmd.dropId, roundId: S.cmd.roundId, bet: S.cmd.bet, currency: S.cmd.currency, targetPrizeId: y.prizeId, won: !1 })),
                  rl(y.x * X, y.y * B, "#f8fafc", 8));
              } else
                S.cableLen <= 0.14 &&
                  ((S.cableLen = 0.14),
                  S.grabbedItem && S.willWin
                    ? ((S.stage = "CARRYING"),
                      (S.stageStart = xe),
                      n.current("CARRYING"))
                    : (S.cmd && !S.resolved && ((S.resolved = !0), h.current({ dropId: S.cmd.dropId, roundId: S.cmd.roundId, bet: S.cmd.bet, currency: S.cmd.currency, targetPrizeId: "llavero", miss: !0, won: !1 })), (S.stage = "RESULT"), n.current("RESULT")));
            else if (S.stage === "SLIP_FALL")
              ((S.cableLen = Math.max(0.14, S.cableLen - 0.46 * Ta * P)),
                (S.prongOpen += (0.55 - S.prongOpen) * Math.min(1, P * 6)),
                S.cableLen <= 0.14 && ((S.stage = "RESULT"), n.current("RESULT")));
            else if (S.stage === "CARRYING") {
              let y = Jo - S.clawX,
                E = Math.sign(y) * Math.min(Math.abs(y), 0.55 * Ta * P);
              if (
                ((S.clawX += E),
                Math.abs(Jo - S.clawX) < 0.008 &&
                  ((S.clawX = Jo), S.grabbedItem))
              ) {
                let De = S.grabbedItem;
                ((S.grabbedItem = null),
                  (De.state = "chute_drop"),
                  (De.vx = 0),
                  (De.vy = 0.12),
                  (De.vrot = 3.2),
                  (S.prongOpen = 1),
                  (S.stage = "CHUTE_DROP"),
                  (S.stageStart = xe),
                  n.current("CHUTE_DROP"),
                  Te.playClawClamp());
              }
            } else
              S.stage === "CHUTE_DROP" &&
                (S.prongOpen += (0.9 - S.prongOpen) * Math.min(1, P * 8));
            let Uu = P > 0 ? (S.clawX - Eu) / P : 0,
              $o = (Uu - S.clawVx) / Math.max(0.016, P);
            S.clawVx = Uu;
            let At = -26 * S.pendulumAngle - 4.4 * S.pendulumVel - $o * 0.065;
            ((S.pendulumVel += At * P),
              (S.pendulumAngle = Math.max(
                -0.36,
                Math.min(0.36, S.pendulumAngle + S.pendulumVel * P),
              )),
              (S.chuteFlash = Math.max(0, S.chuteFlash - P * 1.4)));
            let ef = S.cableLen * B,
              k = S.clawX * X,
              H = k + Math.sin(S.pendulumAngle) * Math.min(48, ef * 0.25),
              j = la + ef;
            for (let y of s.current)
              if (
                (y.jostle > 0 && (y.jostle = Math.max(0, y.jostle - P * 3.5)),
                y.state === "grabbed")
              )
                ((y.x = H / X),
                  (y.y = (j + 26) / B),
                  (y.rot = S.pendulumAngle * 1.15));
              else if (y.state === "falling_back")
                ((y.vy += 2.6 * P),
                  (y.x = Math.max(eL + 0.05, Math.min(0.93, y.x + y.vx * P))),
                  (y.y += y.vy * P),
                  (y.rot += y.vrot * P),
                  y.y >= y.homeY &&
                    ((y.y = y.homeY),
                    y.bounces === 0
                      ? ((y.vy = -y.vy * 0.36),
                        (y.vx *= 0.55),
                        (y.vrot *= 0.45),
                        (y.bounces = 1),
                        Te.playPlushBounce(),
                        rl(y.x * X, y.y * B + 10, "#cbd5e1", 7))
                      : ((y.state = "pile"),
                        (y.vy = 0),
                        (y.vx = 0),
                        (y.rot = (Math.random() - 0.5) * 0.35),
                        !S.resolved && !y.early &&
                          S.cmd &&
                          ((S.resolved = !0),
                          (S.stage = "RESULT"),
                          n.current("RESULT"),
                          h.current({
                            dropId: S.cmd.dropId,
                            roundId: S.cmd.roundId,
                            bet: S.cmd.bet,
                            currency: S.cmd.currency,
                            targetPrizeId: y.prizeId,
                            won: !1,
                          })))));
              else if (y.state === "chute_drop") {
                if (
                  ((y.vy += 2.9 * P),
                  (y.y += y.vy * P),
                  (y.rot += y.vrot * P),
                  y.y >= 0.88)
                ) {
                  let E = y.prizeId,
                    De = Ia[E];
                  ((S.chuteFlash = 1),
                    rl(Jo * X, B * 0.84, De.accentHex, 24),
                    rl(Jo * X, B * 0.84, "#fef08a", 14),
                    (y.prizeId = Vh()),
                    (y.x = y.homeX),
                    (y.y = 0.22),
                    (y.vy = 0),
                    (y.vx = 0),
                    (y.rot = (Math.random() - 0.5) * 0.38),
                    (y.state = "respawning"),
                    (S.clawX = 0.48),
                    !S.resolved && !y.early &&
                      S.cmd &&
                      ((S.resolved = !0),
                      (S.stage = "RESULT"),
                      n.current("RESULT"),
                      h.current({
                        dropId: S.cmd.dropId,
                            roundId: S.cmd.roundId,
                        bet: S.cmd.bet,
                        currency: S.cmd.currency,
                        targetPrizeId: E,
                        won: !0,
                      })));
                }
              } else
                y.state === "respawning" &&
                  ((y.vy += 2.4 * P),
                  (y.y += y.vy * P),
                  y.y >= y.homeY &&
                    ((y.y = y.homeY), (y.vy = 0), (y.state = "pile")));
            (L.save(), L.scale(Ne, Ne));
            let Y = L.createLinearGradient(0, 0, 0, B);
            (Ie
              ? (Y.addColorStop(0, "#0f162e"),
                Y.addColorStop(0.55, "#0b1024"),
                Y.addColorStop(1, "#120f1e"))
              : (Y.addColorStop(0, "#0c1836"),
                Y.addColorStop(0.55, "#091128"),
                Y.addColorStop(1, "#0c1329")),
              (L.fillStyle = Y),
              L.fillRect(0, 0, X, B));
            for (let y = 0; y < 3; y++) {
              let E = X * (0.34 + y * 0.26),
                De = L.createLinearGradient(E, 0, E + 45, B * 0.85);
              (De.addColorStop(
                0,
                Ie ? "rgba(254, 240, 138, 0.085)" : "rgba(125, 211, 252, 0.09)",
              ),
                De.addColorStop(1, "rgba(0,0,0,0)"),
                (L.fillStyle = De),
                L.beginPath(),
                L.moveTo(E - 35, 0),
                L.lineTo(E + 35, 0),
                L.lineTo(E + 105, B * 0.88),
                L.lineTo(E - 55, B * 0.88),
                L.closePath(),
                L.fill());
            }
            let Ye = L.createLinearGradient(0, 0, 0, B);
            (Ye.addColorStop(0, Ie ? "#fbbf24" : "#38bdf8"),
              Ye.addColorStop(0.5, Ie ? "#f43f5e" : "#818cf8"),
              Ye.addColorStop(1, Ie ? "#f59e0b" : "#0ea5e9"),
              (L.fillStyle = Ye),
              (L.globalAlpha = 0.55),
              L.fillRect(3, 10, 3, B - 20),
              L.fillRect(X - 6, 10, 3, B - 20),
              (L.globalAlpha = 1));
            let qe = X * eL,
              Wr = L.createLinearGradient(qe, B * 0.72, qe, B);
            (Wr.addColorStop(0, Ie ? "#1f1635" : "#131d3b"),
              Wr.addColorStop(1, "#090a14"),
              (L.fillStyle = Wr),
              L.fillRect(qe, B * 0.74, X - qe, B * 0.26));
            let Jr = L.createLinearGradient(0, B * 0.56, 0, B);
            (Jr.addColorStop(0, "rgba(6, 10, 22, 0.75)"),
              Jr.addColorStop(1, "#03050c"),
              (L.fillStyle = Jr),
              L.fillRect(0, B * 0.58, qe, B * 0.42),
              S.chuteFlash > 0.02 &&
                ((L.fillStyle = `rgba(52, 211, 153, ${S.chuteFlash * 0.42})`),
                L.fillRect(0, B * 0.56, qe, B * 0.44)),
              L.save(),
              (L.textAlign = "center"),
              (L.textBaseline = "middle"),
              (L.font = '800 10px "Outfit", sans-serif'),
              (L.fillStyle =
                S.chuteFlash > 0.1 ? "#6ee7b7" : Ie ? "#fcd34d" : "#7dd3fc"),
              L.fillText("SALIDA", qe * 0.5, B * 0.94),
              (L.strokeStyle =
                S.chuteFlash > 0.1 ? "#6ee7b7" : "rgba(255,255,255,0.45)"),
              (L.lineWidth = 1.6),
              L.beginPath(),
              L.moveTo(qe * 0.5 - 6, B * 0.87),
              L.lineTo(qe * 0.5, B * 0.895),
              L.lineTo(qe * 0.5 + 6, B * 0.87),
              L.stroke(),
              L.restore());
            let dt =
              S.stage === "IDLE" || S.stage === "RESULT" ? N(S.clawX) : null;
            if (dt && m.current) {
              let y = H,
                E = L.createLinearGradient(y, j + 18, y, B * 0.86);
              (E.addColorStop(
                0,
                Ie ? "rgba(254, 240, 138, 0.35)" : "rgba(125, 211, 252, 0.38)",
              ),
                E.addColorStop(1, "rgba(255,255,255,0)"),
                L.save(),
                (L.strokeStyle = E),
                (L.lineWidth = 1.6),
                L.setLineDash([5, 5]),
                L.beginPath(),
                L.moveTo(y, j + 22),
                L.lineTo(y, dt.item.y * B),
                L.stroke(),
                L.restore());
            }
            for (let y of s.current) {
              if (
                y.layer !== 0 ||
                y.state === "grabbed" ||
                y.state === "chute_drop"
              )
                continue;
              let E = Ia[y.prizeId],
                De =
                  y.jostle > 0 ? Math.sin(rt * 42 + y.uid) * y.jostle * 3 : 0;
              ds(
                L,
                y.prizeId,
                y.x * X + De,
                y.y * B,
                E.radius * 0.94,
                y.rot,
                rt,
                {
                  dim: dt?.item.uid !== y.uid,
                  highlight: dt?.item.uid === y.uid,
                },
              );
            }
            for (let y of s.current) {
              if (y.state !== "grabbed" && y.state !== "chute_drop") continue;
              let E = Ia[y.prizeId];
              ds(L, y.prizeId, y.x * X, y.y * B, E.radius * 1.08, y.rot, rt, {
                highlight: !0,
              });
            }
            for (let y of s.current) {
              if (
                y.layer !== 1 ||
                y.state === "grabbed" ||
                y.state === "chute_drop"
              )
                continue;
              let E = Ia[y.prizeId],
                De =
                  y.jostle > 0 ? Math.sin(rt * 42 + y.uid) * y.jostle * 3.5 : 0;
              ds(
                L,
                y.prizeId,
                y.x * X + De,
                y.y * B,
                E.radius * 1.02,
                y.rot,
                rt,
                { highlight: dt?.item.uid === y.uid },
              );
            }
            let af = L.createLinearGradient(qe - 3, B * 0.56, qe + 5, B * 0.56);
            (af.addColorStop(0, "rgba(226, 232, 240, 0.55)"),
              af.addColorStop(0.5, "rgba(148, 163, 184, 0.22)"),
              af.addColorStop(1, "rgba(255, 255, 255, 0.45)"),
              (L.fillStyle = af),
              L.fillRect(qe - 3, B * 0.57, 6, B * 0.43),
              (L.fillStyle = Ie ? "#fde047" : "#7dd3fc"),
              L.fillRect(qe - 3.5, B * 0.565, 7, 4));
            let tf = L.createLinearGradient(0, la - 6, 0, la + 6);
            (tf.addColorStop(0, "#94a3b8"),
              tf.addColorStop(0.45, "#f8fafc"),
              tf.addColorStop(1, "#475569"),
              (L.fillStyle = tf),
              L.fillRect(14, la - 4.5, X - 28, 9));
            let lf = L.createLinearGradient(k - 20, la - 12, k + 20, la + 12);
            (lf.addColorStop(0, Ie ? "#fef08a" : "#bae6fd"),
              lf.addColorStop(0.5, Ie ? "#f59e0b" : "#38bdf8"),
              lf.addColorStop(1, Ie ? "#92400e" : "#1d4ed8"),
              (L.fillStyle = lf),
              (L.strokeStyle = "#0f172a"),
              (L.lineWidth = 1.4),
              L.beginPath(),
              L.roundRect(k - 20, la - 11, 40, 22, 6),
              L.fill(),
              L.stroke(),
              (L.strokeStyle = "#e2e8f0"),
              (L.lineWidth = 2.6),
              L.beginPath(),
              L.moveTo(k, la + 11),
              L.lineTo(H, j),
              L.stroke(),
              L.save(),
              L.translate(H, j),
              L.rotate(S.pendulumAngle),
              (L.strokeStyle = "#64748b"),
              (L.lineWidth = 3.2),
              (L.lineCap = "round"),
              L.beginPath(),
              L.moveTo(0, 6),
              L.lineTo(0, 25 + S.prongOpen * 4),
              L.stroke());
            let mL = 0.22 + S.prongOpen * 0.56;
            [-1, 1].forEach((y) => {
              (L.save(),
                L.translate(y * 9, 5),
                L.rotate(y * -mL),
                (L.strokeStyle = "#f1f5f9"),
                (L.lineWidth = 4.2),
                (L.lineCap = "round"),
                (L.lineJoin = "round"),
                L.beginPath(),
                L.moveTo(0, 0),
                L.lineTo(y * 16, 15),
                L.lineTo(y * 6, 30),
                L.stroke(),
                (L.strokeStyle = Ie ? "#f59e0b" : "#38bdf8"),
                (L.lineWidth = 3.4),
                L.beginPath(),
                L.moveTo(y * 10, 24),
                L.lineTo(y * 6, 30),
                L.stroke(),
                L.restore());
            });
            let uf = L.createLinearGradient(-15, -8, 15, 10);
            if (
              (uf.addColorStop(0, Ie ? "#fef08a" : "#e0f2fe"),
              uf.addColorStop(0.55, Ie ? "#f59e0b" : "#38bdf8"),
              uf.addColorStop(1, Ie ? "#78350f" : "#1e3a8a"),
              (L.fillStyle = uf),
              (L.strokeStyle = "#0f172a"),
              (L.lineWidth = 1.4),
              L.beginPath(),
              L.roundRect(-14, -7, 28, 15, 5),
              L.fill(),
              L.stroke(),
              (L.fillStyle = "#0f172a"),
              L.beginPath(),
              L.arc(0, 0.5, 3, 0, Math.PI * 2),
              L.fill(),
              L.restore(),
              dt && m.current)
            ) {
              let y = Ia[dt.item.prizeId],
                E = payoutFor(v.current, M.current, prizeMult(y, v.current)),
                De = `${y.name} \xB7 ${ol(prizeMult(y, v.current))} (+${fmtAmt(v.current, E)})`,
                zu = Math.max(105, Math.min(X - 105, dt.item.x * X)),
                is = Math.max(la + 52, dt.item.y * B - 46);
              (L.save(), (L.font = '700 11px "Plus Jakarta Sans", sans-serif'));
              let ss = L.measureText(De).width + 20;
              ((L.fillStyle = "rgba(7, 10, 22, 0.84)"),
                (L.strokeStyle = `${y.accentHex}aa`),
                (L.lineWidth = 1.2),
                L.beginPath(),
                L.roundRect(zu - ss / 2, is - 12, ss, 24, 9),
                L.fill(),
                L.stroke(),
                (L.fillStyle = "#ffffff"),
                (L.textAlign = "center"),
                (L.textBaseline = "middle"),
                L.fillText(De, zu, is),
                L.restore());
            }
            for (let y = p.current.length - 1; y >= 0; y--) {
              let E = p.current[y];
              if (((E.life += P), E.life >= E.maxLife)) {
                p.current.splice(y, 1);
                continue;
              }
              ((E.vy += 260 * P),
                (E.x += E.vx * P),
                (E.y += E.vy * P),
                (L.globalAlpha = 1 - E.life / E.maxLife),
                (L.fillStyle = E.color),
                L.beginPath(),
                L.arc(E.x, E.y, E.r, 0, Math.PI * 2),
                L.fill(),
                (L.globalAlpha = 1));
            }
            L.save();
            let of = L.createLinearGradient(0, 0, X * 0.4, B * 0.65);
            (of.addColorStop(0, "rgba(255,255,255,0.065)"),
              of.addColorStop(0.5, "rgba(255,255,255,0.015)"),
              of.addColorStop(1, "rgba(255,255,255,0)"),
              (L.fillStyle = of),
              L.beginPath(),
              L.moveTo(0, 0),
              L.lineTo(X * 0.42, 0),
              L.lineTo(X * 0.14, B),
              L.lineTo(0, B),
              L.closePath(),
              L.fill(),
              L.restore(),
              L.restore(),
              (be = window.requestAnimationFrame(va)));
          };
        return (
          (be = window.requestAnimationFrame(va)),
          () => {
            (window.cancelAnimationFrame(be), Ke.disconnect());
          }
        );
      }, [u]),
      (0, se.jsx)("div", {
        className: `relative rounded-[26px] p-[2px] ${e === "oro" ? "claw-cabinet-oro" : "claw-cabinet-creditos"}`,
        children: (0, se.jsxs)("div", {
          ref: g,
          onPointerDown: (w) => {
            D(w.clientX);
          },
          onPointerMove: (w) => {
            w.buttons > 0 && D(w.clientX);
          },
          className: `relative w-full h-[355px] sm:h-[400px] rounded-[24px] overflow-hidden select-none bg-[#0a0f22] ${r ? "cursor-crosshair" : "cursor-default"}`,
          children: [
            (0, se.jsx)("canvas", { ref: c, className: "block w-full h-full" }),
            (0, se.jsxs)("div", {
              className:
                "pointer-events-none absolute top-2.5 left-4 right-4 flex items-center justify-between text-[11px] font-medium text-slate-300/90",
              children: [
                (0, se.jsx)("span", {
                  children:
                    t === "DROPPING"
                      ? "Bajando garra\u2026"
                      : t === "GRABBING"
                        ? "Sujetando premio\u2026"
                        : t === "LIFTING"
                          ? "\xA1Subiendo premio!"
                          : t === "CARRYING" || t === "CHUTE_DROP"
                            ? "\xA1Llevando a SALIDA!"
                            : t === "SLIP_FALL"
                              ? "\xA1Se resbal\xF3 el premio!"
                              : "Toca la vitrina o usa < > para apuntar",
                }),
                (0, se.jsx)("span", {
                  className: "font-mono tabular-nums text-amber-200/90",
                  children: "Premios hasta " + Math.max(...Ko.map((k) => prizeMult(k, v.current))) + "\xD7",
                }),
              ],
            }),
            t === "RESULT" &&
              o !== null &&
              o &&
              (0, se.jsx)("div", {
                className:
                  "pointer-events-none absolute inset-x-3 sm:inset-x-6 top-14 flex justify-center",
                children: (0, se.jsxs)(
                  "div",
                  {
                    className: `animate-catch-banner w-full max-w-[420px] rounded-2xl px-4 py-2.5 backdrop-blur-md border flex items-center justify-between gap-3 ${o.won ? (o.targetPrizeId === "osito_rey" || o.targetPrizeId === "panda" ? "bg-slate-950/82 border-amber-300/65 shadow-[0_12px_36px_rgba(245,158,11,0.34)]" : "bg-slate-950/78 border-emerald-400/50 shadow-[0_12px_32px_rgba(16,185,129,0.24)]") : "bg-slate-950/78 border-rose-400/35"}`,
                    children: [
                      (0, se.jsxs)("div", {
                        className: "flex items-center gap-3 min-w-0",
                        children: [
                          (0, se.jsx)("div", {
                            className:
                              "shrink-0 w-11 h-11 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center",
                            children: (0, se.jsx)(ku, {
                              prizeId: o.targetPrizeId,
                              className: "w-10 h-10",
                            }),
                          }),
                          (0, se.jsxs)("div", {
                            className: "min-w-0",
                            children: [
                              (0, se.jsx)("div", {
                                className:
                                  "font-display font-bold text-sm sm:text-base text-white truncate",
                                children: o.won
                                  ? `\xA1Atrapaste ${o.prizeName}!`
                                  : `Se escap\xF3 ${o.prizeName}`,
                              }),
                              (0, se.jsxs)("div", {
                                className:
                                  "text-xs text-slate-300 flex items-center gap-1.5",
                                children: [
                                  (0, se.jsx)("span", {
                                    className: `font-semibold ${Wo(Ia[o.targetPrizeId].rarity)}`,
                                    children: Ia[o.targetPrizeId].rarityLabel,
                                  }),
                                  (0, se.jsx)("span", {
                                    className: "opacity-40",
                                    children: "\xB7",
                                  }),
                                  (0, se.jsx)("span", {
                                    className:
                                      "font-mono tabular-nums font-bold text-white",
                                    children: o.won
                                      ? ol(o.multiplier)
                                      : "Sin premio",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      o.won
                        ? (0, se.jsxs)("div", {
                            className: "shrink-0 text-right",
                            children: [
                              (0, se.jsxs)("div", {
                                className:
                                  "flex items-center justify-end gap-1.5 font-mono tabular-nums font-bold text-base sm:text-lg text-emerald-300",
                                children: [
                                  (0, se.jsxs)("span", {
                                    children: ["+", fmtAmt(o.currency, o.payout)],
                                  }),
                                  (0, se.jsx)(za, {
                                    currency: o.currency,
                                    size: 16,
                                  }),
                                ],
                              }),
                              (0, se.jsx)("div", {
                                className: "text-[10px] text-slate-400",
                                children:
                                  o.currency === "oro" ? "Oro" : "Cr\xE9ditos",
                              }),
                            ],
                          })
                        : (0, se.jsxs)("div", {
                            className:
                              "shrink-0 text-right font-mono tabular-nums text-xs font-semibold text-rose-300/90",
                            children: ["\u2212", fmtAmt(o.currency, o.bet)],
                          }),
                    ],
                  },
                  o.id,
                ),
              }),
          ],
        }),
      })
    );
  };
  var oL = React;
  var I = jsxRuntime,
    fL = [...Ko].reverse(),
    ns = ({
      currency: e,
      bet: a,
      collection: t,
      history: l,
      stats: u,
      onTopUp: o,
      onResetAll: f,
    }) => {
      let [r, d] = (0, oL.useState)("prizes"),
        i = e === "oro",
        c = Object.values(t).reduce((g, s) => g + s, 0);
      return (0, I.jsxs)("div", {
        className:
          "flex flex-col h-full rounded-2xl bg-[#0c1222]/90 border border-white/10 backdrop-blur-md overflow-hidden shadow-2xl",
        children: [
          (0, I.jsx)("div", {
            className: "p-2 border-b border-white/10 bg-[#080d1a]/75",
            children: (0, I.jsxs)("div", {
              className:
                "grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-black/40 border border-white/5",
              children: [
                (0, I.jsxs)("button", {
                  type: "button",
                  onClick: () => d("prizes"),
                  className: `flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold tracking-wide transition-all cursor-pointer ${r === "prizes" ? (i ? "bg-gradient-to-b from-amber-400/25 to-amber-500/10 text-amber-200 border border-amber-400/35 shadow-sm" : "bg-gradient-to-b from-sky-400/25 to-sky-500/10 text-sky-200 border border-sky-400/35 shadow-sm") : "text-slate-400 hover:text-slate-200 border border-transparent"}`,
                  children: [
                    (0, I.jsx)(kl, { className: "w-3.5 h-3.5" }),
                    (0, I.jsx)("span", { children: "Premios" }),
                    c > 0 &&
                      (0, I.jsxs)("span", {
                        className: "ml-0.5 text-[10px] font-mono opacity-80",
                        children: ["(", c, ")"],
                      }),
                  ],
                }),
                (0, I.jsxs)("button", {
                  type: "button",
                  onClick: () => d("history"),
                  className: `flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold tracking-wide transition-all cursor-pointer ${r === "history" ? (i ? "bg-gradient-to-b from-amber-400/25 to-amber-500/10 text-amber-200 border border-amber-400/35 shadow-sm" : "bg-gradient-to-b from-sky-400/25 to-sky-500/10 text-sky-200 border border-sky-400/35 shadow-sm") : "text-slate-400 hover:text-slate-200 border border-transparent"}`,
                  children: [
                    (0, I.jsx)(Fo, { className: "w-3.5 h-3.5" }),
                    (0, I.jsx)("span", { children: "Historial" }),
                    l.length > 0 &&
                      (0, I.jsxs)("span", {
                        className: "ml-0.5 text-[10px] font-mono opacity-80",
                        children: ["(", l.length, ")"],
                      }),
                  ],
                }),
              ],
            }),
          }),
          r === "prizes"
            ? (0, I.jsxs)("div", {
                className:
                  "flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar",
                children: [
                  (0, I.jsxs)("div", {
                    className: "flex items-center justify-between px-1 pb-1",
                    children: [
                      (0, I.jsx)("span", {
                        className:
                          "text-[11px] font-semibold uppercase tracking-wider text-slate-400",
                        children: "Vitrina de la m\xE1quina",
                      }),
                      (0, I.jsxs)("span", {
                        className: "text-[11px] font-mono text-slate-400",
                        children: [
                          "Apuesta: ",
                          (0, I.jsx)("strong", {
                            className: "text-slate-200",
                            children: fmtAmt(e, a),
                          }),
                        ],
                      }),
                    ],
                  }),
                  fL.map((g) => {
                    let s = Math.round(a * prizeMult(g, e)),
                      p = t[g.id] ?? 0,
                      v = g.rarity === "legendario";
                    return (0, I.jsxs)(
                      "div",
                      {
                        className: `group flex items-center gap-3 p-2.5 rounded-xl border transition-colors ${v ? "bg-gradient-to-r from-amber-500/14 via-amber-400/5 to-transparent border-amber-400/35" : "bg-white/[0.03] border-white/[0.07] hover:border-white/15"}`,
                        children: [
                          (0, I.jsxs)("div", {
                            className:
                              "relative flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center border border-white/10",
                            style: {
                              background: `radial-gradient(circle at 50% 35%, ${g.accentHex}28, rgba(9,13,26,0.92))`,
                            },
                            children: [
                              (0, I.jsx)(ku, {
                                prizeId: g.id,
                                className: "w-10 h-10 drop-shadow",
                              }),
                              p > 0 &&
                                (0, I.jsxs)("span", {
                                  className:
                                    "absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-md bg-slate-900 border border-white/20 text-[10px] font-mono font-bold text-white flex items-center justify-center",
                                  children: ["\xD7", p],
                                }),
                            ],
                          }),
                          (0, I.jsxs)("div", {
                            className: "min-w-0 flex-1",
                            children: [
                              (0, I.jsxs)("div", {
                                className:
                                  "flex items-center justify-between gap-2",
                                children: [
                                  (0, I.jsx)("span", {
                                    className:
                                      "text-sm font-bold text-white truncate",
                                    children: g.name,
                                  }),
                                  (0, I.jsx)("span", {
                                    className: `text-xs font-mono font-extrabold px-1.5 py-0.5 rounded-md bg-black/45 border border-white/10 ${g.textClass}`,
                                    children: ol(prizeMult(g, e)),
                                  }),
                                ],
                              }),
                              (0, I.jsxs)("div", {
                                className:
                                  "flex items-center justify-between gap-2 mt-1",
                                children: [
                                  (0, I.jsx)("span", {
                                    className: `text-[11px] font-semibold ${Wo(g.rarity)}`,
                                    children: g.rarityLabel,
                                  }),
                                  (0, I.jsxs)("span", {
                                    className:
                                      "inline-flex items-center gap-1 text-xs font-mono font-bold text-emerald-300",
                                    children: [
                                      (0, I.jsxs)("span", {
                                        children: ["+", fmtAmt(e, s)],
                                      }),
                                      (0, I.jsx)(za, { currency: e, size: 13 }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      },
                      g.id,
                    );
                  }),
                ],
              })
            : (0, I.jsxs)("div", {
                className: "flex-1 flex flex-col min-h-0",
                children: [
                  (0, I.jsxs)("div", {
                    className:
                      "grid grid-cols-3 gap-2 p-3 border-b border-white/10 bg-black/20",
                    children: [
                      (0, I.jsxs)("div", {
                        className:
                          "rounded-xl bg-white/[0.03] border border-white/[0.06] px-2.5 py-2 text-center",
                        children: [
                          (0, I.jsx)("div", {
                            className:
                              "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
                            children: "Intentos",
                          }),
                          (0, I.jsx)("div", {
                            className:
                              "text-sm font-mono font-bold text-white mt-0.5 tabular-nums",
                            children: u.totalPlays,
                          }),
                        ],
                      }),
                      (0, I.jsxs)("div", {
                        className:
                          "rounded-xl bg-white/[0.03] border border-white/[0.06] px-2.5 py-2 text-center",
                        children: [
                          (0, I.jsx)("div", {
                            className:
                              "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
                            children: "Premios",
                          }),
                          (0, I.jsx)("div", {
                            className:
                              "text-sm font-mono font-bold text-emerald-300 mt-0.5 tabular-nums",
                            children: u.totalWins,
                          }),
                        ],
                      }),
                      (0, I.jsxs)("div", {
                        className:
                          "rounded-xl bg-white/[0.03] border border-white/[0.06] px-2.5 py-2 text-center",
                        children: [
                          (0, I.jsx)("div", {
                            className:
                              "text-[10px] font-semibold uppercase tracking-wider text-slate-400",
                            children: "Mayor \xD7",
                          }),
                          (0, I.jsx)("div", {
                            className:
                              "text-sm font-mono font-bold text-amber-300 mt-0.5 tabular-nums",
                            children:
                              u.biggestMultiplier > 0
                                ? ol(u.biggestMultiplier)
                                : "\u2014",
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, I.jsx)("div", {
                    className:
                      "flex-1 overflow-y-auto p-3 space-y-2 custom-scrollbar",
                    children:
                      l.length === 0
                        ? (0, I.jsxs)("div", {
                            className:
                              "h-full min-h-[210px] flex flex-col items-center justify-center text-center px-4 text-slate-400",
                            children: [
                              (0, I.jsx)(ul, {
                                className: "w-7 h-7 text-slate-500 mb-2",
                              }),
                              (0, I.jsx)("p", {
                                className:
                                  "text-xs font-semibold text-slate-300",
                                children: "A\xFAn no has soltado la garra",
                              }),
                              (0, I.jsx)("p", {
                                className: "text-[11px] text-slate-500 mt-1",
                                children:
                                  "Apunta a un osito, peluche o c\xE1psula dorada y presiona Soltar.",
                              }),
                            ],
                          })
                        : l.map((g) =>
                            (0, I.jsxs)(
                              "div",
                              {
                                className: `flex items-center gap-2.5 px-2.5 py-2 rounded-xl border ${g.won ? "bg-emerald-500/[0.07] border-emerald-400/25" : "bg-white/[0.025] border-white/[0.06]"}`,
                                children: [
                                  (0, I.jsx)("div", {
                                    className:
                                      "w-9 h-9 rounded-lg bg-black/40 border border-white/10 flex items-center justify-center flex-shrink-0",
                                    children: (0, I.jsx)(ku, {
                                      prizeId: g.targetPrizeId,
                                      className: "w-8 h-8",
                                    }),
                                  }),
                                  (0, I.jsxs)("div", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                      (0, I.jsxs)("div", {
                                        className:
                                          "flex items-center justify-between gap-2",
                                        children: [
                                          (0, I.jsx)("span", {
                                            className:
                                              "text-xs font-bold text-slate-100 truncate",
                                            children: g.prizeName,
                                          }),
                                          g.won
                                            ? (0, I.jsxs)("span", {
                                                className:
                                                  "inline-flex items-center gap-1 text-xs font-mono font-extrabold text-emerald-300 tabular-nums",
                                                children: [
                                                  "+",
                                                  fmtAmt(g.currency, g.payout),
                                                  (0, I.jsx)(za, {
                                                    currency: g.currency,
                                                    size: 12,
                                                  }),
                                                ],
                                              })
                                            : (0, I.jsxs)("span", {
                                                className:
                                                  "inline-flex items-center gap-1 text-xs font-mono font-semibold text-rose-300/80 tabular-nums",
                                                children: [
                                                  "-",
                                                  fmtAmt(g.currency, g.bet),
                                                  (0, I.jsx)(za, {
                                                    currency: g.currency,
                                                    size: 12,
                                                  }),
                                                ],
                                              }),
                                        ],
                                      }),
                                      (0, I.jsxs)("div", {
                                        className:
                                          "flex items-center justify-between text-[10px] text-slate-400 mt-0.5",
                                        children: [
                                          (0, I.jsx)("span", {
                                            children: g.won
                                              ? `Atrapado \xB7 ${ol(g.multiplier)}`
                                              : "Se resbal\xF3 al subir",
                                          }),
                                          (0, I.jsxs)("span", {
                                            className: "font-mono",
                                            children: ["Apuesta ", fmtAmt(g.currency, g.bet)],
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              g.id,
                            ),
                          ),
                  }),
                  (0, I.jsxs)("div", {
                    className:
                      "px-3 py-2.5 border-t border-white/10 bg-[#080d1a]/80 flex items-center justify-between gap-2",
                    children: [
                      (0, I.jsx)("button", {
                        type: "button",
                        onClick: o,
                        className: `text-xs font-semibold transition-colors cursor-pointer ${i ? "text-amber-300/90 hover:text-amber-200" : "text-sky-300/90 hover:text-sky-200"}`,
                        children: "Ir a la Caja",
                      }),
                      (0, I.jsxs)("button", {
                        type: "button",
                        onClick: f,
                        className:
                          "inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-rose-300 transition-colors cursor-pointer",
                        children: [
                          (0, I.jsx)(Xo, { className: "w-3.5 h-3.5" }),
                          (0, I.jsx)("span", { children: "Borrar historial" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
        ],
      });
    },
    rL = ({ open: e, onClose: a, currency: c = "oro" }) =>
      e
        ? (0, I.jsx)("div", {
            className:
              "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm",
            role: "dialog",
            "aria-modal": "true",
            "aria-label": "C\xF3mo se juega Garra Gold",
            onClick: a,
            children: (0, I.jsxs)("div", {
              className:
                "w-full max-w-xl max-h-[88vh] flex flex-col rounded-2xl bg-[#0d1426] border border-amber-400/25 shadow-2xl overflow-hidden",
              onClick: (t) => t.stopPropagation(),
              children: [
                (0, I.jsxs)("div", {
                  className:
                    "flex items-center justify-between px-5 py-4 border-b border-white/10 bg-[#090e1c]",
                  children: [
                    (0, I.jsxs)("div", {
                      children: [
                        (0, I.jsx)("h2", {
                          className:
                            "text-lg font-display font-extrabold text-white tracking-tight",
                          children: "C\xF3mo jugar a Garra Gold",
                        }),
                        (0, I.jsx)("p", {
                          className: "text-xs text-slate-400 mt-0.5",
                          children:
                            "Apunta la garra, sujeta tu premio favorito y ll\xE9valo hasta la salida.",
                        }),
                      ],
                    }),
                    (0, I.jsx)("button", {
                      type: "button",
                      onClick: a,
                      "aria-label": "Cerrar gu\xEDa",
                      className:
                        "w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer",
                      children: (0, I.jsx)(El, { className: "w-4 h-4" }),
                    }),
                  ],
                }),
                (0, I.jsxs)("div", {
                  className: "overflow-y-auto p-5 space-y-5 custom-scrollbar",
                  children: [
                    (0, I.jsxs)("div", {
                      className: "grid grid-cols-1 sm:grid-cols-3 gap-2.5",
                      children: [
                        (0, I.jsxs)("div", {
                          className:
                            "rounded-xl bg-white/[0.03] border border-white/10 p-3",
                          children: [
                            (0, I.jsx)("div", {
                              className:
                                "text-xs font-bold text-amber-300 mb-1",
                              children: "1. Apunta",
                            }),
                            (0, I.jsxs)("p", {
                              className:
                                "text-xs text-slate-300 leading-relaxed",
                              children: [
                                "Mueve la garra con ",
                                (0, I.jsx)("strong", { children: "< >" }),
                                ", las flechas del teclado o tocando directamente dentro de la vitrina.",
                              ],
                            }),
                          ],
                        }),
                        (0, I.jsxs)("div", {
                          className:
                            "rounded-xl bg-white/[0.03] border border-white/10 p-3",
                          children: [
                            (0, I.jsx)("div", {
                              className:
                                "text-xs font-bold text-amber-300 mb-1",
                              children: "2. Suelta",
                            }),
                            (0, I.jsxs)("p", {
                              className:
                                "text-xs text-slate-300 leading-relaxed",
                              children: [
                                "El l\xE1ser te muestra qu\xE9 premio est\xE1 debajo y cu\xE1nto paga. Pulsa",
                                " ",
                                (0, I.jsx)("strong", { children: "Soltar" }),
                                " o ",
                                (0, I.jsx)("strong", { children: "Espacio" }),
                                ".",
                              ],
                            }),
                          ],
                        }),
                        (0, I.jsxs)("div", {
                          className:
                            "rounded-xl bg-white/[0.03] border border-white/10 p-3",
                          children: [
                            (0, I.jsx)("div", {
                              className:
                                "text-xs font-bold text-amber-300 mb-1",
                              children: "3. Cobra",
                            }),
                            (0, I.jsxs)("p", {
                              className:
                                "text-xs text-slate-300 leading-relaxed",
                              children: [
                                "Si la garra mantiene el agarre hasta la ",
                                (0, I.jsx)("strong", { children: "SALIDA" }),
                                ", ganas al instante. \xA1A veces puede resbalar al subir!",
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, I.jsxs)("div", {
                      children: [
                        (0, I.jsx)("h3", {
                          className:
                            "text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5",
                          children:
                            "Premios y multiplicadores en la m\xE1quina",
                        }),
                        (0, I.jsx)("div", {
                          className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
                          children: fL.map((t) =>
                            (0, I.jsxs)(
                              "div",
                              {
                                className:
                                  "flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08]",
                                children: [
                                  (0, I.jsx)("div", {
                                    className:
                                      "w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10",
                                    style: {
                                      background: `radial-gradient(circle at 50% 35%, ${t.accentHex}30, rgba(9,13,26,0.92))`,
                                    },
                                    children: (0, I.jsx)(ku, {
                                      prizeId: t.id,
                                      className: "w-10 h-10",
                                    }),
                                  }),
                                  (0, I.jsxs)("div", {
                                    className: "min-w-0 flex-1",
                                    children: [
                                      (0, I.jsxs)("div", {
                                        className:
                                          "flex items-center justify-between gap-2",
                                        children: [
                                          (0, I.jsx)("span", {
                                            className:
                                              "text-sm font-bold text-white truncate",
                                            children: t.name,
                                          }),
                                          (0, I.jsx)("span", {
                                            className: `text-xs font-mono font-extrabold ${t.textClass}`,
                                            children: ol(prizeMult(t, c)),
                                          }),
                                        ],
                                      }),
                                      (0, I.jsxs)("div", {
                                        className:
                                          "text-[11px] text-slate-400 mt-0.5 leading-snug",
                                        children: [
                                          (0, I.jsx)("span", {
                                            className: `font-semibold ${Wo(t.rarity)}`,
                                            children: t.rarityLabel,
                                          }),
                                          " ",
                                          "\xB7 ",
                                          t.category,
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
                (0, I.jsx)("div", {
                  className:
                    "px-5 py-3.5 border-t border-white/10 bg-[#090e1c] flex justify-end",
                  children: (0, I.jsx)("button", {
                    type: "button",
                    onClick: a,
                    className:
                      "px-5 py-2 rounded-xl bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-500/20 hover:brightness-105 transition cursor-pointer",
                    children: "\xA1Entendido, a jugar!",
                  }),
                }),
              ],
            }),
          })
        : null;
  var Kr = React,
    nL = jsxRuntime,
    dL = ({ burstKey: e, currency: a, intensity: t }) => {
      let l = (0, Kr.useRef)(null);
      return (
        (0, Kr.useEffect)(() => {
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
          let r = t === "jackpot" ? 92 : t === "big" ? 52 : 24,
            d = window.innerWidth * 0.44,
            i = window.innerHeight * 0.42,
            c = [];
          for (let M = 0; M < r; M++) {
            let R = -Math.PI / 2 + (Math.random() - 0.5) * 1.65,
              m = 6 + Math.random() * (t === "jackpot" ? 12 : 8.5);
            c.push({
              x: d + (Math.random() - 0.5) * 180,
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
          let g = 0,
            s = performance.now(),
            p = t === "jackpot" ? 3200 : 2e3,
            v = (M) => {
              let R = M - s;
              o.clearRect(0, 0, u.width, u.height);
              let m = 0;
              for (let n of c)
                if (
                  ((n.vy += 0.3),
                  (n.x += n.vx),
                  (n.y += n.vy),
                  (n.spin += n.vspin),
                  R > p - 500 &&
                    (n.alpha = Math.max(0, 1 - (R - (p - 500)) / 500)),
                  n.y < u.height + 30 && n.alpha > 0.02)
                ) {
                  if (
                    (m++,
                    o.save(),
                    (o.globalAlpha = n.alpha),
                    o.translate(n.x, n.y),
                    o.rotate(n.tilt),
                    n.kind === "spark")
                  )
                    ((o.fillStyle = a === "oro" ? "#fef08a" : "#bae6fd"),
                      o.beginPath(),
                      o.arc(0, 0, n.size * 0.35, 0, Math.PI * 2),
                      o.fill());
                  else if (n.kind === "coin") {
                    let h = Math.max(0.2, Math.abs(Math.cos(n.spin)));
                    o.scale(h, 1);
                    let C = o.createRadialGradient(-2, -2, 1, 0, 0, n.size);
                    (C.addColorStop(0, "#fffbeb"),
                      C.addColorStop(0.45, "#facc15"),
                      C.addColorStop(1, "#92400e"),
                      o.beginPath(),
                      o.arc(0, 0, n.size, 0, Math.PI * 2),
                      (o.fillStyle = C),
                      o.fill(),
                      (o.strokeStyle = "#fef08a"),
                      (o.lineWidth = 1.2),
                      o.stroke());
                  } else {
                    let h = Math.max(0.28, Math.abs(Math.cos(n.spin)));
                    o.scale(h, 1);
                    let C = o.createLinearGradient(
                      -n.size,
                      -n.size,
                      n.size,
                      n.size,
                    );
                    (C.addColorStop(0, "#f0f9ff"),
                      C.addColorStop(0.5, "#38bdf8"),
                      C.addColorStop(1, "#1d4ed8"),
                      o.beginPath(),
                      o.moveTo(0, -n.size),
                      o.lineTo(n.size * 0.85, 0),
                      o.lineTo(0, n.size),
                      o.lineTo(-n.size * 0.85, 0),
                      o.closePath(),
                      (o.fillStyle = C),
                      o.fill(),
                      (o.strokeStyle = "#e0f2fe"),
                      (o.lineWidth = 1.2),
                      o.stroke());
                  }
                  o.restore();
                }
              m > 0 && R < p + 300
                ? (g = requestAnimationFrame(v))
                : o.clearRect(0, 0, u.width, u.height);
            };
          return (
            (g = requestAnimationFrame(v)),
            () => {
              (cancelAnimationFrame(g),
                window.removeEventListener("resize", f));
            }
          );
        }, [e, a, t]),
        e === 0
          ? null
          : (0, nL.jsx)("canvas", {
              ref: l,
              className: "pointer-events-none fixed inset-0 z-50",
              "aria-hidden": "true",
            })
      );
    };
  var T = jsxRuntime;
  export function GarraGoldGame(props: GarraGoldGameProps) {
    let [e, a] = (0, K.useState)(() => normalizeBet(jh())),
      [t, l] = (0, K.useState)("IDLE"),
      [u, o] = (0, K.useState)(null),
      [f, r] = (0, K.useState)(null),
      [d, i] = (0, K.useState)("manual"),
      [c, g] = (0, K.useState)(10),
      [s, p] = (0, K.useState)(!1),
      [v, M] = (0, K.useState)(0),
      [R, m] = (0, K.useState)(10),
      [n, h] = (0, K.useState)(!1),
      [C, A] = (0, K.useState)(!1),
      [N, D] = (0, K.useState)(0),
      [O, he] = (0, K.useState)("small"),
      w = (0, K.useRef)(0),
      ie = (0, K.useRef)(0),
      L = (0, K.useRef)(null),
      X = (0, K.useRef)(!1),
      B = (0, K.useRef)(0),
      Ne = (0, K.useRef)(e);
    Ne.current = e;
    let fl = (0, K.useRef)(t);
    fl.current = t;
    let latestRef = (0, K.useRef)(props);
    latestRef.current = props;
    let pendingStartRef = (0, K.useRef)(false);
    let balanceOf = (cur) => (cur === "oro" ? latestRef.current.user.coins : latestRef.current.user.balance);
    let Ke = e.currency === "oro",
      rl = balanceOf(e.currency),
      be = t !== "IDLE" && t !== "RESULT",
      Tt = rl >= e.bet;
    (0, K.useEffect)(() => {
      (Te.setEnabled(e.soundEnabled), Qh(e));
    }, [e]);
    let va = (0, K.useCallback)(() => {
      ((X.current = !1),
        (B.current = 0),
        p(!1),
        L.current !== null &&
          (window.clearTimeout(L.current), (L.current = null)));
    }, []);
    (0, K.useEffect)(
      () => () => {
        L.current !== null && window.clearTimeout(L.current);
      },
      [],
    );
    let xe = (0, K.useCallback)(
        (k) => {
          let H = Ne.current;
          if (pendingStartRef.current || balanceOf(H.currency) < H.bet) return (k && va(), !1);
          ((w.current = 0), (ie.current += 1));
          let Y = {
            dropId: ie.current,
            bet: H.bet,
            currency: H.currency,
            autoTargetX: k ? 0.26 + Math.random() * 0.63 : void 0,
          };
          pendingStartRef.current = true;
          latestRef.current
            .onStartRound({
              betKind: H.currency === "oro" ? "coins" : "cash",
              stakeAmount: H.bet,
              summary: `Garra Gold \u00b7 ${fmtAmt(H.currency, H.bet)}`,
            })
            .then((roundId) => {
              pendingStartRef.current = false;
              if (!roundId) return void va();
              o({ ...Y, roundId });
            })
            .catch((err) => {
              pendingStartRef.current = false;
              va();
              latestRef.current.onToast(err instanceof Error ? err.message : "No se pudo iniciar la jugada.");
            });
          return !0;
        },
        [va],
      ),
      P = (0, K.useCallback)(() => {
        be || X.current || (Tt && (Te.playSelect(660), xe(!1)));
      }, [be, Tt, xe]),
      rt = (0, K.useCallback)(() => {
        be ||
          balanceOf(Ne.current.currency) < Ne.current.bet ||
          (Te.playSelect(740),
          (X.current = !0),
          (B.current = c - 1),
          p(!0),
          m(c),
          M(0),
          xe(!0));
      }, [be, c, xe]),
      S = (0, K.useCallback)(
        (k) => {
          let H = Yh({
            currency: k.currency,
            bet: k.bet,
            targetPrizeId: k.targetPrizeId,
            won: k.won,
          });
          if ((r(H), H.won)) {
            let j = Ia[H.targetPrizeId];
            (Te.playPrizeWin(j.rarity),
              he(
                j.rarity === "legendario"
                  ? "jackpot"
                  : j.rarity === "epico" || j.rarity === "raro"
                    ? "big"
                    : "small",
              ),
              D((Y) => Y + 1));
          }
          if (k.roundId) {
            latestRef.current
              .onSettleRound({
                roundId: k.roundId,
                betKind: H.currency === "oro" ? "coins" : "cash",
                stakeAmount: H.bet,
                outcome: H.won ? "won" : "lost",
                multiplierBps: H.won ? Math.round(H.multiplier * 100) : 0,
                payoutAmount: H.payout,
                coinReward: 0,
                summary: `Garra Gold \u00b7 ${H.prizeName} \u00b7 ${H.won ? "Premio" : "Sin premio"}`,
              })
              .catch((err) => latestRef.current.onToast(err instanceof Error ? err.message : "No se pudo registrar la jugada."));
          }
          if (
            (a((j) => {
              let Ye = H.won
                  ? {
                      ...j.collection,
                      [H.targetPrizeId]:
                        (j.collection[H.targetPrizeId] ?? 0) + 1,
                    }
                  : j.collection,
                qe = H.won ? j.stats.currentStreak + 1 : 0;
              return {
                ...j,
                collection: Ye,
                history: [H, ...j.history].slice(0, 40),
                stats: {
                  ...j.stats,
                  totalPlays: j.stats.totalPlays + 1,
                  totalWins: j.stats.totalWins + (H.won ? 1 : 0),
                  biggestMultiplier: Math.max(
                    j.stats.biggestMultiplier,
                    H.multiplier,
                  ),
                  biggestPayout: Math.max(j.stats.biggestPayout, H.payout),
                  currentStreak: qe,
                  bestStreak: Math.max(j.stats.bestStreak, qe),
                  totalWon: j.stats.totalWon + H.payout,
                },
              };
            }),
            X.current)
          )
            if ((M((j) => j + 1), B.current > 0)) {
              let j = Math.round(620 / Ne.current.speed);
              L.current = window.setTimeout(() => {
                if (!X.current) return;
                ((B.current -= 1), xe(!0) || va());
              }, j);
            } else
              L.current = window.setTimeout(() => {
                va();
              }, 420);
        },
        [xe, va],
      );
    (0, K.useEffect)(() => {
      let k = (Y) => {
          if (Y.key === "Escape") {
            (n && h(!1), C && A(!1));
            return;
          }
          if (n || C) return;
          let Ye =
            (fl.current === "IDLE" || fl.current === "RESULT") && !X.current;
          if (Y.key === "ArrowLeft" || Y.key === "a" || Y.key === "A")
            Ye && (Y.preventDefault(), (w.current = -1));
          else if (Y.key === "ArrowRight" || Y.key === "d" || Y.key === "D")
            Ye && (Y.preventDefault(), (w.current = 1));
          else if (Y.key === " " || Y.key === "Enter") {
            if (
              document.activeElement &&
              document.activeElement.tagName === "BUTTON" &&
              Y.key === "Enter"
            )
              return;
            (Y.preventDefault(), X.current ? va() : Ye && P());
          }
        },
        H = (Y) => {
          (Y.key === "ArrowLeft" ||
            Y.key === "a" ||
            Y.key === "A" ||
            Y.key === "ArrowRight" ||
            Y.key === "d" ||
            Y.key === "D") &&
            (w.current = 0);
        },
        j = () => {
          w.current = 0;
        };
      return (
        window.addEventListener("keydown", k),
        window.addEventListener("keyup", H),
        window.addEventListener("blur", j),
        () => {
          (window.removeEventListener("keydown", k),
            window.removeEventListener("keyup", H),
            window.removeEventListener("blur", j));
        }
      );
    }, [n, C, P, va]);
    let Ta = (k) => {
        be ||
          s ||
          (k !== e.currency &&
            (Te.playSelect(k === "oro" ? 680 : 580),
            a((H) => normalizeBet({ ...H, currency: k }))));
      },
      Ie = (k) => {
        be || s || (Te.playSelect(540 + k), a((H) => ({ ...H, bet: k })));
      },
      la = (k) => {
        (Te.playSelect(620), a((H) => ({ ...H, speed: k })));
      },
      Eu = () => {
        Te.playSelect(780);
        latestRef.current.onGoWallet();
      },
      Uu = () => {
        (va(),
          Te.playSelect(460),
          r(null),
          a((k) => ({ ...k, history: [], stats: { ...Gh } })));
      },
      $o = (k) => {
        be || s || (w.current = k);
      },
      At = () => {
        w.current = 0;
      },
      ef = () =>
        t === "DROPPING"
          ? "Bajando garra..."
          : t === "GRABBING"
            ? "Sujetando..."
            : t === "LIFTING"
              ? "Subiendo..."
              : t === "CARRYING" || t === "CHUTE_DROP"
                ? "Llevando a salida..."
                : t === "SLIP_FALL"
                  ? "\xA1Se resbal\xF3!"
                  : `Soltar \xB7 ${fmtAmt(e.currency, e.bet)}`;
    return (0, T.jsxs)("div", {
      className: `min-h-screen text-slate-100 transition-colors duration-500 ${Ke ? "arcade-bg-oro" : "arcade-bg-creditos"}`,
      children: [
        (0, T.jsx)("style", { children: GARRA_CSS }),
        (0, T.jsx)(dL, { burstKey: N, currency: e.currency, intensity: O }),
        (0, T.jsx)("header", {
          className:
            "sticky top-0 z-30 border-b border-white/[0.08] bg-[#070b16]/85 backdrop-blur-md",
          children: (0, T.jsxs)("div", {
            className:
              "max-w-[1200px] mx-auto px-3 sm:px-5 h-15 flex items-center justify-between gap-3",
            children: [
              (0, T.jsxs)("div", {
                className: "flex items-center gap-2.5 min-w-0",
                children: [(0, T.jsx)("button", {
                        type: "button",
                        onClick: () => latestRef.current.onGoBack(),
                        "aria-label": "Volver",
                        className: "w-9 h-9 rounded-xl bg-white/[0.06] hover:bg-white/10 border border-white/10 text-slate-200 font-bold flex items-center justify-center cursor-pointer flex-shrink-0",
                        children: "\u2190",
                      }),
                      
                  (0, T.jsx)(Jh, {
                    className: "w-9 h-9 flex-shrink-0 drop-shadow",
                  }),
                  (0, T.jsxs)("div", {
                    className: "min-w-0",
                    children: [
                      (0, T.jsx)("h1", {
                        className:
                          "font-display font-black text-lg sm:text-xl tracking-tight leading-none bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 bg-clip-text text-transparent",
                        children: "Garra Gold",
                      }),
                      (0, T.jsx)("p", {
                        className:
                          "text-[11px] text-slate-400 hidden sm:block mt-0.5",
                        children: "M\xE1quina Arcade de Peluches y Premios",
                      }),
                    ],
                  }),
                ],
              }),
              (0, T.jsxs)("div", {
                className: "flex items-center gap-2",
                children: [
                  (0, T.jsxs)("button", {
                    type: "button",
                    onClick: () => A(!0),
                    className:
                      "lg:hidden inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition cursor-pointer",
                    children: [
                      (0, T.jsx)(kl, {
                        className: "w-3.5 h-3.5 text-amber-300",
                      }),
                      (0, T.jsx)("span", { children: "Premios" }),
                    ],
                  }),
                  (0, T.jsxs)("button", {
                    type: "button",
                    onClick: () => h(!0),
                    className:
                      "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 transition cursor-pointer",
                    children: [
                      (0, T.jsx)(Va, {
                        className: "w-3.5 h-3.5 text-amber-300",
                      }),
                      (0, T.jsx)("span", {
                        className: "hidden xs:inline",
                        children: "C\xF3mo se juega",
                      }),
                      (0, T.jsx)("span", {
                        className: "xs:hidden",
                        children: "Gu\xEDa",
                      }),
                    ],
                  }),
                  (0, T.jsx)("button", {
                    type: "button",
                    onClick: () =>
                      a((k) => ({ ...k, soundEnabled: !k.soundEnabled })),
                    "aria-label": e.soundEnabled
                      ? "Silenciar sonido"
                      : "Activar sonido",
                    className:
                      "w-9 h-9 rounded-xl bg-white/[0.06] hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-200 transition cursor-pointer",
                    children: e.soundEnabled
                      ? (0, T.jsx)(jo, { className: "w-4 h-4 text-amber-300" })
                      : (0, T.jsx)(Qo, { className: "w-4 h-4 text-slate-500" }),
                  }),
                ],
              }),
            ],
          }),
        }),
        (0, T.jsx)("main", {
          className: "max-w-[1200px] mx-auto px-3 sm:px-5 py-4 sm:py-5",
          children: (0, T.jsxs)("div", {
            className: "flex flex-col lg:flex-row gap-4 sm:gap-5 items-stretch",
            children: [
              (0, T.jsxs)("section", {
                className: "flex-1 min-w-0 flex flex-col gap-3.5",
                children: [
                  (0, T.jsxs)("div", {
                    className:
                      "flex flex-wrap items-center justify-between gap-2.5 p-1.5 rounded-2xl bg-[#0b1020]/90 border border-white/10 shadow-lg",
                    children: [
                      (0, T.jsxs)("div", {
                        className:
                          "grid grid-cols-2 gap-1.5 flex-1 min-w-[210px] max-w-[330px]",
                        children: [
                          (0, T.jsxs)("button", {
                            type: "button",
                            disabled: be || s,
                            onClick: () => Ta("oro"),
                            className: `flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-sm font-extrabold transition-all cursor-pointer disabled:opacity-60 ${Ke ? "bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 text-slate-950 shadow-md shadow-amber-500/25" : "text-slate-300 hover:text-white hover:bg-white/5"}`,
                            children: [
                              (0, T.jsx)(za, { currency: "oro", size: 16 }),
                              (0, T.jsx)("span", { children: "Oro" }),
                            ],
                          }),
                          (0, T.jsxs)("button", {
                            type: "button",
                            disabled: be || s,
                            onClick: () => Ta("creditos"),
                            className: `flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-sm font-extrabold transition-all cursor-pointer disabled:opacity-60 ${Ke ? "text-slate-300 hover:text-white hover:bg-white/5" : "bg-gradient-to-b from-sky-300 via-sky-400 to-blue-500 text-slate-950 shadow-md shadow-sky-500/25"}`,
                            children: [
                              (0, T.jsx)(za, {
                                currency: "creditos",
                                size: 16,
                              }),
                              (0, T.jsx)("span", { children: "Cr\xE9ditos" }),
                            ],
                          }),
                        ],
                      }),
                      (0, T.jsxs)("div", {
                        className: "flex items-center gap-2 pr-1.5",
                        children: [
                          (0, T.jsxs)("div", {
                            className:
                              "flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-black/45 border border-white/10",
                            children: [
                              (0, T.jsx)(za, {
                                currency: e.currency,
                                size: 18,
                              }),
                              (0, T.jsx)("span", {
                                className:
                                  "font-mono font-extrabold text-base sm:text-lg text-white tabular-nums",
                                children: fmtAmt(e.currency, rl),
                              }),
                            ],
                          }),
                          !Tt &&
                            !be &&
                            (0, T.jsx)("button", {
                              type: "button",
                              onClick: Eu,
                              className:
                                "px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-xs font-bold text-emerald-200 transition cursor-pointer",
                              children: "+2,500",
                            }),
                        ],
                      }),
                    ],
                  }),
                  (0, T.jsx)("div", {
                    className: `rounded-3xl p-2 sm:p-2.5 border transition-colors ${Ke ? "claw-cabinet-oro" : "claw-cabinet-creditos"}`,
                    children: (0, T.jsx)(uL, {
                      currency: e.currency,
                      bet: e.bet,
                      phase: t,
                      dropCommand: u,
                      moveDirRef: w,
                      lastRecord: f,
                      speed: e.speed,
                      canAim: !be && !s,
                      onPhaseChange: l,
                      onGrabResolved: S,
                    }),
                  }),
                  (0, T.jsxs)("div", {
                    className:
                      "rounded-2xl bg-[#0c1222]/95 border border-white/10 p-3 sm:p-3.5 shadow-xl space-y-3",
                    children: [
                      d === "manual"
                        ? (0, T.jsxs)("div", {
                            className: "flex items-center gap-2.5",
                            children: [
                              (0, T.jsx)("button", {
                                type: "button",
                                disabled: be || s,
                                onPointerDown: () => $o(-1),
                                onPointerUp: At,
                                onPointerLeave: At,
                                onPointerCancel: At,
                                "aria-label": "Mover garra a la izquierda",
                                className:
                                  "w-14 sm:w-16 h-13 sm:h-14 rounded-2xl bg-slate-800/90 hover:bg-slate-700/90 active:scale-95 border border-white/15 flex items-center justify-center text-white shadow-inner transition cursor-pointer disabled:opacity-45 select-none touch-none",
                                children: (0, T.jsx)(_o, {
                                  className: "w-7 h-7",
                                }),
                              }),
                              (0, T.jsxs)("button", {
                                type: "button",
                                disabled: be || s || !Tt,
                                onClick: P,
                                className: `flex-1 h-13 sm:h-14 rounded-2xl font-display font-black text-base sm:text-lg tracking-wide flex items-center justify-center gap-2.5 transition-all active:scale-[0.985] cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed ${Ke ? "bg-gradient-to-b from-amber-200 via-amber-400 to-amber-500 text-slate-950 shadow-lg shadow-amber-500/25 hover:brightness-105" : "bg-gradient-to-b from-sky-200 via-sky-400 to-blue-500 text-slate-950 shadow-lg shadow-sky-500/25 hover:brightness-105"}`,
                                children: [
                                  (0, T.jsx)("span", { children: ef() }),
                                  !be &&
                                    (0, T.jsx)(za, {
                                      currency: e.currency,
                                      size: 20,
                                    }),
                                ],
                              }),
                              (0, T.jsx)("button", {
                                type: "button",
                                disabled: be || s,
                                onPointerDown: () => $o(1),
                                onPointerUp: At,
                                onPointerLeave: At,
                                onPointerCancel: At,
                                "aria-label": "Mover garra a la derecha",
                                className:
                                  "w-14 sm:w-16 h-13 sm:h-14 rounded-2xl bg-slate-800/90 hover:bg-slate-700/90 active:scale-95 border border-white/15 flex items-center justify-center text-white shadow-inner transition cursor-pointer disabled:opacity-45 select-none touch-none",
                                children: (0, T.jsx)(Go, {
                                  className: "w-7 h-7",
                                }),
                              }),
                            ],
                          })
                        : (0, T.jsxs)("div", {
                            className: "space-y-2.5",
                            children: [
                              (0, T.jsxs)("div", {
                                className:
                                  "grid grid-cols-1 sm:grid-cols-2 gap-2.5",
                                children: [
                                  (0, T.jsxs)("div", {
                                    className:
                                      "flex items-center gap-2 bg-black/35 rounded-xl p-1.5 border border-white/[0.07]",
                                    children: [
                                      (0, T.jsx)("span", {
                                        className:
                                          "text-[11px] font-semibold text-slate-400 pl-2",
                                        children: "Intentos",
                                      }),
                                      (0, T.jsx)("div", {
                                        className:
                                          "grid grid-cols-3 gap-1 flex-1",
                                        children: Hh.map((k) =>
                                          (0, T.jsxs)(
                                            "button",
                                            {
                                              type: "button",
                                              disabled: s,
                                              onClick: () => {
                                                (Te.playSelect(600), g(k));
                                              },
                                              className: `py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer disabled:opacity-50 ${c === k ? (Ke ? "bg-amber-400 text-slate-950" : "bg-sky-400 text-slate-950") : "text-slate-300 hover:bg-white/5"}`,
                                              children: [k, "\xD7"],
                                            },
                                            k,
                                          ),
                                        ),
                                      }),
                                    ],
                                  }),
                                  (0, T.jsxs)("div", {
                                    className:
                                      "flex items-center gap-2 bg-black/35 rounded-xl p-1.5 border border-white/[0.07]",
                                    children: [
                                      (0, T.jsx)("span", {
                                        className:
                                          "text-[11px] font-semibold text-slate-400 pl-2",
                                        children: "Velocidad",
                                      }),
                                      (0, T.jsx)("div", {
                                        className:
                                          "grid grid-cols-3 gap-1 flex-1",
                                        children: Ph.map((k) =>
                                          (0, T.jsxs)(
                                            "button",
                                            {
                                              type: "button",
                                              onClick: () => la(k),
                                              className: `py-1.5 rounded-lg text-xs font-mono font-bold transition cursor-pointer ${e.speed === k ? (Ke ? "bg-amber-400 text-slate-950" : "bg-sky-400 text-slate-950") : "text-slate-300 hover:bg-white/5"}`,
                                              children: ["x", k],
                                            },
                                            k,
                                          ),
                                        ),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              s
                                ? (0, T.jsxs)("button", {
                                    type: "button",
                                    onClick: va,
                                    className:
                                      "w-full h-12 rounded-2xl font-display font-black text-sm sm:text-base flex items-center justify-center gap-2 bg-gradient-to-b from-rose-500 to-rose-700 text-white shadow-lg shadow-rose-600/25 hover:brightness-110 transition cursor-pointer",
                                    children: [
                                      (0, T.jsx)(Yo, {
                                        className: "w-4 h-4 fill-current",
                                      }),
                                      (0, T.jsxs)("span", {
                                        children: [
                                          "Detener autom\xE1tico \xB7 ",
                                          v,
                                          " / ",
                                          R,
                                        ],
                                      }),
                                    ],
                                  })
                                : (0, T.jsxs)("button", {
                                    type: "button",
                                    disabled: be || !Tt,
                                    onClick: rt,
                                    className: `w-full h-12 rounded-2xl font-display font-black text-sm sm:text-base flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50 ${Ke ? "bg-gradient-to-b from-amber-200 via-amber-400 to-amber-500 text-slate-950 shadow-lg shadow-amber-500/20" : "bg-gradient-to-b from-sky-200 via-sky-400 to-blue-500 text-slate-950 shadow-lg shadow-sky-500/20"}`,
                                    children: [
                                      (0, T.jsx)(Vo, {
                                        className: "w-4 h-4 fill-current",
                                      }),
                                      (0, T.jsxs)("span", {
                                        children: [
                                          "Iniciar autom\xE1tico (",
                                          c,
                                          "\xD7 \xB7 ",
                                          fmtAmt(e.currency, e.bet),
                                          ")",
                                        ],
                                      }),
                                    ],
                                  }),
                            ],
                          }),
                      (0, T.jsxs)("div", {
                        className:
                          "flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-1 border-t border-white/[0.07]",
                        children: [
                          (0, T.jsxs)("div", {
                            className:
                              "grid grid-cols-2 gap-1 p-1 rounded-xl bg-black/40 border border-white/[0.06] sm:w-[210px]",
                            children: [
                              (0, T.jsx)("button", {
                                type: "button",
                                disabled: s,
                                onClick: () => {
                                  (Te.playSelect(560), i("manual"));
                                },
                                className: `py-1.5 px-3 rounded-lg text-xs font-bold transition cursor-pointer disabled:opacity-50 ${d === "manual" ? "bg-white/12 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"}`,
                                children: "Manual",
                              }),
                              (0, T.jsx)("button", {
                                type: "button",
                                onClick: () => {
                                  (Te.playSelect(640), i("auto"));
                                },
                                className: `py-1.5 px-3 rounded-lg text-xs font-bold transition cursor-pointer ${d === "auto" ? "bg-white/12 text-white shadow-sm" : "text-slate-400 hover:text-slate-200"}`,
                                children: "Autom\xE1tico",
                              }),
                            ],
                          }),
                          (0, T.jsxs)("div", {
                            className:
                              "flex items-center gap-2 flex-1 sm:justify-end",
                            children: [
                              (0, T.jsx)("span", {
                                className:
                                  "text-[11px] font-semibold uppercase tracking-wider text-slate-400 hidden sm:inline",
                                children: "Apuesta",
                              }),
                              (0, T.jsx)("div", {
                                className:
                                  "grid grid-cols-4 gap-1.5 flex-1 sm:flex-initial sm:w-[300px]",
                                children: betOptionsFor(e.currency).map((k) => {
                                  let H = e.bet === k;
                                  return (0, T.jsxs)(
                                    "button",
                                    {
                                      type: "button",
                                      disabled: be || s,
                                      onClick: () => Ie(k),
                                      className: `flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-mono font-extrabold border transition cursor-pointer disabled:opacity-55 ${H ? (Ke ? "bg-amber-400/20 border-amber-300/70 text-amber-200 shadow-sm" : "bg-sky-400/20 border-sky-300/70 text-sky-200 shadow-sm") : "bg-white/[0.03] border-white/10 text-slate-300 hover:bg-white/[0.07]"}`,
                                      children: [
                                        (0, T.jsx)(za, {
                                          currency: e.currency,
                                          size: 13,
                                        }),
                                        (0, T.jsx)("span", { children: fmtAmt(e.currency, k) }),
                                      ],
                                    },
                                    k,
                                  );
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, T.jsx)("aside", {
                className: "hidden lg:block w-[340px] flex-shrink-0",
                children: (0, T.jsx)("div", {
                  className:
                    "sticky top-20 h-[calc(100vh-6.2rem)] max-h-[710px]",
                  children: (0, T.jsx)(ns, {
                    currency: e.currency,
                    bet: e.bet,
                    collection: e.collection,
                    history: e.history,
                    stats: e.stats,
                    onTopUp: Eu,
                    onResetAll: Uu,
                  }),
                }),
              }),
            ],
          }),
        }),
        C &&
          (0, T.jsx)("div", {
            className:
              "fixed inset-0 z-50 lg:hidden flex justify-end bg-black/70 backdrop-blur-sm",
            onClick: () => A(!1),
            children: (0, T.jsxs)("div", {
              className:
                "w-full max-w-sm h-full bg-[#090e1c] p-3 flex flex-col gap-2",
              onClick: (k) => k.stopPropagation(),
              children: [
                (0, T.jsxs)("div", {
                  className: "flex items-center justify-between px-1",
                  children: [
                    (0, T.jsx)("span", {
                      className: "font-display font-bold text-sm text-white",
                      children: "Premios e Historial",
                    }),
                    (0, T.jsx)("button", {
                      type: "button",
                      onClick: () => A(!1),
                      "aria-label": "Cerrar panel",
                      className:
                        "w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300",
                      children: (0, T.jsx)(El, { className: "w-4 h-4" }),
                    }),
                  ],
                }),
                (0, T.jsx)("div", {
                  className: "flex-1 min-h-0",
                  children: (0, T.jsx)(ns, {
                    currency: e.currency,
                    bet: e.bet,
                    collection: e.collection,
                    history: e.history,
                    stats: e.stats,
                    onTopUp: Eu,
                    onResetAll: Uu,
                  }),
                }),
              ],
            }),
          }),
        (0, T.jsx)(rL, { open: n, onClose: () => h(!1), currency: e.currency }),
      ],
    });
  }

var CREDIT_BET_OPTIONS = [50, 100, 200, 500, 1000];
function betOptionsFor(currency) {
  return currency === "oro" ? os : CREDIT_BET_OPTIONS;
}
function normalizeBet(state) {
  const options = betOptionsFor(state.currency);
  return options.includes(state.bet) ? state : { ...state, bet: options[1] };
}
function payoutFor(currency, bet, multiplier) {
  const raw = bet * multiplier;
  return currency === "oro" ? Math.round(raw) : Math.floor(raw / 10) * 10;
}
function fmtAmt(currency, value) {
  return currency === "oro" ? sa(value) : formatCreditsLabel(value);
}

function prizeMult(prize, cur) {
  return cur === "creditos" ? prize.creditMultiplier : prize.multiplier;
}
