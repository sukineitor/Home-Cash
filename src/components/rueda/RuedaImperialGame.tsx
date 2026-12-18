// @ts-nocheck
// Rueda Imperial: diseño de referencia integrado en Home Cash.
// La rueda y sus animaciones vienen del diseño; saldos, apuestas y pagos los maneja Home Cash.
import { winRateFor } from '../../utils/odds';
import * as import_react from 'react';
import * as import_jsx_runtime from 'react/jsx-runtime';
import { createLucideIcon } from 'lucide-react';
import { formatCreditsLabel } from '../../utils/storage';

export interface RuedaImperialGameProps {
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

export const RUEDA_CSS = `
@keyframes impactRingExpand {
  0% {
    opacity: .92;
    transform: scale(.55);
  }

  100% {
    opacity: 0;
    transform: scale(1.95);
  }
}

@keyframes resultPopIn {
  0% {
    opacity: 0;
    transform: translateY(8px) scale(.92);
  }

  60% {
    opacity: 1;
    transform: translateY(-2px) scale(1.03);
  }

  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes idleCoinFloat {
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-7px);
  }
}

@keyframes sheenGlide {
  0% {
    transform: translateX(-160%) skewX(-24deg);
  }

  100% {
    transform: translateX(260%) skewX(-24deg);
  }
}

.animate-impact-ring {
  animation: .68s cubic-bezier(.16, 1, .3, 1) forwards impactRingExpand;
}

.animate-result-pop {
  animation: .36s cubic-bezier(.16, 1, .3, 1) forwards resultPopIn;
}

.animate-coin-float {
  animation: 3.6s ease-in-out infinite idleCoinFloat;
}

.animate-sheen-glide {
  animation: 4.8s cubic-bezier(.25, .8, .25, 1) infinite sheenGlide;
}

.ocean-bg-oro {
  background: radial-gradient(68% 50% at 44% 18%, #1492b838 0%, #0000 62%), radial-gradient(54% 44% at 78% 24%, #e0a83824 0%, #0000 58%), radial-gradient(56% 48% at 80% 86%, #0c4a6e33 0%, #0000 62%), linear-gradient(#061321 0%, #050d18 54%, #030811 100%);
}

.ocean-bg-creditos {
  background: radial-gradient(68% 50% at 44% 18%, #3898f03d 0%, #0000 62%), radial-gradient(54% 44% at 78% 24%, #0ea5e929 0%, #0000 58%), radial-gradient(56% 48% at 80% 86%, #1d4ed833 0%, #0000 62%), linear-gradient(#051126 0%, #040b1a 54%, #030712 100%);
}

.ocean-tank-oro {
  box-shadow: 0 28px 72px #000000b8, 0 0 0 1px #e8ba5a52, inset 0 1px #ffeeb83d;
}

.ocean-tank-creditos {
  box-shadow: 0 28px 72px #000000bd, 0 0 0 1px #60aefc5c, inset 0 1px #c4e2ff3d;
}

@keyframes catchBannerIn {
  0% {
    opacity: 0;
    transform: translateY(12px) scale(.95);
  }

  65% {
    opacity: 1;
    transform: translateY(-2px) scale(1.015);
  }

  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.animate-catch-banner {
  animation: .38s cubic-bezier(.16, 1, .3, 1) forwards catchBannerIn;
}

.vault-bg-oro {
  background: radial-gradient(64% 48% at 45% 20%, #eaa82e33 0%, #0000 60%), radial-gradient(52% 46% at 84% 78%, #92400e2b 0%, #0000 60%), linear-gradient(#100c09 0%, #0b0908 56%, #060505 100%);
}

.vault-bg-creditos {
  background: radial-gradient(64% 48% at 45% 20%, #3898f838 0%, #0000 60%), radial-gradient(52% 46% at 84% 78%, #1e40af2e 0%, #0000 60%), linear-gradient(#070e1f 0%, #060a16 56%, #04060d 100%);
}

.vault-chamber-oro {
  background: radial-gradient(78% 54% at 50% 18%, #f5b94224 0%, #0000 68%), radial-gradient(68% 44% at 50% 96%, #b4601424 0%, #0000 72%), linear-gradient(175deg, #18120c 0%, #110d0a 54%, #150f0a 100%);
  box-shadow: 0 28px 74px #000000c7, 0 0 0 1px #e8b65457, inset 0 1px #ffecb238;
}

.vault-chamber-creditos {
  background: radial-gradient(78% 54% at 50% 18%, #60aeff29 0%, #0000 68%), radial-gradient(68% 44% at 50% 96%, #2563eb24 0%, #0000 72%), linear-gradient(175deg, #0d1527 0%, #090f1d 54%, #0c1425 100%);
  box-shadow: 0 28px 74px #000000c7, 0 0 0 1px #60aefc5c, inset 0 1px #c4e2ff38;
}

@keyframes chestShuffleDrop {
  0% {
    opacity: 0;
    transform: translateY(-22px) scale(.86);
  }

  65% {
    opacity: 1;
    transform: translateY(4px) scale(1.04);
  }

  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes chestRumble {
  0%, 100% {
    transform: translate3d(0, 0, 0) rotate(0) scale(1.05);
  }

  15% {
    transform: translate3d(-4px, -2px, 0) rotate(-3.5deg) scale(1.07);
  }

  30% {
    transform: translate3d(4px, 1px, 0) rotate(3.5deg) scale(1.04);
  }

  45% {
    transform: translate3d(-5px, -3px, 0) rotate(-4deg) scale(1.09);
  }

  60% {
    transform: translate3d(5px, 1px, 0) rotate(4deg) scale(1.05);
  }

  75% {
    transform: translate3d(-3px, -4px, 0) rotate(-2.5deg) scale(1.11);
  }

  90% {
    transform: translate3d(3px, -2px, 0) rotate(2.5deg) scale(1.08);
  }
}

@keyframes chestTreasureRise {
  0% {
    opacity: 0;
    transform: translateY(16px) scale(.6);
  }

  60% {
    opacity: 1;
    transform: translateY(-5px) scale(1.08);
  }

  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes chestRaysSpin {
  0% {
    transform: rotate(0);
  }

  100% {
    transform: rotate(360deg);
  }
}

@keyframes dustPuffRise {
  0% {
    opacity: .78;
    transform: translateY(8px) scale(.72);
  }

  100% {
    opacity: 0;
    transform: translateY(-22px) scale(1.38);
  }
}

.animate-chest-drop {
  animation: .42s cubic-bezier(.16, 1, .3, 1) both chestShuffleDrop;
}

.animate-chest-rumble {
  animation: .38s ease-in-out infinite chestRumble;
}

.animate-treasure-rise {
  animation: .46s cubic-bezier(.16, 1, .3, 1) forwards chestTreasureRise;
}

.animate-chest-rays {
  animation: 14s linear infinite chestRaysSpin;
}

.animate-dust-puff {
  animation: .95s ease-out forwards dustPuffRise;
}

.imperial-bg-oro {
  background: radial-gradient(68% 50% at 44% 18%, #eaae3436 0%, #0000 62%), radial-gradient(52% 44% at 86% 80%, #10805c24 0%, #0000 60%), radial-gradient(46% 42% at 14% 78%, #be185d1f 0%, #0000 60%), linear-gradient(#0b0d17 0%, #070912 56%, #04050a 100%);
}

.imperial-bg-creditos {
  background: radial-gradient(68% 50% at 44% 18%, #3898f83b 0%, #0000 62%), radial-gradient(52% 44% at 86% 80%, #1e40af2e 0%, #0000 60%), radial-gradient(46% 42% at 14% 78%, #0ea5e921 0%, #0000 60%), linear-gradient(#070d1d 0%, #050916 56%, #03060e 100%);
}

.imperial-stage-oro {
  background: radial-gradient(74% 60% at 50% 42%, #f5be4821 0%, #0000 68%), radial-gradient(64% 40% at 50% 100%, #b478201f 0%, #0000 72%), linear-gradient(175deg, #13131d 0%, #0b0c14 54%, #100e12 100%);
  box-shadow: 0 30px 78px #000c, 0 0 0 1px #eabc5a57, inset 0 1px #fff0bc38;
}

.imperial-stage-creditos {
  background: radial-gradient(74% 60% at 50% 42%, #60aeff26 0%, #0000 68%), radial-gradient(64% 40% at 50% 100%, #2563eb21 0%, #0000 72%), linear-gradient(175deg, #0d1527 0%, #080d1a 54%, #0b1222 100%);
  box-shadow: 0 30px 78px #000c, 0 0 0 1px #60aefc5c, inset 0 1px #c4e2ff38;
}

@keyframes imperialWinPulse {
  0%, 100% {
    opacity: .72;
    transform: scale(.98);
  }

  50% {
    opacity: 1;
    transform: scale(1.04);
  }
}

.animate-imperial-win {
  animation: 1.6s ease-in-out infinite imperialWinPulse;
}

@media (prefers-reduced-motion: reduce) {
  .animate-impact-ring, .animate-result-pop, .animate-coin-float, .animate-sheen-glide, .animate-catch-banner, .animate-chest-drop, .animate-chest-rumble, .animate-treasure-rise, .animate-chest-rays, .animate-dust-puff, .animate-imperial-win {
    animation: none !important;
  }
}

`;

var Award = createLucideIcon("award", [["path", {
	d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
	key: "1yiouv"
}], ["circle", {
	cx: "12",
	cy: "8",
	r: "6",
	key: "1vp47v"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var CircleQuestionMark = createLucideIcon("circle-question-mark", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",
		key: "1u773s"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var History = createLucideIcon("history", [
	["path", {
		d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
		key: "1357e3"
	}],
	["path", {
		d: "M3 3v5h5",
		key: "1xhq8a"
	}],
	["path", {
		d: "M12 7v5l4 2",
		key: "1fdv2h"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Play = createLucideIcon("play", [["path", {
	d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",
	key: "10ikf1"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Repeat = createLucideIcon("repeat", [
	["path", {
		d: "m17 2 4 4-4 4",
		key: "nntrym"
	}],
	["path", {
		d: "M3 11v-1a4 4 0 0 1 4-4h14",
		key: "84bu3i"
	}],
	["path", {
		d: "m7 22-4-4 4-4",
		key: "1wqhfi"
	}],
	["path", {
		d: "M21 13v1a4 4 0 0 1-4 4H3",
		key: "1rx37r"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var RotateCcw = createLucideIcon("rotate-ccw", [["path", {
	d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
	key: "1357e3"
}], ["path", {
	d: "M3 3v5h5",
	key: "1xhq8a"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Sparkles = createLucideIcon("sparkles", [
	["path", {
		d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
		key: "1s2grr"
	}],
	["path", {
		d: "M20 2v4",
		key: "1rf3ol"
	}],
	["path", {
		d: "M22 4h-4",
		key: "gwowj6"
	}],
	["circle", {
		cx: "4",
		cy: "20",
		r: "2",
		key: "6kqj1y"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Square = createLucideIcon("square", [["rect", {
	width: "18",
	height: "18",
	x: "3",
	y: "3",
	rx: "2",
	key: "afitv7"
}]]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var Volume2 = createLucideIcon("volume-2", [
	["path", {
		d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
		key: "uqj9uw"
	}],
	["path", {
		d: "M16 9a5 5 0 0 1 0 6",
		key: "1q6k2b"
	}],
	["path", {
		d: "M19.364 18.364a9 9 0 0 0 0-12.728",
		key: "ijwkga"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var VolumeX = createLucideIcon("volume-x", [
	["path", {
		d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
		key: "uqj9uw"
	}],
	["line", {
		x1: "22",
		x2: "16",
		y1: "9",
		y2: "15",
		key: "1ewh16"
	}],
	["line", {
		x1: "16",
		x2: "22",
		y1: "9",
		y2: "15",
		key: "5ykzw1"
	}]
]);
/**
* @license lucide-react v0.546.0 - ISC
*
* This source code is licensed under the ISC license.
* See the LICENSE file in the root directory of this source tree.
*/
var X = createLucideIcon("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]);
// src/utils/wheelEngine.ts
var WHEEL_STORAGE_KEY = "rueda_imperial_lujo_v1";
var BET_OPTIONS = [
	10,
	25,
	50,
	100
];
// Créditos se guardan en unidades: 10 unidades = 1 Cr. La apuesta debe ser múltiplo de 10.
var CREDIT_BET_OPTIONS = [
	50,
	100,
	200,
	500,
	1000
];
function betOptionsFor(currency) {
	return currency === "oro" ? BET_OPTIONS : CREDIT_BET_OPTIONS;
}
function normalizeBet(state) {
	const options = betOptionsFor(state.currency);
	return options.includes(state.bet) ? state : { ...state, bet: options[1] };
}
function formatBet(currency, amount) {
	return currency === "oro" ? formatAmount(amount) : formatCreditsLabel(amount);
}
function payoutFor(currency, bet, multiplier) {
	const raw = bet * multiplier;
	// Oro paga unidades enteras. Créditos paga Cr enteros (10 unidades), redondeando a favor de la casa.
	return currency === "oro" ? Math.round(raw) : Math.floor(raw / 10) * 10;
}
var AUTO_COUNTS = [
	10,
	20,
	30
];
var SPEED_OPTIONS = [
	1,
	1.5,
	2
];
var DEFAULT_WHEEL_BALANCES = {
	oro: 4855,
	creditos: 2500
};
var WHEEL_SECTORS = [
	{
		id: "esmeralda",
		name: "Esmeralda",
		shortName: "2×",
		multiplier: 2,
		slots: 7,
		colorPrimary: "#059669",
		colorLight: "#34d399",
		colorDark: "#064e3b",
		glowHex: "#10b981",
		textClass: "text-emerald-300",
		ringClass: "border-emerald-400/65 shadow-[0_0_24px_rgba(16,185,129,0.28)]",
		badgeBgClass: "bg-emerald-500 text-slate-950",
		description: "Mayor frecuencia en la rueda con 7 de 16 casillas."
	},
	{
		id: "zafiro",
		name: "Zafiro",
		shortName: "3×",
		multiplier: 3,
		slots: 5,
		colorPrimary: "#2563eb",
		colorLight: "#60a5fa",
		colorDark: "#1e3a8a",
		glowHex: "#3b82f6",
		textClass: "text-sky-300",
		ringClass: "border-sky-400/65 shadow-[0_0_24px_rgba(56,189,248,0.28)]",
		badgeBgClass: "bg-sky-400 text-slate-950",
		description: "Equilibrio clásico entre riesgo y pago triple."
	},
	{
		id: "rubi",
		name: "Rubí",
		shortName: "5×",
		multiplier: 5,
		slots: 3,
		colorPrimary: "#e11d48",
		colorLight: "#fb7185",
		colorDark: "#881337",
		glowHex: "#f43f5e",
		textClass: "text-rose-300",
		ringClass: "border-rose-400/65 shadow-[0_0_24px_rgba(244,63,94,0.3)]",
		badgeBgClass: "bg-rose-500 text-white",
		description: "Premio alto en 3 casillas carmesí de la rueda."
	},
	{
		id: "corona",
		name: "Corona Oro",
		shortName: "12×",
		multiplier: 12,
		slots: 1,
		colorPrimary: "#d97706",
		colorLight: "#fef08a",
		colorDark: "#78350f",
		glowHex: "#fbbf24",
		textClass: "text-amber-300",
		ringClass: "border-amber-300/75 shadow-[0_0_28px_rgba(245,158,11,0.38)]",
		badgeBgClass: "bg-amber-300 text-slate-950",
		description: "La única casilla imperial dorada con pago máximo de 12×."
	}
];
var SECTOR_MAP = WHEEL_SECTORS.reduce((acc, item) => {
	acc[item.id] = item;
	return acc;
}, {});
var WHEEL_WEDGES = [
	"corona",
	"esmeralda",
	"zafiro",
	"esmeralda",
	"rubi",
	"zafiro",
	"esmeralda",
	"zafiro",
	"esmeralda",
	"rubi",
	"esmeralda",
	"zafiro",
	"esmeralda",
	"rubi",
	"zafiro",
	"esmeralda"
].map((sectorId, index) => ({
	index,
	sectorId,
	multiplier: SECTOR_MAP[sectorId].multiplier
}));
var DEFAULT_WHEEL_STATS = {
	totalSpins: 0,
	totalWins: 0,
	biggestMultiplier: 0,
	biggestPayout: 0,
	currentStreak: 0,
	bestStreak: 0,
	totalWagered: 0,
	totalWon: 0,
	sectorHits: {
		esmeralda: 0,
		zafiro: 0,
		rubi: 0,
		corona: 0
	}
};
var DEFAULT_WHEEL_STATE = {
	balances: { ...DEFAULT_WHEEL_BALANCES },
	currency: "oro",
	selectedSector: "esmeralda",
	bet: 25,
	speed: 1,
	soundEnabled: true,
	recentSectors: [],
	history: [],
	stats: { ...DEFAULT_WHEEL_STATS }
};
/**
* Uniformly selects one of the 16 wheel wedges (exact physical 1/16 per wedge)
* using Web Crypto RNG.
*/
function rollWheelWedgeIndex(pickedSector, betKind) {
	// Primero se decide si gana el giro (según la moneda); luego se elige una casilla de ese resultado.
	const wantWin = Math.random() < (betKind === "cash" ? CREDIT_SECTOR_WIN[pickedSector] : winRateFor(betKind));
	const options = WHEEL_WEDGES.map((_, i) => i).filter((i) => (WHEEL_WEDGES[i].sectorId === pickedSector) === wantWin);
	return options[Math.floor(Math.random() * options.length)];
}
function createWheelSpinRecord(params) {
	const wedge = WHEEL_WEDGES[params.landedIndex];
	const won = wedge.sectorId === params.pickedSector;
	const payout = won ? payoutFor(params.currency, params.bet, sectorPay(params.currency, wedge.multiplier)) : 0;
	return {
		id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
		timestamp: Date.now(),
		currency: params.currency,
		bet: params.bet,
		pickedSector: params.pickedSector,
		landedSector: wedge.sectorId,
		landedIndex: params.landedIndex,
		won,
		multiplier: sectorPay(params.currency, wedge.multiplier),
		payout
	};
}
function loadPersistedWheelState() {
	if (typeof window === "undefined") return DEFAULT_WHEEL_STATE;
	try {
		const raw = window.localStorage.getItem(WHEEL_STORAGE_KEY);
		if (!raw) return DEFAULT_WHEEL_STATE;
		const parsed = JSON.parse(raw);
		const oro = typeof parsed.balances?.oro === "number" && Number.isFinite(parsed.balances.oro) ? Math.max(0, Math.floor(parsed.balances.oro)) : DEFAULT_WHEEL_BALANCES.oro;
		const creditos = typeof parsed.balances?.creditos === "number" && Number.isFinite(parsed.balances.creditos) ? Math.max(0, Math.floor(parsed.balances.creditos)) : DEFAULT_WHEEL_BALANCES.creditos;
		const currency = parsed.currency === "creditos" ? "creditos" : "oro";
		const selectedSector = [
			"esmeralda",
			"zafiro",
			"rubi",
			"corona"
		].includes(parsed.selectedSector) ? parsed.selectedSector : "esmeralda";
		const speed = parsed.speed === 1.5 || parsed.speed === 2 ? parsed.speed : 1;
		const bet = typeof parsed.bet === "number" && BET_OPTIONS.includes(parsed.bet) ? parsed.bet : 25;
		return {
			balances: {
				oro,
				creditos
			},
			currency,
			selectedSector,
			bet,
			speed,
			soundEnabled: parsed.soundEnabled !== false,
			recentSectors: Array.isArray(parsed.recentSectors) ? parsed.recentSectors.slice(0, 12) : [],
			history: Array.isArray(parsed.history) ? parsed.history.slice(0, 40) : [],
			stats: {
				...DEFAULT_WHEEL_STATS,
				...parsed.stats ?? {},
				sectorHits: {
					...DEFAULT_WHEEL_STATS.sectorHits,
					...parsed.stats?.sectorHits ?? {}
				}
			}
		};
	} catch {
		return DEFAULT_WHEEL_STATE;
	}
}
function savePersistedWheelState(state) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(WHEEL_STORAGE_KEY, JSON.stringify(state));
	} catch {}
}
function formatAmount(val) {
	return Math.floor(val).toLocaleString("es-ES");
}
// src/utils/wheelSound.ts
/**
* Web Audio API mechanical wheel sound synthesizer for Rueda Imperial:
* tactile sector selection clicks, wheel launch whoosh, authentic wooden/brass
* peg-clacker ticks synchronized to angular velocity, imperial victory brass/chime
* fanfares (scaled from 2x up to 12x Corona Oro!), and soft miss settle tone.
*/
var WheelSoundEngine = class {
	constructor() {
		this.ctx = null;
		this.enabled = true;
	}
	setEnabled(enabled) {
		this.enabled = enabled;
	}
	getContext() {
		if (!this.enabled || typeof window === "undefined") return null;
		if (!this.ctx) {
			const AudioCtx = window.AudioContext || window.webkitAudioContext;
			if (!AudioCtx) return null;
			this.ctx = new AudioCtx();
		}
		if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
		return this.ctx;
	}
	playSelect(pitch = 580) {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "triangle";
		osc.frequency.setValueAtTime(pitch, now);
		osc.frequency.exponentialRampToValueAtTime(pitch * 1.24, now + .045);
		gain.gain.setValueAtTime(.05, now);
		gain.gain.exponentialRampToValueAtTime(.001, now + .06);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start(now);
		osc.stop(now + .065);
	}
	/** Heavy imperial flywheel launch impulse */
	playSpinLaunch() {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(160, now);
		osc.frequency.exponentialRampToValueAtTime(340, now + .16);
		gain.gain.setValueAtTime(.075, now);
		gain.gain.exponentialRampToValueAtTime(.001, now + .22);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start(now);
		osc.stop(now + .24);
	}
	/**
	* Authentic mechanical peg-clacker click fired every time a brass peg passes
	* the top pointer. Velocity (0..1) gently modulates pitch & crispness.
	*/
	playPegTick(velocityNorm = .5) {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		const v = Math.max(0, Math.min(1, velocityNorm));
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "triangle";
		osc.frequency.setValueAtTime(920 + v * 580, now);
		osc.frequency.exponentialRampToValueAtTime(280 + v * 120, now + .022);
		gain.gain.setValueAtTime(.036 + v * .022, now);
		gain.gain.exponentialRampToValueAtTime(.001, now + .028);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start(now);
		osc.stop(now + .03);
	}
	/** Celebratory imperial fanfare scaled by landed winning sector */
	playWinFanfare(sector) {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		const notes = {
			esmeralda: [
				523.25,
				659.25,
				783.99,
				1046.5
			],
			zafiro: [
				587.33,
				739.99,
				880,
				1174.66
			],
			rubi: [
				523.25,
				659.25,
				783.99,
				1046.5,
				1318.51
			],
			corona: [
				523.25,
				659.25,
				783.99,
				1046.5,
				1318.51,
				1567.98,
				2093
			]
		}[sector];
		notes.forEach((freq, idx) => {
			const t = now + idx * .056;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = sector === "corona" || idx >= notes.length - 2 ? "triangle" : "sine";
			osc.frequency.setValueAtTime(freq, t);
			gain.gain.setValueAtTime(.001, t);
			gain.gain.linearRampToValueAtTime(.095, t + .012);
			gain.gain.exponentialRampToValueAtTime(.001, t + .48);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(t);
			osc.stop(t + .5);
		});
		if (sector === "rubi" || sector === "corona") {
			const count = sector === "corona" ? 6 : 3;
			for (let i = 0; i < count; i++) {
				const t = now + .08 + i * .07;
				const osc = ctx.createOscillator();
				const gain = ctx.createGain();
				osc.type = "sine";
				osc.frequency.setValueAtTime(2200 + i * 280, t);
				gain.gain.setValueAtTime(.032, t);
				gain.gain.exponentialRampToValueAtTime(.001, t + .16);
				osc.connect(gain);
				gain.connect(ctx.destination);
				osc.start(t);
				osc.stop(t + .18);
			}
		}
	}
	/** Gentle low wood/velvet settle when landing on a non-selected sector */
	playMissSettle() {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(230, now);
		osc.frequency.exponentialRampToValueAtTime(128, now + .2);
		gain.gain.setValueAtTime(.06, now);
		gain.gain.exponentialRampToValueAtTime(.001, now + .22);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start(now);
		osc.stop(now + .24);
	}
};
var wheelSound = new WheelSoundEngine();
// node_modules/react/cjs/react-jsx-runtime.production.js
/**
* @license React
* react-jsx-runtime.production.js
*
* Copyright (c) Meta Platforms, Inc. and affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*/
var CoinCurrencyIcon = ({ currency, size = 20, className = "" }) => {
	const uid = import_react.useId().replace(/:/g, "");
	if (currency === "oro") return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		width: size,
		height: size,
		viewBox: "0 0 32 32",
		fill: "none",
		className: `shrink-0 ${className}`,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("radialGradient", {
				id: `oroRim-${uid}`,
				cx: "32%",
				cy: "24%",
				r: "76%",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#fff9d6"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "42%",
						stopColor: "#f5c342"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "82%",
						stopColor: "#b87314"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#6f3f06"
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("radialGradient", {
				id: `oroCore-${uid}`,
				cx: "38%",
				cy: "30%",
				r: "72%",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
					offset: "0%",
					stopColor: "#35260e"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
					offset: "100%",
					stopColor: "#140e06"
				})]
			})] }),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "16",
				cy: "16",
				r: "14.5",
				fill: `url(#oroRim-${uid})`
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "16",
				cy: "16",
				r: "11.2",
				fill: `url(#oroCore-${uid})`,
				stroke: "#ffe58c",
				strokeOpacity: "0.85",
				strokeWidth: "1"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M11 19.6L10.3 13.1L13.6 15.2L16 11.4L18.4 15.2L21.7 13.1L21 19.6H11Z",
				fill: "#fde073",
				stroke: "#fff7cf",
				strokeWidth: "0.6",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "11.2",
				y: "20.5",
				width: "9.6",
				height: "1.7",
				rx: "0.85",
				fill: "#f5c342"
			})
		]
	});
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		width: size,
		height: size,
		viewBox: "0 0 32 32",
		fill: "none",
		className: `shrink-0 ${className}`,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
				id: `credTop-${uid}`,
				x1: "0%",
				y1: "0%",
				x2: "100%",
				y2: "100%",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#f0f9ff"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "48%",
						stopColor: "#60a5fa"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#1d4ed8"
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
				id: `credBody-${uid}`,
				x1: "15%",
				y1: "0%",
				x2: "85%",
				y2: "100%",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#7dd3fc"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "50%",
						stopColor: "#2563eb"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#1e3a8a"
					})
				]
			})] }),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "16,2.5 29.5,14 16,29.5 2.5,14",
				fill: `url(#credBody-${uid})`,
				stroke: "#bae6fd",
				strokeWidth: "1",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "16,2.5 23,14 16,29.5 9,14",
				fill: `url(#credTop-${uid})`,
				opacity: "0.92"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "16,2.5 29.5,14 23,14",
				fill: "#e0f2fe",
				opacity: "0.68"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "16,2.5 2.5,14 9,14",
				fill: "#93c5fd",
				opacity: "0.54"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M9 14H23",
				stroke: "#e0f2fe",
				strokeOpacity: "0.85",
				strokeWidth: "0.9"
			})
		]
	});
};
// src/components/WheelArtwork.tsx
/**
* Faceted high-craft SVG jewel & imperial crown icons for the 4 Rueda Imperial sectors.
* Uses unique per-instance IDs via useId() to avoid gradient ID collisions.
*/
var SectorGemIcon = ({ sector, className = "w-8 h-8" }) => {
	const uid = import_react.useId().replace(/:/g, "");
	switch (sector) {
		case "esmeralda": return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			viewBox: "0 0 44 44",
			className,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `em-outer-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#6ee7b7"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "50%",
							stopColor: "#10b981"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#065f46"
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `em-inner-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "0%",
					y2: "100%",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#a7f3d0"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#047857"
					})]
				})] }),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "14,5 30,5 38,13 38,31 30,39 14,39 6,31 6,13",
					fill: `url(#em-outer-${uid})`,
					stroke: "#a7f3d0",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "16.5,11 27.5,11 32,15.5 32,28.5 27.5,33 16.5,33 12,28.5 12,15.5",
					fill: `url(#em-inner-${uid})`,
					stroke: "#d1fae5",
					strokeWidth: "1",
					opacity: "0.92"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M14 5 L16.5 11 M30 5 L27.5 11 M38 13 L32 15.5 M38 31 L32 28.5 M30 39 L27.5 33 M14 39 L16.5 33 M6 31 L12 28.5 M6 13 L12 15.5",
					stroke: "#ecfdf5",
					strokeWidth: "0.9",
					opacity: "0.65"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "16.5,11 27.5,11 23,20 12,15.5",
					fill: "#ffffff",
					opacity: "0.34"
				})
			]
		});
		case "zafiro": return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			viewBox: "0 0 44 44",
			className,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `sa-outer-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#93c5fd"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "48%",
							stopColor: "#2563eb"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#1e3a8a"
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `sa-core-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#e0f2fe"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "55%",
							stopColor: "#38bdf8"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#1d4ed8"
						})
					]
				})] }),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "22,4 37,16 32,37 12,37 7,16",
					fill: `url(#sa-outer-${uid})`,
					stroke: "#bae6fd",
					strokeWidth: "1.5",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "22,11 30,18 27,31 17,31 14,18",
					fill: `url(#sa-core-${uid})`,
					stroke: "#e0f2fe",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M22 4 L22 11 M37 16 L30 18 M32 37 L27 31 M12 37 L17 31 M7 16 L14 18",
					stroke: "#e0f2fe",
					strokeWidth: "1",
					opacity: "0.7"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "22,11 30,18 22,22 14,18",
					fill: "#ffffff",
					opacity: "0.45"
				})
			]
		});
		case "rubi": return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			viewBox: "0 0 44 44",
			className,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `rb-outer-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#fda4af"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "45%",
							stopColor: "#e11d48"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#881337"
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `rb-top-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "0%",
					y2: "100%",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#ffe4e6"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#f43f5e"
					})]
				})] }),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "12,7 32,7 40,17 22,39 4,17",
					fill: `url(#rb-outer-${uid})`,
					stroke: "#fecdd3",
					strokeWidth: "1.5",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "12,7 32,7 30,17 14,17",
					fill: `url(#rb-top-${uid})`,
					opacity: "0.88"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M4 17 L40 17 M14 17 L22 39 M30 17 L22 39 M12 7 L14 17 M32 7 L30 17",
					stroke: "#ffe4e6",
					strokeWidth: "1",
					opacity: "0.72"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "14,17 22,17 22,39",
					fill: "#ffffff",
					opacity: "0.22"
				})
			]
		});
		default: return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			viewBox: "0 0 44 44",
			className,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("defs", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `cr-gold-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#fef9c3"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "45%",
							stopColor: "#facc15"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#b45309"
						})
					]
				}) }),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "22",
					cy: "22",
					r: "18",
					fill: "#fde047",
					opacity: "0.18"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M7 31 L5 15 L15 22 L22 9 L29 22 L39 15 L37 31 Z",
					fill: `url(#cr-gold-${uid})`,
					stroke: "#fffbeb",
					strokeWidth: "1.5",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "7",
					y: "30",
					width: "30",
					height: "6",
					rx: "2.5",
					fill: "#d97706",
					stroke: "#fef08a",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "22",
					cy: "22",
					r: "3",
					fill: "#e11d48",
					stroke: "#fef08a",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "13.5",
					cy: "25.5",
					r: "2",
					fill: "#38bdf8",
					stroke: "#fef08a",
					strokeWidth: "0.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "30.5",
					cy: "25.5",
					r: "2",
					fill: "#10b981",
					stroke: "#fef08a",
					strokeWidth: "0.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "5",
					cy: "13.5",
					r: "2.2",
					fill: "#fffbeb"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "22",
					cy: "7.5",
					r: "2.8",
					fill: "#fffbeb"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "39",
					cy: "13.5",
					r: "2.2",
					fill: "#fffbeb"
				})
			]
		});
	}
};
/**
* Ornate Imperial Wheel emblem for the app header.
*/
var ImperialWheelBrandIcon = ({ className = "w-9 h-9" }) => {
	const uid = import_react.useId().replace(/:/g, "");
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		viewBox: "0 0 44 44",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("defs", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
				id: `iw-gold-${uid}`,
				x1: "0%",
				y1: "0%",
				x2: "100%",
				y2: "100%",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#fef08a"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "50%",
						stopColor: "#f59e0b"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#92400e"
					})
				]
			}) }),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "22",
				cy: "22",
				r: "20",
				fill: "#11131f",
				stroke: `url(#iw-gold-${uid})`,
				strokeWidth: "2.4"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M22 22 L22 5 A17 17 0 0 1 34 10 Z",
				fill: "#facc15"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M22 22 L34 10 A17 17 0 0 1 39 22 Z",
				fill: "#10b981"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M22 22 L39 22 A17 17 0 0 1 34 34 Z",
				fill: "#2563eb"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M22 22 L34 34 A17 17 0 0 1 22 39 Z",
				fill: "#e11d48"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M22 22 L22 39 A17 17 0 0 1 10 34 Z",
				fill: "#10b981"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M22 22 L10 34 A17 17 0 0 1 5 22 Z",
				fill: "#2563eb"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M22 22 L5 22 A17 17 0 0 1 10 10 Z",
				fill: "#e11d48"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M22 22 L10 10 A17 17 0 0 1 22 5 Z",
				fill: "#10b981"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "22",
				cy: "22",
				r: "6.5",
				fill: `url(#iw-gold-${uid})`,
				stroke: "#fffbeb",
				strokeWidth: "1.2"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "22",
				cy: "22",
				r: "2.5",
				fill: "#1e1b4b"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
				points: "22,9 18,2 26,2",
				fill: "#fef08a",
				stroke: "#78350f",
				strokeWidth: "0.9"
			})
		]
	});
};
// src/components/ImperialWheelCanvas.tsx
var SLICE_COUNT = WHEEL_WEDGES.length;
var SLICE_ANGLE = Math.PI * 2 / SLICE_COUNT;
var TWO_PI = Math.PI * 2;
function getTopWedgeIndex(wheelAngle) {
	const norm = (-wheelAngle % TWO_PI + TWO_PI) % TWO_PI;
	return Math.floor((norm + SLICE_ANGLE / 2) / SLICE_ANGLE) % SLICE_COUNT;
}
/**
* Draws crisp, unmistakable faceted gem & crown emblems directly inside every
* wheel wedge so players immediately recognize Esmeralda, Zafiro, Rubí & Corona Oro.
*/
function drawWedgeGemEmblem(ctx, sectorId, x, y, scale) {
	ctx.save();
	ctx.translate(x, y);
	ctx.scale(scale, scale);
	if (sectorId === "esmeralda") {
		ctx.fillStyle = "#6ee7b7";
		ctx.strokeStyle = "#ecfdf5";
		ctx.lineWidth = 1.4;
		ctx.beginPath();
		ctx.moveTo(-6, -11);
		ctx.lineTo(6, -11);
		ctx.lineTo(11, -6);
		ctx.lineTo(11, 6);
		ctx.lineTo(6, 11);
		ctx.lineTo(-6, 11);
		ctx.lineTo(-11, 6);
		ctx.lineTo(-11, -6);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#059669";
		ctx.beginPath();
		ctx.moveTo(-4, -6.5);
		ctx.lineTo(4, -6.5);
		ctx.lineTo(6.5, -4);
		ctx.lineTo(6.5, 4);
		ctx.lineTo(4, 6.5);
		ctx.lineTo(-4, 6.5);
		ctx.lineTo(-6.5, 4);
		ctx.lineTo(-6.5, -4);
		ctx.closePath();
		ctx.fill();
		ctx.fillStyle = "rgba(255,255,255,0.65)";
		ctx.beginPath();
		ctx.moveTo(-4, -6.5);
		ctx.lineTo(4, -6.5);
		ctx.lineTo(1, -.5);
		ctx.lineTo(-6.5, -4);
		ctx.closePath();
		ctx.fill();
	} else if (sectorId === "zafiro") {
		ctx.fillStyle = "#7dd3fc";
		ctx.strokeStyle = "#f0f9ff";
		ctx.lineWidth = 1.4;
		ctx.beginPath();
		ctx.moveTo(0, -12);
		ctx.lineTo(11, -3);
		ctx.lineTo(7, 11);
		ctx.lineTo(-7, 11);
		ctx.lineTo(-11, -3);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#1d4ed8";
		ctx.beginPath();
		ctx.moveTo(0, -6.5);
		ctx.lineTo(6, -1);
		ctx.lineTo(3.8, 6.5);
		ctx.lineTo(-3.8, 6.5);
		ctx.lineTo(-6, -1);
		ctx.closePath();
		ctx.fill();
		ctx.fillStyle = "rgba(255,255,255,0.72)";
		ctx.beginPath();
		ctx.moveTo(0, -12);
		ctx.lineTo(11, -3);
		ctx.lineTo(0, -1);
		ctx.lineTo(-11, -3);
		ctx.closePath();
		ctx.fill();
	} else if (sectorId === "rubi") {
		ctx.fillStyle = "#fda4af";
		ctx.strokeStyle = "#fff1f2";
		ctx.lineWidth = 1.4;
		ctx.beginPath();
		ctx.moveTo(-7, -10);
		ctx.lineTo(7, -10);
		ctx.lineTo(12, -3);
		ctx.lineTo(0, 12);
		ctx.lineTo(-12, -3);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#be123c";
		ctx.beginPath();
		ctx.moveTo(-12, -3);
		ctx.lineTo(12, -3);
		ctx.lineTo(0, 12);
		ctx.closePath();
		ctx.fill();
		ctx.fillStyle = "rgba(255,255,255,0.68)";
		ctx.beginPath();
		ctx.moveTo(-7, -10);
		ctx.lineTo(7, -10);
		ctx.lineTo(5, -3);
		ctx.lineTo(-5, -3);
		ctx.closePath();
		ctx.fill();
	} else {
		ctx.fillStyle = "#451a03";
		ctx.strokeStyle = "#fffbeb";
		ctx.lineWidth = 1.5;
		ctx.beginPath();
		ctx.moveTo(-11, 7);
		ctx.lineTo(-13, -5);
		ctx.lineTo(-5.5, .5);
		ctx.lineTo(0, -10);
		ctx.lineTo(5.5, .5);
		ctx.lineTo(13, -5);
		ctx.lineTo(11, 7);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#f43f5e";
		ctx.beginPath();
		ctx.arc(0, 1.5, 2.5, 0, TWO_PI);
		ctx.fill();
	}
	ctx.restore();
}
var ImperialWheelCanvas = ({ currency, selectedSector, phase, activeSpin, lastSpin, recentSectors, currentStreak, speed, canSpin, onSpinFinished, onWheelClick }) => {
	const canvasRef = import_react.useRef(null);
	const wrapRef = import_react.useRef(null);
	const speedRef = import_react.useRef(speed);
	const currencyRef = import_react.useRef(currency);
	const selectedSectorRef = import_react.useRef(selectedSector);
	const canSpinRef = import_react.useRef(canSpin);
	const onSpinFinishedRef = import_react.useRef(onSpinFinished);
	import_react.useEffect(() => {
		speedRef.current = speed;
	}, [speed]);
	import_react.useEffect(() => {
		currencyRef.current = currency;
	}, [currency]);
	import_react.useEffect(() => {
		selectedSectorRef.current = selectedSector;
	}, [selectedSector]);
	import_react.useEffect(() => {
		canSpinRef.current = canSpin;
	}, [canSpin]);
	import_react.useEffect(() => {
		onSpinFinishedRef.current = onSpinFinished;
	}, [onSpinFinished]);
	const physRef = import_react.useRef({
		angle: 0,
		spinning: false,
		job: null,
		startTime: 0,
		durationMs: 4400,
		startAngle: 0,
		targetAngle: 0,
		prevPegBucket: 0,
		clackerAngle: 0,
		clackerVel: 0,
		winGlowStart: 0,
		winSectorIndex: null,
		wasWin: false,
		shockwaveStart: 0,
		floatingPayout: null,
		sparks: [],
		resolved: false
	});
	import_react.useEffect(() => {
		if (!activeSpin) return;
		const p = physRef.current;
		const spd = speedRef.current;
		const now = performance.now();
		const jitter = (Math.random() - .5) * SLICE_ANGLE * .44;
		let deltaForward = ((-activeSpin.landedIndex * SLICE_ANGLE + jitter) % TWO_PI + TWO_PI) % TWO_PI - (p.angle % TWO_PI + TWO_PI) % TWO_PI;
		if (deltaForward < 0) deltaForward += TWO_PI;
		const totalDelta = (spd >= 2 ? 5 : spd >= 1.5 ? 6 : 7) * TWO_PI + deltaForward;
		const wonSpin = WHEEL_WEDGES[activeSpin.landedIndex].sectorId === activeSpin.pickedSector;
		const durationMs = Math.round((wonSpin ? 4600 : 2400) / spd);
		p.spinning = true;
		p.job = activeSpin;
		p.startTime = now;
		p.durationMs = durationMs;
		p.startAngle = p.angle;
		p.targetAngle = p.angle + totalDelta;
		p.prevPegBucket = Math.floor((p.angle + SLICE_ANGLE / 2) / SLICE_ANGLE);
		p.winSectorIndex = null;
		p.wasWin = false;
		p.floatingPayout = null;
		p.resolved = false;
		wheelSound.playSpinLaunch();
	}, [activeSpin]);
	import_react.useEffect(() => {
		const canvas = canvasRef.current;
		const wrap = wrapRef.current;
		if (!canvas || !wrap) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		let size = 385;
		let dpr = Math.min(window.devicePixelRatio || 1, 2);
		const resize = () => {
			const rect = wrap.getBoundingClientRect();
			size = Math.max(280, Math.min(430, Math.floor(rect.width)));
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.floor(size * dpr);
			canvas.height = Math.floor(size * dpr);
			canvas.style.width = `${size}px`;
			canvas.style.height = `${size}px`;
		};
		resize();
		const ro = new ResizeObserver(resize);
		ro.observe(wrap);
		let rafId = 0;
		let prevTime = performance.now();
		const spawnSparks = (x, y, color, count, radial = false) => {
			const p = physRef.current;
			for (let i = 0; i < count; i++) {
				const ang = radial ? i / count * TWO_PI + Math.random() * .25 : -Math.PI * .25 + (Math.random() - .5) * 1.4;
				const speedPx = radial ? 90 + Math.random() * 190 : 50 + Math.random() * 115;
				p.sparks.push({
					x,
					y,
					vx: Math.cos(ang) * speedPx * (radial ? 1 : Math.random() > .5 ? 1 : -1),
					vy: Math.sin(ang) * speedPx - (radial ? 15 : 25),
					r: 1.6 + Math.random() * 2.4,
					life: 0,
					maxLife: radial ? .65 + Math.random() * .35 : .35 + Math.random() * .25,
					color
				});
			}
		};
		const render = (now) => {
			const dt = Math.min(.05, (now - prevTime) / 1e3);
			prevTime = now;
			const t = now / 1e3;
			const p = physRef.current;
			const picked = selectedSectorRef.current;
			const pickedCfg = SECTOR_MAP[picked];
			const cx = size / 2;
			const cy = size / 2 + 8;
			const outerR = size * .445;
			const wheelR = outerR * .885;
			const hubR = wheelR * .245;
			let angularVelNorm = 0;
			let spinProgress = 0;
			if (p.spinning && p.job) {
				const elapsed = now - p.startTime;
				spinProgress = Math.min(1, elapsed / p.durationMs);
				let angleNow;
				if (spinProgress < .065) {
					const backP = spinProgress / .065;
					const pull = Math.sin(backP * Math.PI) * .14;
					angleNow = p.startAngle - pull;
					angularVelNorm = .2;
				} else {
					const u = (spinProgress - .065) / .935;
					const eased = 1 - Math.pow(1 - u, 4.35);
					angleNow = p.startAngle + (p.targetAngle - p.startAngle) * eased;
					angularVelNorm = Math.pow(1 - u, 2.2);
				}
				const prevAngle = p.angle;
				p.angle = angleNow;
				const pegBucket = Math.floor((p.angle + SLICE_ANGLE / 2) / SLICE_ANGLE);
				if (pegBucket !== p.prevPegBucket && p.angle > prevAngle) {
					p.prevPegBucket = pegBucket;
					p.clackerAngle = -Math.min(.58, .28 + angularVelNorm * .32);
					p.clackerVel = -2.3;
					wheelSound.playPegTick(angularVelNorm);
					const passingSector = WHEEL_WEDGES[getTopWedgeIndex(p.angle)].sectorId;
					const isMatchPassing = passingSector === p.job.pickedSector;
					if (angularVelNorm > .12 || isMatchPassing) spawnSparks(cx, cy - wheelR - 2, isMatchPassing ? SECTOR_MAP[passingSector].colorLight : "#fef08a", isMatchPassing ? 5 : 3);
				}
				if (spinProgress >= 1) {
					p.angle = p.targetAngle;
					p.spinning = false;
					p.winGlowStart = now;
					p.winSectorIndex = p.job.landedIndex;
					const landedWedge = WHEEL_WEDGES[p.job.landedIndex];
					p.wasWin = landedWedge.sectorId === p.job.pickedSector;
					if (p.wasWin) {
						const winCfg = SECTOR_MAP[landedWedge.sectorId];
						const payout = payoutFor(p.job.currency, p.job.bet, sectorPay(p.job.currency, landedWedge.multiplier));
						p.shockwaveStart = now;
						p.floatingPayout = {
							text: `+${formatBet(p.job.currency, payout)}`,
							subtext: `${winCfg.name.toUpperCase()} ${shortOf(currency, winCfg)}`,
							color: landedWedge.sectorId === "corona" ? "#fef08a" : winCfg.colorLight,
							startTime: now,
							duration: 1850
						};
						spawnSparks(cx, cy, winCfg.colorLight, 26, true);
						spawnSparks(cx, cy - wheelR, "#fef08a", 18, false);
					}
					if (!p.resolved) {
						p.resolved = true;
						onSpinFinishedRef.current(p.job);
					}
				}
			}
			const acc = -195 * p.clackerAngle - 16 * p.clackerVel;
			p.clackerVel += acc * dt;
			p.clackerAngle += p.clackerVel * dt;
			const topWedge = WHEEL_WEDGES[getTopWedgeIndex(p.angle)];
			const topSector = SECTOR_MAP[topWedge.sectorId];
			const topIsPicked = topWedge.sectorId === (p.job?.pickedSector ?? picked);
			ctx.save();
			ctx.scale(dpr, dpr);
			ctx.clearRect(0, 0, size, size);
			const winAge = p.winGlowStart > 0 ? (now - p.winGlowStart) / 1e3 : 99;
			const celebrating = !p.spinning && p.wasWin && winAge < 4.5;
			const backGlow = ctx.createRadialGradient(cx, cy, wheelR * .5, cx, cy, outerR * 1.18);
			const auraHex = p.spinning ? topIsPicked ? topSector.glowHex : "#fbbf24" : celebrating ? topSector.glowHex : pickedCfg.glowHex;
			backGlow.addColorStop(0, `${auraHex}${celebrating ? "62" : p.spinning && topIsPicked ? "48" : "26"}`);
			backGlow.addColorStop(1, "rgba(0,0,0,0)");
			ctx.fillStyle = backGlow;
			ctx.beginPath();
			ctx.arc(cx, cy, outerR * 1.18, 0, TWO_PI);
			ctx.fill();
			if (celebrating) {
				ctx.save();
				ctx.translate(cx, cy);
				ctx.rotate(t * .65);
				const rayAlpha = Math.max(0, .36 * (1 - winAge / 4.8));
				for (let r = 0; r < 14; r++) {
					const a = r / 14 * TWO_PI;
					ctx.fillStyle = `rgba(254, 240, 138, ${rayAlpha})`;
					ctx.beginPath();
					ctx.moveTo(0, 0);
					ctx.arc(0, 0, outerR * 1.15, a, a + .13);
					ctx.closePath();
					ctx.fill();
				}
				ctx.restore();
			}
			ctx.save();
			ctx.shadowColor = "rgba(0,0,0,0.78)";
			ctx.shadowBlur = 26;
			ctx.shadowOffsetY = 8;
			const bezelGrad = ctx.createLinearGradient(cx - outerR, cy - outerR, cx + outerR, cy + outerR);
			bezelGrad.addColorStop(0, "#fef9c3");
			bezelGrad.addColorStop(.26, "#f59e0b");
			bezelGrad.addColorStop(.54, "#92400e");
			bezelGrad.addColorStop(.78, "#fde047");
			bezelGrad.addColorStop(1, "#78350f");
			ctx.fillStyle = bezelGrad;
			ctx.beginPath();
			ctx.arc(cx, cy, outerR, 0, TWO_PI);
			ctx.fill();
			ctx.restore();
			ctx.fillStyle = "#13101c";
			ctx.beginPath();
			ctx.arc(cx, cy, outerR * .96, 0, TWO_PI);
			ctx.fill();
			const bulbCount = 32;
			const bulbRingR = outerR * .922;
			const chasePhase = p.spinning ? t * (10 + angularVelNorm * 19) : celebrating ? t * 15 : t * 2.4;
			for (let b = 0; b < bulbCount; b++) {
				const a = b / bulbCount * TWO_PI - Math.PI / 2;
				const bx = cx + Math.cos(a) * bulbRingR;
				const by = cy + Math.sin(a) * bulbRingR;
				const lit = celebrating ? (b + Math.floor(chasePhase)) % 2 === 0 : p.spinning ? (b + Math.floor(chasePhase)) % 3 === 0 : (b + Math.floor(chasePhase)) % 4 === 0;
				ctx.beginPath();
				ctx.arc(bx, by, lit ? 3.2 : 2.2, 0, TWO_PI);
				if (lit) {
					ctx.fillStyle = celebrating ? "#ffffff" : "#fef08a";
					ctx.shadowColor = celebrating ? topSector.glowHex : "#fbbf24";
					ctx.shadowBlur = 10;
				} else {
					ctx.fillStyle = "rgba(251, 191, 36, 0.24)";
					ctx.shadowBlur = 0;
				}
				ctx.fill();
				ctx.shadowBlur = 0;
			}
			ctx.save();
			ctx.translate(cx, cy);
			ctx.rotate(p.angle);
			const activeTargetSector = p.spinning && p.job ? p.job.pickedSector : picked;
			for (let i = 0; i < SLICE_COUNT; i++) {
				const wedge = WHEEL_WEDGES[i];
				const cfg = SECTOR_MAP[wedge.sectorId];
				const isChosenSector = wedge.sectorId === activeTargetSector;
				const isLanded = !p.spinning && p.winSectorIndex === i;
				const centerA = i * SLICE_ANGLE - Math.PI / 2;
				const startA = centerA - SLICE_ANGLE / 2;
				const endA = centerA + SLICE_ANGLE / 2;
				const grad = ctx.createRadialGradient(0, 0, hubR * .85, 0, 0, wheelR);
				grad.addColorStop(0, cfg.colorDark);
				grad.addColorStop(.54, cfg.colorPrimary);
				grad.addColorStop(1, cfg.colorLight);
				ctx.beginPath();
				ctx.moveTo(0, 0);
				ctx.arc(0, 0, wheelR, startA, endA);
				ctx.closePath();
				ctx.fillStyle = grad;
				ctx.fill();
				if (!isChosenSector && !isLanded) {
					ctx.fillStyle = "rgba(4, 6, 16, 0.26)";
					ctx.fill();
				}
				if (isChosenSector) {
					ctx.save();
					ctx.strokeStyle = wedge.sectorId === "corona" ? "#fffbeb" : "rgba(255, 255, 255, 0.82)";
					ctx.lineWidth = 3.2;
					ctx.beginPath();
					ctx.arc(0, 0, wheelR - 2.5, startA + .02, endA - .02);
					ctx.stroke();
					ctx.restore();
				}
				if (isLanded) {
					const pulse = p.wasWin ? .3 + Math.sin(t * 10) * .18 : .22;
					ctx.fillStyle = `rgba(255, 255, 255, ${pulse})`;
					ctx.fill();
					ctx.strokeStyle = p.wasWin ? "#fef08a" : "#ffffff";
					ctx.lineWidth = 3;
					ctx.stroke();
				} else {
					ctx.strokeStyle = isChosenSector ? "rgba(254, 240, 138, 0.85)" : "rgba(254, 240, 138, 0.34)";
					ctx.lineWidth = isChosenSector ? 1.8 : 1.1;
					ctx.stroke();
				}
				ctx.save();
				ctx.rotate(centerA);
				const gemR = wheelR * .8;
				ctx.save();
				ctx.translate(gemR, 0);
				ctx.rotate(Math.PI / 2);
				const gemScale = wheelR / 168 * (wedge.sectorId === "corona" ? .92 : .82);
				drawWedgeGemEmblem(ctx, wedge.sectorId, 0, 0, gemScale);
				ctx.restore();
				const multR = wheelR * .56;
				ctx.save();
				ctx.translate(multR, 0);
				ctx.rotate(Math.PI / 2);
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.font = `900 ${Math.round(wheelR * .118)}px "Outfit", sans-serif`;
				if (wedge.sectorId === "corona") {
					ctx.fillStyle = "#451a03";
					ctx.fillText(`${sectorPay(currency, 12)}×`, 0, 0);
				} else {
					ctx.fillStyle = "rgba(0,0,0,0.48)";
					ctx.fillText(`${sectorPay(currency, wedge.multiplier)}×`, 0, 1.5);
					ctx.fillStyle = isChosenSector || isLanded ? "#ffffff" : "rgba(255,255,255,0.88)";
					ctx.fillText(`${sectorPay(currency, wedge.multiplier)}×`, 0, 0);
				}
				ctx.restore();
				ctx.restore();
			}
			ctx.strokeStyle = "rgba(0,0,0,0.48)";
			ctx.lineWidth = 6;
			ctx.beginPath();
			ctx.arc(0, 0, hubR + 3, 0, TWO_PI);
			ctx.stroke();
			const pegR = wheelR - 3.5;
			for (let i = 0; i < SLICE_COUNT; i++) {
				const pegA = i * SLICE_ANGLE - Math.PI / 2 - SLICE_ANGLE / 2;
				const px = Math.cos(pegA) * pegR;
				const py = Math.sin(pegA) * pegR;
				ctx.fillStyle = "#78350f";
				ctx.beginPath();
				ctx.arc(px, py, 4.1, 0, TWO_PI);
				ctx.fill();
				const pegGrad = ctx.createRadialGradient(px - 1, py - 1, .5, px, py, 3.6);
				pegGrad.addColorStop(0, "#fffbeb");
				pegGrad.addColorStop(.55, "#fbbf24");
				pegGrad.addColorStop(1, "#92400e");
				ctx.fillStyle = pegGrad;
				ctx.beginPath();
				ctx.arc(px, py, 3.2, 0, TWO_PI);
				ctx.fill();
			}
			ctx.restore();
			if (p.shockwaveStart > 0) {
				const swElapsed = (now - p.shockwaveStart) / 760;
				if (swElapsed < 1) {
					const ease = 1 - Math.pow(1 - swElapsed, 3);
					const ringR = hubR + (outerR * 1.1 - hubR) * ease;
					ctx.save();
					ctx.strokeStyle = topSector.colorLight;
					ctx.globalAlpha = (1 - swElapsed) * .88;
					ctx.lineWidth = 4 * (1 - swElapsed) + 1;
					ctx.beginPath();
					ctx.arc(cx, cy, ringR, 0, TWO_PI);
					ctx.stroke();
					ctx.restore();
				}
			}
			ctx.save();
			ctx.beginPath();
			ctx.arc(cx, cy, wheelR, 0, TWO_PI);
			ctx.clip();
			const glossGrad = ctx.createLinearGradient(cx, cy - wheelR, cx, cy + wheelR * .18);
			glossGrad.addColorStop(0, "rgba(255, 255, 255, 0.14)");
			glossGrad.addColorStop(.5, "rgba(255, 255, 255, 0.025)");
			glossGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
			ctx.fillStyle = glossGrad;
			ctx.beginPath();
			ctx.ellipse(cx, cy - wheelR * .36, wheelR * .9, wheelR * .56, 0, 0, TWO_PI);
			ctx.fill();
			ctx.restore();
			ctx.save();
			ctx.shadowColor = p.spinning && topIsPicked ? topSector.glowHex : "rgba(0,0,0,0.7)";
			ctx.shadowBlur = p.spinning && topIsPicked ? 22 : 16;
			const hubRim = ctx.createRadialGradient(cx - hubR * .3, cy - hubR * .3, 2, cx, cy, hubR);
			hubRim.addColorStop(0, "#fffbeb");
			hubRim.addColorStop(.35, "#facc15");
			hubRim.addColorStop(.75, "#b45309");
			hubRim.addColorStop(1, "#451a03");
			ctx.fillStyle = hubRim;
			ctx.beginPath();
			ctx.arc(cx, cy, hubR, 0, TWO_PI);
			ctx.fill();
			ctx.restore();
			const innerHub = ctx.createRadialGradient(cx - 4, cy - 6, 2, cx, cy, hubR * .8);
			innerHub.addColorStop(0, "#27203a");
			innerHub.addColorStop(1, "#0b0913");
			ctx.fillStyle = innerHub;
			ctx.beginPath();
			ctx.arc(cx, cy, hubR * .78, 0, TWO_PI);
			ctx.fill();
			ctx.strokeStyle = p.spinning ? topSector.colorLight : canSpinRef.current ? "#fde047" : "rgba(254, 240, 138, 0.5)";
			ctx.lineWidth = 1.8;
			ctx.stroke();
			if (p.spinning) drawWedgeGemEmblem(ctx, topWedge.sectorId, cx, cy - 2, hubR / 26);
			else {
				ctx.save();
				ctx.translate(cx, cy - hubR * .18);
				const hScale = hubR / 36;
				ctx.scale(hScale, hScale);
				ctx.fillStyle = "#fde047";
				ctx.strokeStyle = "#92400e";
				ctx.lineWidth = 1.1;
				ctx.beginPath();
				ctx.moveTo(-11, 7);
				ctx.lineTo(-13, -5);
				ctx.lineTo(-5, .5);
				ctx.lineTo(0, -9.5);
				ctx.lineTo(5, .5);
				ctx.lineTo(13, -5);
				ctx.lineTo(11, 7);
				ctx.closePath();
				ctx.fill();
				ctx.stroke();
				ctx.restore();
				ctx.textAlign = "center";
				ctx.textBaseline = "middle";
				ctx.font = `800 ${Math.round(hubR * .27)}px "Outfit", sans-serif`;
				ctx.fillStyle = "#fef08a";
				ctx.fillText("GIRAR", cx, cy + hubR * .34);
			}
			const pivotY = cy - outerR - 1;
			ctx.save();
			ctx.translate(cx, pivotY);
			ctx.rotate(p.clackerAngle);
			ctx.shadowColor = p.spinning && topIsPicked ? topSector.glowHex : "rgba(0,0,0,0.7)";
			ctx.shadowBlur = p.spinning && topIsPicked ? 16 : 9;
			const ptrGrad = ctx.createLinearGradient(-13, 0, 13, 34);
			ptrGrad.addColorStop(0, "#fffbeb");
			ptrGrad.addColorStop(.42, "#facc15");
			ptrGrad.addColorStop(1, "#b45309");
			ctx.fillStyle = ptrGrad;
			ctx.strokeStyle = "#78350f";
			ctx.lineWidth = 1.6;
			ctx.beginPath();
			ctx.moveTo(0, 34);
			ctx.lineTo(-13, 5);
			ctx.quadraticCurveTo(0, -6, 13, 5);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = topSector.colorLight;
			ctx.strokeStyle = "#fffbeb";
			ctx.lineWidth = 1.3;
			ctx.beginPath();
			ctx.arc(0, 7, 4.6, 0, TWO_PI);
			ctx.fill();
			ctx.stroke();
			ctx.restore();
			for (let i = p.sparks.length - 1; i >= 0; i--) {
				const sp = p.sparks[i];
				sp.life += dt;
				if (sp.life >= sp.maxLife) {
					p.sparks.splice(i, 1);
					continue;
				}
				sp.vy += 260 * dt;
				sp.x += sp.vx * dt;
				sp.y += sp.vy * dt;
				ctx.globalAlpha = 1 - sp.life / sp.maxLife;
				ctx.fillStyle = sp.color;
				ctx.beginPath();
				ctx.arc(sp.x, sp.y, sp.r, 0, TWO_PI);
				ctx.fill();
				ctx.globalAlpha = 1;
			}
			if (p.floatingPayout) {
				const fp = p.floatingPayout;
				const age = now - fp.startTime;
				if (age >= fp.duration) p.floatingPayout = null;
				else {
					const prog = age / fp.duration;
					const riseY = cy - 18 - prog * 54;
					const scalePop = prog < .14 ? .65 + prog / .14 * .45 : 1.06;
					const alpha = prog > .72 ? Math.max(0, 1 - (prog - .72) / .28) : 1;
					ctx.save();
					ctx.globalAlpha = alpha;
					ctx.translate(cx, riseY);
					ctx.scale(scalePop, scalePop);
					ctx.textAlign = "center";
					ctx.textBaseline = "middle";
					ctx.font = "900 34px \"Outfit\", sans-serif";
					ctx.lineWidth = 6;
					ctx.strokeStyle = "rgba(5, 7, 16, 0.9)";
					ctx.strokeText(fp.text, 0, 0);
					ctx.fillStyle = fp.color;
					ctx.fillText(fp.text, 0, 0);
					ctx.font = "800 13px \"Outfit\", sans-serif";
					ctx.lineWidth = 4;
					ctx.strokeText(fp.subtext, 0, 24);
					ctx.fillStyle = "#ffffff";
					ctx.fillText(fp.subtext, 0, 24);
					ctx.restore();
				}
			}
			ctx.restore();
			rafId = window.requestAnimationFrame(render);
		};
		rafId = window.requestAnimationFrame(render);
		return () => {
			window.cancelAnimationFrame(rafId);
			ro.disconnect();
		};
	}, []);
	const isOro = currency === "oro";
	const pickedCfg = SECTOR_MAP[selectedSector];
	const landedCfg = lastSpin ? SECTOR_MAP[lastSpin.landedSector] : null;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `relative rounded-[26px] p-4 sm:p-5 flex flex-col items-center justify-between gap-2.5 select-none ${isOro ? "imperial-stage-oro" : "imperial-stage-creditos"}`,
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "w-full flex flex-wrap items-center justify-between gap-2 text-xs",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(SectorGemIcon, {
							sector: selectedSector,
							className: "w-5 h-5 shrink-0"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-slate-300",
							children: [
								"Tu sector:",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsxs("strong", {
									className: pickedCfg.textClass,
									children: [
										pickedCfg.name,
										" ",
										shortOf(currency, pickedCfg)
									]
								})
							]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: "text-slate-500 hidden sm:inline",
							children: "·"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "text-slate-400 font-mono tabular-nums hidden sm:inline",
							children: [pickedCfg.slots, "/16 iluminadas"]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex items-center gap-2 font-mono tabular-nums",
					children: currentStreak >= 2 ? /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "font-bold text-amber-300",
						children: ["Racha ×", currentStreak]
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-slate-400",
						children: `16 sectores · hasta ${currency === "creditos" ? 4 : 12}×`
					})
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				ref: wrapRef,
				onClick: () => {
					if (canSpin) onWheelClick();
				},
				role: "button",
				tabIndex: 0,
				onKeyDown: (e) => {
					if ((e.key === "Enter" || e.key === " ") && canSpin) {
						e.preventDefault();
						onWheelClick();
					}
				},
				"aria-label": "Rueda Imperial — pulsa para girar",
				className: `relative w-full max-w-[405px] flex items-center justify-center ${canSpin ? "cursor-pointer" : "cursor-default"}`,
				children: /* @__PURE__ */ import_jsx_runtime.jsx("canvas", {
					ref: canvasRef,
					className: "block"
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "w-full min-h-[60px] flex items-center justify-center",
				children: phase === "RESULT" && lastSpin && landedCfg ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: `animate-catch-banner w-full max-w-[460px] rounded-2xl px-4 py-2.5 backdrop-blur-md border flex items-center justify-between gap-3 ${lastSpin.won ? lastSpin.landedSector === "corona" ? "bg-amber-950/60 border-amber-300/75 shadow-[0_10px_36px_rgba(245,158,11,0.4)]" : "bg-emerald-950/45 border-emerald-400/55 shadow-[0_10px_28px_rgba(16,185,129,0.26)]" : "bg-black/60 border-white/12"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "shrink-0 w-10 h-10 rounded-xl bg-white/[0.07] border border-white/10 flex items-center justify-center",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(SectorGemIcon, {
								sector: lastSpin.landedSector,
								className: "w-8 h-8"
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "font-display font-bold text-sm sm:text-base text-white truncate",
								children: lastSpin.won ? lastSpin.landedSector === "corona" ? `¡CORONA IMPERIAL ${shortOf(currency, landedCfg)}!` : `¡Acertaste ${landedCfg.name} ${shortOf(currency, landedCfg)}!` : `Salió ${landedCfg.name} ${shortOf(currency, landedCfg)}`
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-xs text-slate-300 flex items-center gap-1.5",
								children: lastSpin.won ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: landedCfg.textClass,
									children: "Coincidió con tu gema elegida"
								}) : /* @__PURE__ */ import_jsx_runtime.jsxs(import_jsx_runtime.Fragment, { children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Elegiste:" }),
									/* @__PURE__ */ import_jsx_runtime.jsx(SectorGemIcon, {
										sector: lastSpin.pickedSector,
										className: "w-3.5 h-3.5 inline"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: SECTOR_MAP[lastSpin.pickedSector].textClass,
										children: SECTOR_MAP[lastSpin.pickedSector].name
									})
								] })
							})]
						})]
					}), lastSpin.won ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "shrink-0 text-right",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-end gap-1.5 font-mono tabular-nums font-bold text-base sm:text-lg text-emerald-300",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["+", formatBet(lastSpin.currency, lastSpin.payout)] }), lastSpin.currency === "oro" && /* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
								currency: lastSpin.currency,
								size: 16
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-[10px] text-slate-400",
							children: lastSpin.currency === "oro" ? "Oro" : "Créditos"
						})]
					}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "shrink-0 text-right font-mono tabular-nums text-xs font-semibold text-rose-300/90",
						children: ["−", formatBet(lastSpin.currency, lastSpin.bet)]
					})]
				}, lastSpin.id) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "text-xs sm:text-sm text-slate-300/90 text-center",
					children: phase === "SPINNING" ? `Buscando ${pickedCfg.name} (${shortOf(currency, pickedCfg)}) en la rueda…` : `Las ${pickedCfg.slots} casillas de ${pickedCfg.name} brillan en la rueda · pulsa GIRAR`
				})
			}),
			recentSectors.length > 0 && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "w-full pt-2 border-t border-white/[0.06] flex items-center justify-center gap-1.5 flex-wrap",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
					className: "text-[11px] text-slate-400 mr-1",
					children: "Últimos:"
				}), recentSectors.slice(0, 8).map((secId, i) => {
					const cfg = SECTOR_MAP[secId];
					return /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white/[0.06] border font-mono tabular-nums text-[11px] font-bold ${i === 0 ? "border-white/45 text-white" : "border-white/[0.08] text-slate-300 opacity-80"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectorGemIcon, {
							sector: secId,
							className: "w-3.5 h-3.5"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
							className: cfg.textClass,
							children: shortOf(currency, cfg)
						})]
					}, `${secId}-${i}`);
				})]
			})
		]
	});
};
// src/components/WheelPanels.tsx
var WheelCompanionPanel = ({ currency, selectedSector, history, stats, canSelectSector, onSelectSector, onRefill, onReset, compact = false }) => {
	const [tab, setTab] = import_react.useState("sectores");
	const isOro = currency === "oro";
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `rounded-3xl bg-black/50 backdrop-blur-xl border flex flex-col ${isOro ? "border-amber-400/20" : "border-sky-400/20"} ${compact ? "max-h-[72vh]" : "h-full"}`,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "p-2 border-b border-white/[0.07]",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-2 gap-1 rounded-2xl bg-white/[0.04] p-1",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setTab("sectores"),
					className: `flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${tab === "sectores" ? isOro ? "bg-gradient-to-b from-amber-300/20 to-amber-500/15 text-amber-200 border border-amber-300/30" : "bg-gradient-to-b from-sky-300/20 to-blue-500/15 text-sky-200 border border-sky-300/30" : "text-slate-400 hover:text-slate-200 border border-transparent"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Award, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Sectores" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setTab("historial"),
					className: `flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${tab === "historial" ? isOro ? "bg-gradient-to-b from-amber-300/20 to-amber-500/15 text-amber-200 border border-amber-300/30" : "bg-gradient-to-b from-sky-300/20 to-blue-500/15 text-sky-200 border border-sky-300/30" : "text-slate-400 hover:text-slate-200 border border-transparent"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(History, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Historial" })]
				})]
			})
		}), tab === "sectores" ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex-1 overflow-y-auto px-3 py-3 space-y-2",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "px-1.5 pb-1 flex items-center justify-between text-[11px] text-slate-400",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Tabla de sectores" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "font-mono tabular-nums text-slate-300",
						children: "16 casillas"
					})]
				}),
				WHEEL_SECTORS.map((sec) => {
					const active = selectedSector === sec.id;
					const hits = stats.sectorHits[sec.id] ?? 0;
					const prob = (sec.slots / 16 * 100).toFixed(1);
					return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						disabled: !canSelectSector,
						onClick: () => onSelectSector(sec.id),
						className: `w-full text-left rounded-2xl px-3 py-2.5 border transition-all flex items-center justify-between gap-2.5 cursor-pointer disabled:cursor-default ${active ? `bg-white/[0.08] ${sec.ringClass}` : "bg-white/[0.03] border-white/[0.07] hover:bg-white/[0.06]"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "shrink-0 w-10 h-10 rounded-xl bg-black/45 flex items-center justify-center",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(SectorGemIcon, {
									sector: sec.id,
									className: "w-8 h-8"
								})
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-xs font-semibold text-white truncate",
									children: sec.name
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "text-[11px] text-slate-400 font-mono tabular-nums",
									children: [
										sec.slots,
										"/16 · ",
										prob,
										"%"
									]
								})]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "shrink-0 text-right",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: `font-mono tabular-nums text-sm font-extrabold ${sec.textClass}`,
								children: shortOf(currency, sec)
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "font-mono tabular-nums text-[10px] text-slate-400",
								children: hits > 0 ? `${hits}× salió` : "0 veces"
							})]
						})]
					}, sec.id);
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "pt-3 px-1.5 space-y-1.5 border-t border-white/[0.06] text-[11px]",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between text-slate-400",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Racha actual · Mejor racha" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "font-mono tabular-nums text-slate-200",
							children: [
								stats.currentStreak,
								" · ",
								stats.bestStreak
							]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center justify-between text-slate-400",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Total giros · Aciertos" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "font-mono tabular-nums text-slate-200",
							children: [
								stats.totalSpins,
								" · ",
								stats.totalWins
							]
						})]
					})]
				})
			]
		}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex-1 flex flex-col min-h-0",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-3 divide-x divide-white/[0.06] border-b border-white/[0.07] py-3 px-2 text-center",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-[10px] uppercase tracking-wider text-slate-400",
							children: "Giros"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "font-mono tabular-nums text-sm font-bold text-white mt-0.5",
							children: stats.totalSpins
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-[10px] uppercase tracking-wider text-slate-400",
							children: "Aciertos"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "font-mono tabular-nums text-sm font-bold text-emerald-300 mt-0.5",
							children: stats.totalWins
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-[10px] uppercase tracking-wider text-slate-400",
							children: "Mayor ×"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "font-mono tabular-nums text-sm font-bold text-amber-200 mt-0.5",
							children: stats.biggestMultiplier > 0 ? `${stats.biggestMultiplier}×` : "—"
						})] })
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex-1 overflow-y-auto px-3 py-3 space-y-1.5",
					children: history.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "py-12 text-center text-xs text-slate-400",
						children: [
							"Aún no has girado la Rueda Imperial.",
							/* @__PURE__ */ import_jsx_runtime.jsx("br", {}),
							"Tus resultados aparecerán aquí."
						]
					}) : history.map((item) => {
						const landed = SECTOR_MAP[item.landedSector];
						const picked = SECTOR_MAP[item.pickedSector];
						return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "rounded-xl px-2.5 py-2 bg-white/[0.03] border border-white/[0.06] flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center gap-2 min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "shrink-0 w-9 h-9 rounded-lg bg-black/45 flex items-center justify-center",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(SectorGemIcon, {
										sector: item.landedSector,
										className: "w-7 h-7"
									})
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "text-xs font-semibold text-white truncate",
										children: [
											landed.name,
											" ",
											shortOf(currency, landed)
										]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "text-[10px] text-slate-400 truncate",
										children: ["Elegido: ", /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: picked.textClass,
											children: picked.name
										})]
									})]
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "shrink-0 text-right",
								children: item.won ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center justify-end gap-1 font-mono tabular-nums text-xs font-bold text-emerald-300",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["+", formatBet(item.currency, item.payout)] }), item.currency === "oro" && /* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
										currency: item.currency,
										size: 13
									})]
								}) : /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
									className: "font-mono tabular-nums text-xs font-medium text-rose-300/80",
									children: ["−", formatBet(item.currency, item.bet)]
								})
							})]
						}, item.id);
					})
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "px-4 py-2.5 border-t border-white/[0.07] flex items-center justify-between text-[11px]",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onRefill,
						className: "text-amber-300/90 hover:text-amber-200 font-medium transition-colors cursor-pointer",
						children: "Ir a la Caja"
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
						type: "button",
						onClick: onReset,
						className: "inline-flex items-center gap-1 text-slate-400 hover:text-slate-200 transition-colors cursor-pointer",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(RotateCcw, { className: "w-3 h-3" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Borrar historial" })]
					})]
				})
			]
		})]
	});
};
var WheelRulesModal = ({ open, onClose, currency }) => {
	if (!open) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md",
		onClick: onClose,
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Cómo se juega a Rueda Imperial",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "w-full max-w-lg max-h-[88vh] overflow-y-auto rounded-3xl bg-[#11111c] border border-amber-300/25 shadow-2xl p-5 sm:p-6 text-slate-100",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "flex items-center justify-between gap-3 mb-4",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx(Sparkles, { className: "w-5 h-5 text-amber-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("h2", {
							className: "font-display text-lg font-bold text-white",
							children: "Cómo se juega"
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						onClick: onClose,
						className: "w-8 h-8 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] flex items-center justify-center text-slate-300 cursor-pointer",
						"aria-label": "Cerrar",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "space-y-3 text-xs sm:text-sm text-slate-300 leading-relaxed",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
								className: "text-white",
								children: "1. Elige tu sector ganador:"
							}),
							" Selecciona uno de los 4 sectores de la ",
							/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
								className: "text-amber-200",
								children: "Rueda Imperial"
							}),
							" (o usa las teclas ",
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono text-white",
								children: "1–4"
							}),
							"). Si el puntero superior se detiene en tu sector, multiplicas tu apuesta al instante:"
						] }),
						/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "grid grid-cols-2 gap-2 pt-0.5",
							children: WHEEL_SECTORS.map((sec) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-2xl bg-white/[0.04] border border-white/[0.08] px-3 py-2.5 flex items-center gap-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "shrink-0 w-10 h-10 rounded-xl bg-black/55 flex items-center justify-center",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(SectorGemIcon, {
										sector: sec.id,
										className: "w-8 h-8"
									})
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-xs font-semibold text-white truncate",
										children: sec.name
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between text-[11px] font-mono tabular-nums mt-0.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
											className: "text-slate-400",
											children: [sec.slots, "/16"]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: `font-extrabold ${sec.textClass}`,
											children: shortOf(currency, sec)
										})]
									})]
								})]
							}, sec.id))
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "pt-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-white",
									children: "2. Gira en Manual o Automático:"
								}),
								" Elige tu apuesta (",
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-mono text-amber-200",
									children: "10 · 25 · 50 · 100"
								}),
								") en",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-amber-200",
									children: "Oro"
								}),
								" o",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-sky-300",
									children: "Créditos"
								}),
								" y pulsa",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-white",
									children: "Girar Rueda Imperial"
								}),
								", toca la rueda o presiona",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-mono text-white",
									children: "Espacio"
								}),
								". En",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-white",
									children: "Automático"
								}),
								" puedes programar",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-mono text-white",
									children: "10×, 20× o 30×"
								}),
								" giros con velocidad",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-mono text-white",
									children: "x1 · x1.5 · x2"
								}),
								"."
							]
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("button", {
					type: "button",
					onClick: onClose,
					className: "mt-5 w-full py-2.5 rounded-xl font-display font-bold text-sm text-slate-950 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:brightness-105 transition cursor-pointer",
					children: "¡Entendido, a girar!"
				})
			]
		})
	});
};
// src/components/RewardBurstCanvas.tsx
var RewardBurstCanvas = ({ burstKey, currency, intensity }) => {
	const canvasRef = import_react.useRef(null);
	import_react.useEffect(() => {
		if (burstKey === 0) return;
		if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const resize = () => {
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
		};
		resize();
		window.addEventListener("resize", resize);
		const count = intensity === "jackpot" ? 92 : intensity === "big" ? 52 : 24;
		const originX = window.innerWidth * .44;
		const originY = window.innerHeight * .42;
		const pieces = [];
		for (let i = 0; i < count; i++) {
			const angle = -Math.PI / 2 + (Math.random() - .5) * 1.65;
			const speed = 6 + Math.random() * (intensity === "jackpot" ? 12 : 8.5);
			pieces.push({
				x: originX + (Math.random() - .5) * 180,
				y: originY + (Math.random() - .5) * 40,
				vx: Math.cos(angle) * speed,
				vy: Math.sin(angle) * speed - 1.8,
				size: 6 + Math.random() * 8,
				spin: Math.random() * Math.PI * 2,
				vspin: .14 + Math.random() * .18,
				tilt: (Math.random() - .5) * .7,
				alpha: 1,
				kind: Math.random() < .28 ? "spark" : currency === "oro" ? "coin" : "gem"
			});
		}
		let rafId = 0;
		const start = performance.now();
		const maxMs = intensity === "jackpot" ? 3200 : 2e3;
		const render = (now) => {
			const elapsed = now - start;
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			let alive = 0;
			for (const p of pieces) {
				p.vy += .3;
				p.x += p.vx;
				p.y += p.vy;
				p.spin += p.vspin;
				if (elapsed > maxMs - 500) p.alpha = Math.max(0, 1 - (elapsed - (maxMs - 500)) / 500);
				if (p.y < canvas.height + 30 && p.alpha > .02) {
					alive++;
					ctx.save();
					ctx.globalAlpha = p.alpha;
					ctx.translate(p.x, p.y);
					ctx.rotate(p.tilt);
					if (p.kind === "spark") {
						ctx.fillStyle = currency === "oro" ? "#fef08a" : "#bae6fd";
						ctx.beginPath();
						ctx.arc(0, 0, p.size * .35, 0, Math.PI * 2);
						ctx.fill();
					} else if (p.kind === "coin") {
						const sx = Math.max(.2, Math.abs(Math.cos(p.spin)));
						ctx.scale(sx, 1);
						const g = ctx.createRadialGradient(-2, -2, 1, 0, 0, p.size);
						g.addColorStop(0, "#fffbeb");
						g.addColorStop(.45, "#facc15");
						g.addColorStop(1, "#92400e");
						ctx.beginPath();
						ctx.arc(0, 0, p.size, 0, Math.PI * 2);
						ctx.fillStyle = g;
						ctx.fill();
						ctx.strokeStyle = "#fef08a";
						ctx.lineWidth = 1.2;
						ctx.stroke();
					} else {
						const sx = Math.max(.28, Math.abs(Math.cos(p.spin)));
						ctx.scale(sx, 1);
						const g = ctx.createLinearGradient(-p.size, -p.size, p.size, p.size);
						g.addColorStop(0, "#f0f9ff");
						g.addColorStop(.5, "#38bdf8");
						g.addColorStop(1, "#1d4ed8");
						ctx.beginPath();
						ctx.moveTo(0, -p.size);
						ctx.lineTo(p.size * .85, 0);
						ctx.lineTo(0, p.size);
						ctx.lineTo(-p.size * .85, 0);
						ctx.closePath();
						ctx.fillStyle = g;
						ctx.fill();
						ctx.strokeStyle = "#e0f2fe";
						ctx.lineWidth = 1.2;
						ctx.stroke();
					}
					ctx.restore();
				}
			}
			if (alive > 0 && elapsed < maxMs + 300) rafId = requestAnimationFrame(render);
			else ctx.clearRect(0, 0, canvas.width, canvas.height);
		};
		rafId = requestAnimationFrame(render);
		return () => {
			cancelAnimationFrame(rafId);
			window.removeEventListener("resize", resize);
		};
	}, [
		burstKey,
		currency,
		intensity
	]);
	if (burstKey === 0) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsx("canvas", {
		ref: canvasRef,
		className: "pointer-events-none fixed inset-0 z-50",
		"aria-hidden": "true"
	});
};
// src/App.tsx
export function RuedaImperialGame(props: RuedaImperialGameProps) {
	// Los saldos y los pagos son los de Home Cash; aquí solo se maneja el giro.
	const latestRef = import_react.useRef(props);
	latestRef.current = props;
	const pendingSpinRef = import_react.useRef(false);
	const [persisted, setPersisted] = import_react.useState(() => normalizeBet(loadPersistedWheelState()));
	const [phase, setPhase] = import_react.useState("IDLE");
	const [activeSpin, setActiveSpin] = import_react.useState(null);
	const [lastSpin, setLastSpin] = import_react.useState(null);
	const [consoleTab, setConsoleTab] = import_react.useState("manual");
	const [autoTarget, setAutoTarget] = import_react.useState(10);
	const [autoRemaining, setAutoRemaining] = import_react.useState(0);
	const [autoActive, setAutoActive] = import_react.useState(false);
	const [rulesOpen, setRulesOpen] = import_react.useState(false);
	const [drawerOpen, setDrawerOpen] = import_react.useState(false);
	const [burst, setBurst] = import_react.useState({
		key: 0,
		intensity: "small"
	});
	const spinSeqRef = import_react.useRef(1);
	const autoTimerRef = import_react.useRef(null);
	const stateRef = import_react.useRef(persisted);
	const phaseRef = import_react.useRef(phase);
	const autoActiveRef = import_react.useRef(autoActive);
	const autoRemainingRef = import_react.useRef(autoRemaining);
	import_react.useEffect(() => {
		stateRef.current = persisted;
		savePersistedWheelState(persisted);
		wheelSound.setEnabled(persisted.soundEnabled);
	}, [persisted]);
	import_react.useEffect(() => {
		phaseRef.current = phase;
	}, [phase]);
	import_react.useEffect(() => {
		autoActiveRef.current = autoActive;
	}, [autoActive]);
	import_react.useEffect(() => {
		autoRemainingRef.current = autoRemaining;
	}, [autoRemaining]);
	const stopAutoPlay = import_react.useCallback(() => {
		if (autoTimerRef.current !== null) {
			window.clearTimeout(autoTimerRef.current);
			autoTimerRef.current = null;
		}
		setAutoActive(false);
		setAutoRemaining(0);
		autoActiveRef.current = false;
		autoRemainingRef.current = 0;
	}, []);
	import_react.useEffect(() => {
		return () => {
			if (autoTimerRef.current !== null) window.clearTimeout(autoTimerRef.current);
		};
	}, []);
	const triggerSpin = import_react.useCallback(() => {
		if (phaseRef.current === "SPINNING" || pendingSpinRef.current) return false;
		const cur = stateRef.current;
		const betKind = cur.currency === "oro" ? "coins" : "cash";
		const balance = cur.currency === "oro" ? latestRef.current.user.coins : latestRef.current.user.balance;
		if (balance < cur.bet) {
			stopAutoPlay();
			return false;
		}
		const landedIndex = rollWheelWedgeIndex(cur.selectedSector, betKind);
		pendingSpinRef.current = true;
		latestRef.current
			.onStartRound({ betKind, stakeAmount: cur.bet, summary: `Rueda Imperial · ${SECTOR_MAP[cur.selectedSector].name}` })
			.then((roundId) => {
				pendingSpinRef.current = false;
				if (!roundId) {
					stopAutoPlay();
					return;
				}
				const job = {
					spinId: spinSeqRef.current++,
					landedIndex,
					pickedSector: cur.selectedSector,
					bet: cur.bet,
					currency: cur.currency,
					roundId
				};
				setPhase("SPINNING");
				phaseRef.current = "SPINNING";
				setActiveSpin(job);
			})
			.catch((err) => {
				pendingSpinRef.current = false;
				stopAutoPlay();
				latestRef.current.onToast(err instanceof Error ? err.message : "No se pudo iniciar la jugada.");
			});
		return true;
	}, [stopAutoPlay]);
	const handleSpinFinished = import_react.useCallback((job) => {
		const record = createWheelSpinRecord({
			currency: job.currency,
			bet: job.bet,
			pickedSector: job.pickedSector,
			landedIndex: job.landedIndex
		});
		setLastSpin(record);
		setPhase("RESULT");
		phaseRef.current = "RESULT";
		const isCoins = record.currency === "oro";
		latestRef.current
			.onSettleRound({
				roundId: job.roundId,
				betKind: isCoins ? "coins" : "cash",
				stakeAmount: record.bet,
				outcome: record.won ? "won" : "lost",
				multiplierBps: record.won ? Math.round(record.multiplier * 100) : 0,
				payoutAmount: record.payout,
				coinReward: 0,
				summary: record.won ? `Rueda Imperial · ${SECTOR_MAP[record.landedSector].name} · ${record.multiplier}×` : "Rueda Imperial · sin premio"
			})
			.catch(() => undefined);
		setPersisted((prev) => {
			const nextStreak = record.won ? prev.stats.currentStreak + 1 : 0;
			return {
				...prev,
				recentSectors: [record.landedSector, ...prev.recentSectors].slice(0, 12),
				history: [record, ...prev.history].slice(0, 40),
				stats: {
					totalSpins: prev.stats.totalSpins + 1,
					totalWins: prev.stats.totalWins + (record.won ? 1 : 0),
					biggestMultiplier: Math.max(prev.stats.biggestMultiplier, record.won ? record.multiplier : 0),
					biggestPayout: Math.max(prev.stats.biggestPayout, record.payout),
					currentStreak: nextStreak,
					bestStreak: Math.max(prev.stats.bestStreak, nextStreak),
					totalWagered: prev.stats.totalWagered + record.bet,
					totalWon: prev.stats.totalWon + record.payout,
					sectorHits: {
						...prev.stats.sectorHits,
						[record.landedSector]: (prev.stats.sectorHits[record.landedSector] ?? 0) + 1
					}
				}
			};
		});
		if (record.won) {
			wheelSound.playWinFanfare(record.landedSector);
			const intensity = record.landedSector === "corona" ? "jackpot" : record.landedSector === "rubi" || record.landedSector === "zafiro" ? "big" : "small";
			setBurst((b) => ({
				key: b.key + 1,
				intensity
			}));
		} else wheelSound.playMissSettle();
		if (autoActiveRef.current) {
			const nextRem = autoRemainingRef.current - 1;
			setAutoRemaining(nextRem);
			autoRemainingRef.current = nextRem;
			if (nextRem <= 0) stopAutoPlay();
			else {
				const pauseMs = Math.round((record.won ? 1050 : 250) / stateRef.current.speed);
				autoTimerRef.current = window.setTimeout(() => {
					if (!autoActiveRef.current) return;
					if (!triggerSpin()) stopAutoPlay();
				}, pauseMs);
			}
		}
	}, [stopAutoPlay, triggerSpin]);
	const isSpinning = phase === "SPINNING";
	const isOro = persisted.currency === "oro";
	const currentBalance = persisted.currency === "oro" ? props.user.coins : props.user.balance;
	const canAfford = currentBalance >= persisted.bet;
	const selectedCfg = SECTOR_MAP[persisted.selectedSector];
	const startAutoPlay = () => {
		if (isSpinning || !canAfford) return;
		wheelSound.playSelect(660);
		setAutoActive(true);
		setAutoRemaining(autoTarget);
		autoActiveRef.current = true;
		autoRemainingRef.current = autoTarget;
		triggerSpin();
	};
	const handleCurrencyChange = (next) => {
		if (isSpinning || autoActive || persisted.currency === next) return;
		wheelSound.playSelect(next === "oro" ? 560 : 680);
		setPersisted((prev) => normalizeBet({
			...prev,
			currency: next
		}));
	};
	const handleSectorChange = import_react.useCallback((sector) => {
		if (phaseRef.current === "SPINNING" || autoActiveRef.current) return;
		wheelSound.playSelect({
			esmeralda: 540,
			zafiro: 610,
			rubi: 690,
			corona: 820
		}[sector]);
		setPersisted((prev) => ({
			...prev,
			selectedSector: sector
		}));
	}, []);
	const handleBetChange = (bet) => {
		if (isSpinning || autoActive) return;
		wheelSound.playSelect(540 + bet * 1.6);
		setPersisted((prev) => ({
			...prev,
			bet
		}));
	};
	const handleSpeedChange = (speed) => {
		wheelSound.playSelect(620 + speed * 80);
		setPersisted((prev) => ({
			...prev,
			speed
		}));
	};
	const handleRefill = () => {
		latestRef.current.onGoWallet();
	};
	const handleReset = () => {
		stopAutoPlay();
		setPhase("IDLE");
		phaseRef.current = "IDLE";
		setActiveSpin(null);
		setLastSpin(null);
		setPersisted((prev) => ({ ...prev, recentSectors: [], history: [], stats: { ...DEFAULT_WHEEL_STATS } }));
		wheelSound.playSelect(460);
	};
	import_react.useEffect(() => {
		const onKeyDown = (e) => {
			if (e.key === "Escape") {
				setRulesOpen(false);
				setDrawerOpen(false);
				return;
			}
			if (rulesOpen || drawerOpen) return;
			const tag = e.target?.tagName;
			if (tag === "INPUT" || tag === "TEXTAREA") return;
			if (e.key === "1") handleSectorChange("esmeralda");
			else if (e.key === "2") handleSectorChange("zafiro");
			else if (e.key === "3") handleSectorChange("rubi");
			else if (e.key === "4") handleSectorChange("corona");
			else if (e.code === "Space" && tag !== "BUTTON") {
				e.preventDefault();
				if (autoActiveRef.current) stopAutoPlay();
				else triggerSpin();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		rulesOpen,
		drawerOpen,
		handleSectorChange,
		stopAutoPlay,
		triggerSpin
	]);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `min-h-screen text-slate-100 transition-colors duration-500 ${isOro ? "imperial-bg-oro" : "imperial-bg-creditos"}`,
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("style", { children: RUEDA_CSS }),
			/* @__PURE__ */ import_jsx_runtime.jsx(RewardBurstCanvas, {
				burstKey: burst.key,
				currency: persisted.currency,
				intensity: burst.intensity
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "max-w-[1180px] mx-auto px-4 sm:px-6 py-4 sm:py-5",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("header", {
					className: "flex items-center justify-between gap-3 mb-4 sm:mb-5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => latestRef.current.onGoBack(),
							className: "h-9 w-9 shrink-0 rounded-xl border border-white/15 bg-white/10 text-white cursor-pointer",
							"aria-label": "Volver",
							children: "←"
						}), /* @__PURE__ */ import_jsx_runtime.jsx(ImperialWheelBrandIcon, { className: "w-9 h-9 sm:w-10 sm:h-10 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("h1", {
							className: "font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white truncate",
							children: "Rueda Imperial"
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setDrawerOpen(true),
								className: "lg:hidden inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-xs font-semibold text-slate-200 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Award, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Sectores" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => {
									wheelSound.playSelect(640);
									setRulesOpen(true);
								},
								className: "inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-xs font-semibold text-slate-200 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleQuestionMark, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "hidden sm:inline",
									children: "Cómo se juega"
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx("button", {
								type: "button",
								onClick: () => setPersisted((prev) => ({
									...prev,
									soundEnabled: !prev.soundEnabled
								})),
								"aria-label": persisted.soundEnabled ? "Silenciar sonido" : "Activar sonido",
								className: "w-9 h-9 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 flex items-center justify-center text-slate-200 transition-colors cursor-pointer",
								children: persisted.soundEnabled ? /* @__PURE__ */ import_jsx_runtime.jsx(Volume2, { className: "w-4 h-4 text-amber-300" }) : /* @__PURE__ */ import_jsx_runtime.jsx(VolumeX, { className: "w-4 h-4 text-slate-500" })
							})
						]
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("main", {
					className: "grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_348px] gap-4 sm:gap-5 items-start",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("section", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-2xl bg-black/50 backdrop-blur-xl border border-white/[0.08] p-2 flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "inline-grid grid-cols-2 gap-1 rounded-xl bg-white/[0.05] p-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										disabled: isSpinning || autoActive,
										onClick: () => handleCurrencyChange("oro"),
										className: `flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer disabled:opacity-60 ${isOro ? "bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 text-slate-950 shadow-[0_2px_12px_rgba(245,158,11,0.35)]" : "text-slate-300 hover:text-white"}`,
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
											currency: "oro",
											size: 16
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Oro" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										disabled: isSpinning || autoActive,
										onClick: () => handleCurrencyChange("creditos"),
										className: `flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer disabled:opacity-60 ${!isOro ? "bg-gradient-to-b from-sky-300 via-sky-400 to-blue-500 text-slate-950 shadow-[0_2px_12px_rgba(56,189,248,0.35)]" : "text-slate-300 hover:text-white"}`,
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
											currency: "creditos",
											size: 16
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Créditos" })]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2 px-3 py-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[11px] uppercase tracking-wider text-slate-400 font-medium",
										children: "Saldo"
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center gap-1.5 font-mono tabular-nums text-base sm:text-lg font-bold text-white",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
											currency: persisted.currency,
											size: 18
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: formatBet(persisted.currency, currentBalance) })]
									})]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(ImperialWheelCanvas, {
								currency: persisted.currency,
								selectedSector: persisted.selectedSector,
								phase,
								activeSpin,
								lastSpin,
								recentSectors: persisted.recentSectors,
								currentStreak: persisted.stats.currentStreak,
								speed: persisted.speed,
								canSpin: !isSpinning && !autoActive && canAfford,
								onSpinFinished: handleSpinFinished,
								onWheelClick: () => {
									if (!isSpinning && !autoActive && canAfford) triggerSpin();
								}
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: `rounded-3xl bg-black/55 backdrop-blur-xl border p-4 space-y-4 ${isOro ? "border-amber-400/20" : "border-sky-400/20"}`,
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "space-y-2",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center justify-between text-[11px] text-slate-400",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "uppercase tracking-wider font-medium",
												children: "1. Elige tu gema ganadora"
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
												className: "font-mono tabular-nums text-slate-300",
												children: [
													"Si sale ",
													selectedCfg.name,
													":",
													" ",
													/* @__PURE__ */ import_jsx_runtime.jsxs("strong", {
														className: selectedCfg.textClass,
														children: ["+", formatBet(persisted.currency, payoutFor(persisted.currency, persisted.bet, sectorPay(persisted.currency, selectedCfg.multiplier)))]
													})
												]
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
											children: WHEEL_SECTORS.map((sec) => {
												const active = persisted.selectedSector === sec.id;
												const potentialWin = payoutFor(persisted.currency, persisted.bet, sectorPay(persisted.currency, sec.multiplier));
												return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
													type: "button",
													disabled: isSpinning || autoActive,
													onClick: () => handleSectorChange(sec.id),
													className: `rounded-2xl px-3 py-2.5 border transition-all flex items-center sm:flex-col sm:justify-center gap-2.5 sm:gap-1 text-left sm:text-center cursor-pointer disabled:opacity-60 ${active ? `bg-white/[0.1] ${sec.ringClass} -translate-y-0.5` : "bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.06] hover:border-white/20"}`,
													children: [/* @__PURE__ */ import_jsx_runtime.jsx(SectorGemIcon, {
														sector: sec.id,
														className: "w-8 h-8 shrink-0"
													}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
														className: "min-w-0",
														children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
															className: "flex items-center sm:justify-center gap-1.5",
															children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
																className: "text-xs font-bold text-white truncate",
																children: sec.name
															}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
																className: `font-mono tabular-nums text-xs font-extrabold ${sec.textClass}`,
																children: shortOf(persisted.currency, sec)
															})]
														}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
															className: "text-[10px] font-mono tabular-nums text-slate-400",
															children: [
																sec.slots,
																"/16 ·",
																" ",
																/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
																	className: "text-slate-200",
																	children: ["+", formatBet(persisted.currency, potentialWin)]
																})
															]
														})]
													})]
												}, sec.id);
											})
										})]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/[0.07]",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "inline-grid grid-cols-2 gap-1 rounded-xl bg-white/[0.05] p-1 sm:w-[210px]",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "button",
												disabled: autoActive,
												onClick: () => {
													wheelSound.playSelect(580);
													setConsoleTab("manual");
												},
												className: `flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 ${consoleTab === "manual" ? "bg-white/[0.12] text-white" : "text-slate-400 hover:text-slate-200"}`,
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Manual" })]
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "button",
												onClick: () => {
													wheelSound.playSelect(640);
													setConsoleTab("auto");
												},
												className: `flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${consoleTab === "auto" ? "bg-white/[0.12] text-white" : "text-slate-400 hover:text-slate-200"}`,
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Repeat, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Automático" })]
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "flex items-center gap-2 flex-1 sm:justify-end",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "text-[11px] uppercase tracking-wider text-slate-400 font-medium hidden sm:inline",
												children: "Apuesta"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "grid grid-cols-4 gap-1.5 flex-1 sm:flex-initial sm:w-[290px]",
												children: betOptionsFor(persisted.currency).map((amount) => {
													const active = persisted.bet === amount;
													return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
														type: "button",
														disabled: isSpinning || autoActive,
														onClick: () => handleBetChange(amount),
														className: `h-9 rounded-xl font-mono tabular-nums text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer disabled:opacity-50 ${active ? isOro ? "bg-amber-400/20 text-amber-200 border border-amber-300/55 shadow-[0_0_16px_rgba(245,158,11,0.2)]" : "bg-sky-400/20 text-sky-200 border border-sky-300/55 shadow-[0_0_16px_rgba(56,189,248,0.2)]" : "bg-white/[0.04] text-slate-300 border border-white/[0.07] hover:border-white/20 hover:text-white"}`,
														children: [persisted.currency === "oro" && /* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
															currency: persisted.currency,
															size: 13
														}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: formatBet(persisted.currency, amount) })]
													}, amount);
												})
											})]
										})]
									}),
									consoleTab === "auto" && /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-white/[0.07]",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "text-[11px] uppercase tracking-wider text-slate-400 font-medium",
												children: "Giros automáticos"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "grid grid-cols-3 gap-1.5",
												children: AUTO_COUNTS.map((count) => {
													return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
														type: "button",
														disabled: autoActive,
														onClick: () => {
															wheelSound.playSelect(590);
															setAutoTarget(count);
														},
														className: `h-9 rounded-xl font-mono tabular-nums text-xs font-bold transition-all cursor-pointer disabled:opacity-50 ${autoTarget === count ? isOro ? "bg-amber-400/20 text-amber-200 border border-amber-300/50" : "bg-sky-400/20 text-sky-200 border border-sky-300/50" : "bg-white/[0.04] text-slate-300 border border-white/[0.07] hover:border-white/20"}`,
														children: [count, "×"]
													}, count);
												})
											})]
										}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "space-y-1.5",
											children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "text-[11px] uppercase tracking-wider text-slate-400 font-medium",
												children: "Velocidad"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "grid grid-cols-3 gap-1.5",
												children: SPEED_OPTIONS.map((spd) => {
													const selected = persisted.speed === spd;
													return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
														type: "button",
														onClick: () => handleSpeedChange(spd),
														className: `h-9 rounded-xl font-mono tabular-nums text-xs font-bold transition-all cursor-pointer ${selected ? isOro ? "bg-amber-400/20 text-amber-200 border border-amber-300/50" : "bg-sky-400/20 text-sky-200 border border-sky-300/50" : "bg-white/[0.04] text-slate-300 border border-white/[0.07] hover:border-white/20"}`,
														children: ["x", spd]
													}, spd);
												})
											})]
										})]
									}),
									!canAfford && !autoActive ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: handleRefill,
										className: "w-full h-13 rounded-2xl font-display font-extrabold text-base text-slate-950 bg-gradient-to-b from-emerald-300 via-emerald-400 to-emerald-500 hover:brightness-105 active:scale-[0.99] transition shadow-[0_8px_28px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2 cursor-pointer",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Saldo insuficiente · Ir a la Caja" }), /* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
											currency: persisted.currency,
											size: 18
										})]
									}) : autoActive ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										onClick: stopAutoPlay,
										className: "w-full h-13 rounded-2xl font-display font-extrabold text-base text-white bg-gradient-to-b from-rose-500 to-rose-600 hover:brightness-105 active:scale-[0.99] transition shadow-[0_8px_28px_rgba(244,63,94,0.35)] flex items-center justify-center gap-2.5 cursor-pointer",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(Square, { className: "w-4 h-4 fill-current" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
											"Detener automático · ",
											autoTarget - autoRemaining + 1,
											"/",
											autoTarget
										] })]
									}) : consoleTab === "auto" ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										disabled: isSpinning,
										onClick: startAutoPlay,
										className: `w-full h-13 rounded-2xl font-display font-extrabold text-base text-slate-950 transition active:scale-[0.99] disabled:opacity-60 flex items-center justify-center gap-2.5 cursor-pointer ${isOro ? "bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:brightness-105 shadow-[0_8px_28px_rgba(245,158,11,0.35)]" : "bg-gradient-to-b from-sky-300 via-sky-400 to-blue-500 hover:brightness-105 shadow-[0_8px_28px_rgba(56,189,248,0.35)]"}`,
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx(Repeat, { className: "w-4 h-4" }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
												"Iniciar automático (",
												autoTarget,
												"× · ",
												selectedCfg.name,
												")"
											] }),
											/* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
												currency: persisted.currency,
												size: 18
											})
										]
									}) : /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										disabled: isSpinning,
										onClick: () => triggerSpin(),
										className: `w-full h-13 rounded-2xl font-display font-extrabold text-base text-slate-950 transition active:scale-[0.99] disabled:opacity-65 flex items-center justify-center gap-2.5 cursor-pointer ${isOro ? "bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:brightness-105 shadow-[0_8px_30px_rgba(245,158,11,0.38)]" : "bg-gradient-to-b from-sky-300 via-sky-400 to-blue-500 hover:brightness-105 shadow-[0_8px_30px_rgba(56,189,248,0.38)]"}`,
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isSpinning ? "Girando Rueda Imperial…" : `Girar Rueda Imperial · ${formatBet(persisted.currency, persisted.bet)}` }), !isSpinning && persisted.currency === "oro" && /* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
											currency: persisted.currency,
											size: 18
										})]
									})
								]
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("aside", {
						className: "hidden lg:block lg:h-[750px]",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(WheelCompanionPanel, {
							currency: persisted.currency,
							selectedSector: persisted.selectedSector,
							history: persisted.history,
							stats: persisted.stats,
							canSelectSector: !isSpinning && !autoActive,
							onSelectSector: handleSectorChange,
							onRefill: handleRefill,
							onReset: handleReset
						})
					})]
				})]
			}),
			drawerOpen && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "lg:hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-3",
				onClick: () => setDrawerOpen(false),
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "w-full max-w-md space-y-2",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex justify-end",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setDrawerOpen(false),
							className: "w-9 h-9 rounded-xl bg-neutral-900 border border-white/15 flex items-center justify-center text-slate-200 cursor-pointer",
							"aria-label": "Cerrar panel",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsx(WheelCompanionPanel, {
						currency: persisted.currency,
						selectedSector: persisted.selectedSector,
						history: persisted.history,
						stats: persisted.stats,
						canSelectSector: !isSpinning && !autoActive,
						onSelectSector: handleSectorChange,
						onRefill: handleRefill,
						onReset: handleReset,
						compact: true
					})]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(WheelRulesModal, {
				currency: persisted.currency,
				open: rulesOpen,
				onClose: () => setRulesOpen(false)
			})
		]
	});
}
// src/main.tsx

// Créditos: cada casilla tiene su pago y probabilidad (RTP ≈ 0.80 en todas), para que la casa tenga ventaja.
// Clave: multiplicador de Oro de la casilla (son únicos). Corona paga 4× pero es la más difícil de acertar.
const CREDIT_SECTOR_PAY = { 2: 2, 3: 2, 5: 2, 12: 4 };
const CREDIT_SECTOR_WIN = { esmeralda: 0.40, zafiro: 0.40, rubi: 0.40, corona: 0.10 };
function sectorPay(cur, m) {
  return cur === "creditos" ? CREDIT_SECTOR_PAY[m] : m;
}
function shortOf(cur, cfg) {
  return cur === "creditos" ? `${CREDIT_SECTOR_PAY[cfg.multiplier]}×` : cfg.shortName;
}
