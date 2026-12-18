// @ts-nocheck
// Cofres: diseño de referencia integrado en Home Cash.
// La escena y las animaciones vienen del diseño; saldos, apuestas y pagos los maneja Home Cash.
import { winRateFor } from '../../utils/odds';
import * as import_react from 'react';
import * as import_jsx_runtime from 'react/jsx-runtime';
import { createLucideIcon } from 'lucide-react';
import { formatCreditsLabel } from '../../utils/storage';

export interface CofresGameProps {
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

export const COFRES_CSS = `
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

@media (prefers-reduced-motion: reduce) {
  .animate-impact-ring, .animate-result-pop, .animate-coin-float, .animate-sheen-glide, .animate-catch-banner, .animate-chest-drop, .animate-chest-rumble, .animate-treasure-rise, .animate-chest-rays, .animate-dust-puff {
    animation: none !important;
  }
}

`;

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
var Gem = createLucideIcon("gem", [
	["path", {
		d: "M10.5 3 8 9l4 13 4-13-2.5-6",
		key: "b3dvk1"
	}],
	["path", {
		d: "M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z",
		key: "7w4byz"
	}],
	["path", {
		d: "M2 9h20",
		key: "16fsjt"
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
// src/utils/chestEngine.ts
var CHEST_STORAGE_KEY = "cofres_boveda_real_v1";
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
var DEFAULT_CHEST_BALANCES = {
	oro: 6380,
	creditos: 2500
};
// Créditos: pagos enteros ajustados para que la casa tenga ventaja con 40% de victorias.
var chestRangeFor = (prize, n, cur) => cur === "creditos" ? (n === 1 ? prize.creditOneChestRange : prize.creditTwoChestRange) : (n === 1 ? prize.oneChestRange : prize.twoChestRange);
var CHEST_PRIZE_TIERS = [
	{
		tier: "monedas",
		name: "Bolsa de Tesoro",
		rarityLabel: "Frecuente",
		oneChestRange: "3×",
		twoChestRange: "2×",
		creditOneChestRange: "1×",
		creditTwoChestRange: "2×",
		description: "Repleto de monedas doradas o cristales de crédito.",
		colorClass: "text-emerald-300"
	},
	{
		tier: "gemas",
		name: "Cofre de Gemas",
		rarityLabel: "Raro",
		oneChestRange: "6×",
		twoChestRange: "3×",
		creditOneChestRange: "3×",
		creditTwoChestRange: "2×",
		description: "Gemas talladas de alto valor custodiadas bajo llave.",
		colorClass: "text-sky-300"
	},
	{
		tier: "corona",
		name: "Tesoro Real",
		rarityLabel: "Legendario",
		oneChestRange: "9×",
		twoChestRange: "4×",
		creditOneChestRange: "5×",
		creditTwoChestRange: "3×",
		description: "La reliquia suprema de la bóveda con premio máximo.",
		colorClass: "text-amber-300"
	}
];
var DEFAULT_CHEST_STATS = {
	totalRounds: 0,
	totalWins: 0,
	biggestMultiplier: 0,
	biggestPayout: 0,
	currentStreak: 0,
	bestStreak: 0,
	totalWagered: 0,
	totalWon: 0
};
var DEFAULT_CHEST_STATE = {
	balances: { ...DEFAULT_CHEST_BALANCES },
	currency: "oro",
	bet: 25,
	treasureCount: 2,
	speed: 1,
	soundEnabled: true,
	history: [],
	stats: { ...DEFAULT_CHEST_STATS }
};
function secureRandom() {
	if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
		const arr = /* @__PURE__ */ new Uint32Array(1);
		window.crypto.getRandomValues(arr);
		return arr[0] / 4294967296;
	}
	return Math.random();
}
// Al elegir un cofre se decide si gana (oro: alta probabilidad; créditos: 40%).
// Si gana, el cofre elegido tiene premio; si no, está vacío. Se intercambian contenidos.
function gateChestRound(slots, currency, idx) {
	const wantWin = secureRandom() < winRateFor(currency);
	if ((slots[idx].tier !== "vacio") === wantWin) return slots;
	const candidates = slots.map((_, i) => i).filter((i) => i !== idx && (slots[i].tier !== "vacio") === wantWin);
	if (candidates.length === 0) return slots;
	const j = candidates[Math.floor(secureRandom() * candidates.length)];
	const content = (c) => ({ tier: c.tier, multiplier: c.multiplier, label: c.label });
	return slots.map((c, i) => i === idx ? { ...c, ...content(slots[j]) } : i === j ? { ...c, ...content(slots[idx]) } : c);
}
function rollTreasurePayload(treasureCount, currency) {
	const r = secureRandom();
	const unitName = currency === "oro" ? "Monedas de Oro" : "Créditos Zafiro";
	if (currency === "creditos") {
		// Créditos: pagos enteros ajustados para que la casa tenga ventaja con 40% de victorias.
		if (treasureCount === 1) {
			if (r < .58) return { tier: "monedas", multiplier: 1, label: unitName };
			if (r < .88) return { tier: "gemas", multiplier: 3, label: "Cofre de Gemas" };
			return { tier: "corona", multiplier: 5, label: "Tesoro Real" };
		}
		if (r < .8) return { tier: "monedas", multiplier: 2, label: unitName };
		if (r < .9) return { tier: "gemas", multiplier: 2, label: "Cofre de Gemas" };
		return { tier: "corona", multiplier: 3, label: "Tesoro Real" };
	}
	if (treasureCount === 1) {
		if (r < .58) return {
			tier: "monedas",
			multiplier: 3,
			label: unitName
		};
		if (r < .88) return {
			tier: "gemas",
			multiplier: 6,
			label: "Cofre de Gemas"
		};
		return {
			tier: "corona",
			multiplier: 9,
			label: "Tesoro Real"
		};
	}
	if (r < .8) return {
		tier: "monedas",
		multiplier: 2,
		label: unitName
	};
	if (r < .9) return {
		tier: "gemas",
		multiplier: 3,
		label: "Cofre de Gemas"
	};
	return {
		tier: "corona",
		multiplier: 4,
		label: "Tesoro Real"
	};
}
/**
* Generates 5 sealed chests where exactly 1 or 2 randomly shuffled chests
* hold coins/credits/gems/royal treasure and the rest are empty.
*/
function generateChestRound(treasureCount, currency) {
	const indices = [
		0,
		1,
		2,
		3,
		4
	];
	for (let i = indices.length - 1; i > 0; i--) {
		const j = Math.floor(secureRandom() * (i + 1));
		[indices[i], indices[j]] = [indices[j], indices[i]];
	}
	const winningIndices = new Set(indices.slice(0, treasureCount));
	return Array.from({ length: 5 }, (_, idx) => {
		if (winningIndices.has(idx)) {
			const prize = rollTreasurePayload(treasureCount, currency);
			return {
				index: idx,
				tier: prize.tier,
				multiplier: prize.multiplier,
				label: prize.label,
				isOpen: false,
				isSelected: false
			};
		}
		return {
			index: idx,
			tier: "vacio",
			multiplier: 0,
			label: "Cofre Vacío",
			isOpen: false,
			isSelected: false
		};
	});
}
function createIdleChests() {
	return Array.from({ length: 5 }, (_, idx) => ({
		index: idx,
		tier: "vacio",
		multiplier: 0,
		label: "Cofre Sellado",
		isOpen: false,
		isSelected: false
	}));
}
function createHistoryRecord(params) {
	const won = params.slot.tier !== "vacio";
	const payout = won ? payoutFor(params.currency, params.bet, params.slot.multiplier) : 0;
	return {
		id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
		timestamp: Date.now(),
		currency: params.currency,
		treasureCount: params.treasureCount,
		bet: params.bet,
		pickedIndex: params.slot.index,
		tier: params.slot.tier,
		label: params.slot.label,
		won,
		multiplier: params.slot.multiplier,
		payout
	};
}
function pickRandomChestIndex() {
	return Math.floor(secureRandom() * 5);
}
function getTierAccentClass(tier) {
	switch (tier) {
		case "corona": return "text-amber-300";
		case "gemas": return "text-sky-300";
		case "monedas": return "text-emerald-300";
		default: return "text-rose-300/90";
	}
}
function loadPersistedChestState() {
	if (typeof window === "undefined") return DEFAULT_CHEST_STATE;
	try {
		const raw = window.localStorage.getItem(CHEST_STORAGE_KEY);
		if (!raw) return DEFAULT_CHEST_STATE;
		const parsed = JSON.parse(raw);
		const oro = typeof parsed.balances?.oro === "number" && Number.isFinite(parsed.balances.oro) ? Math.max(0, Math.floor(parsed.balances.oro)) : DEFAULT_CHEST_BALANCES.oro;
		const creditos = typeof parsed.balances?.creditos === "number" && Number.isFinite(parsed.balances.creditos) ? Math.max(0, Math.floor(parsed.balances.creditos)) : DEFAULT_CHEST_BALANCES.creditos;
		const currency = parsed.currency === "creditos" ? "creditos" : "oro";
		const treasureCount = parsed.treasureCount === 1 ? 1 : 2;
		const speed = parsed.speed === 1.5 || parsed.speed === 2 ? parsed.speed : 1;
		const bet = typeof parsed.bet === "number" && BET_OPTIONS.includes(parsed.bet) ? parsed.bet : 25;
		return {
			balances: {
				oro,
				creditos
			},
			currency,
			bet,
			treasureCount,
			speed,
			soundEnabled: parsed.soundEnabled !== false,
			history: Array.isArray(parsed.history) ? parsed.history.slice(0, 40) : [],
			stats: {
				...DEFAULT_CHEST_STATS,
				...parsed.stats ?? {}
			}
		};
	} catch {
		return DEFAULT_CHEST_STATE;
	}
}
function savePersistedChestState(state) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(CHEST_STORAGE_KEY, JSON.stringify(state));
	} catch {}
}
function formatAmount(val) {
	return Math.floor(val).toLocaleString("es-ES");
}
function formatMult(mult) {
	return Number.isInteger(mult) ? `${mult}×` : `${mult.toFixed(1)}×`;
}
// src/utils/chestSound.ts
/**
* Web Audio API sound synthesizer for Cofres — Bóveda del Tesoro:
* vault shuffle clicks, tense padlock snap & wooden hinge rumble,
* cascading metallic coin/gem fanfares, and hollow empty chest puff.
*/
var ChestSoundEngine = class {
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
	playSelect(pitch = 560) {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "triangle";
		osc.frequency.setValueAtTime(pitch, now);
		osc.frequency.exponentialRampToValueAtTime(pitch * 1.24, now + .045);
		gain.gain.setValueAtTime(.055, now);
		gain.gain.exponentialRampToValueAtTime(.001, now + .06);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start(now);
		osc.stop(now + .065);
	}
	/** Crisp staggered wooden placement ticks when new round chests drop in */
	playVaultShuffle() {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		for (let i = 0; i < 5; i++) {
			const t = now + i * .042;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(240 + i * 42, t);
			osc.frequency.exponentialRampToValueAtTime(110, t + .055);
			gain.gain.setValueAtTime(.05, t);
			gain.gain.exponentialRampToValueAtTime(.001, t + .06);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(t);
			osc.stop(t + .065);
		}
	}
	/** Metallic padlock click + suspense rumble right before lid bursts open */
	playChestUnlock() {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		const snap = ctx.createOscillator();
		const snapGain = ctx.createGain();
		snap.type = "square";
		snap.frequency.setValueAtTime(1180, now);
		snap.frequency.exponentialRampToValueAtTime(340, now + .045);
		snapGain.gain.setValueAtTime(.05, now);
		snapGain.gain.exponentialRampToValueAtTime(.001, now + .05);
		snap.connect(snapGain);
		snapGain.connect(ctx.destination);
		snap.start(now);
		snap.stop(now + .055);
		const swell = ctx.createOscillator();
		const swellGain = ctx.createGain();
		swell.type = "triangle";
		swell.frequency.setValueAtTime(180, now + .04);
		swell.frequency.exponentialRampToValueAtTime(420, now + .32);
		swellGain.gain.setValueAtTime(.001, now + .04);
		swellGain.gain.linearRampToValueAtTime(.065, now + .24);
		swellGain.gain.exponentialRampToValueAtTime(.001, now + .34);
		swell.connect(swellGain);
		swellGain.connect(ctx.destination);
		swell.start(now + .04);
		swell.stop(now + .36);
	}
	/** Celebratory treasure reveal melody scaled by prize tier */
	playTreasureReveal(tier) {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		const notes = {
			monedas: [
				523.25,
				659.25,
				783.99,
				1046.5
			],
			gemas: [
				587.33,
				739.99,
				880,
				1174.66,
				1479.98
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
		}[tier];
		notes.forEach((freq, idx) => {
			const t = now + idx * .052;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = idx >= notes.length - 2 ? "triangle" : "sine";
			osc.frequency.setValueAtTime(freq, t);
			gain.gain.setValueAtTime(.001, t);
			gain.gain.linearRampToValueAtTime(.09, t + .012);
			gain.gain.exponentialRampToValueAtTime(.001, t + .42);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(t);
			osc.stop(t + .44);
		});
		const clinkCount = tier === "corona" ? 6 : tier === "gemas" ? 4 : 3;
		for (let i = 0; i < clinkCount; i++) {
			const t = now + .06 + i * .065;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(2400 + i * 260, t);
			gain.gain.setValueAtTime(.032, t);
			gain.gain.exponentialRampToValueAtTime(.001, t + .14);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(t);
			osc.stop(t + .15);
		}
	}
	/** Hollow empty wooden chest thud + airy dust puff */
	playEmptyChest() {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		const thud = ctx.createOscillator();
		const gain = ctx.createGain();
		thud.type = "sine";
		thud.frequency.setValueAtTime(195, now);
		thud.frequency.exponentialRampToValueAtTime(84, now + .22);
		gain.gain.setValueAtTime(.08, now);
		gain.gain.exponentialRampToValueAtTime(.001, now + .25);
		thud.connect(gain);
		gain.connect(ctx.destination);
		thud.start(now);
		thud.stop(now + .26);
		const bufLen = Math.floor(ctx.sampleRate * .14);
		const buffer = ctx.createBuffer(1, bufLen, ctx.sampleRate);
		const data = buffer.getChannelData(0);
		for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufLen);
		const noise = ctx.createBufferSource();
		noise.buffer = buffer;
		const filter = ctx.createBiquadFilter();
		filter.type = "lowpass";
		filter.frequency.setValueAtTime(650, now);
		const nGain = ctx.createGain();
		nGain.gain.setValueAtTime(.04, now);
		nGain.gain.exponentialRampToValueAtTime(.001, now + .14);
		noise.connect(filter);
		filter.connect(nGain);
		nGain.connect(ctx.destination);
		noise.start(now);
	}
};
var chestSound = new ChestSoundEngine();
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
// src/components/ChestArtwork.tsx
/**
* Multi-state hand-crafted royal treasure chest SVG:
* - closed: heavy beveled mahogany planks, riveted 24K gold bands, glowing keyhole
* - opening: lid slightly lifted with radiant golden/sapphire energy bursting from seam
* - open: lid flung back revealing empty cobweb interior, overflowing coins/credits,
*   sparkling royal gems, or blazing sovereign crown & diamond.
*/
var TreasureChestGraphic = ({ visualState, tier, currency, highlighted = false, className = "w-full h-full" }) => {
	const uid = import_react.useId().replace(/:/g, "");
	const isOro = currency === "oro";
	const isWinner = tier !== "vacio";
	const metalLight = isOro ? "#fef08a" : "#e0f2fe";
	const metalMid = isOro ? "#f59e0b" : "#38bdf8";
	const metalDark = isOro ? "#92400e" : "#1e40af";
	const glowColor = tier === "corona" ? "#fde047" : tier === "gemas" ? "#38bdf8" : isOro ? "#fbbf24" : "#60a5fa";
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		viewBox: "0 0 120 112",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `wood-dark-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "0%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#7c2d12"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "48%",
							stopColor: "#5c210e"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#3b1307"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `wood-lid-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "0%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#9a3412"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "52%",
							stopColor: "#6c230d"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#431407"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `metal-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: metalLight
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "45%",
							stopColor: metalMid
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: metalDark
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("radialGradient", {
					id: `burst-${uid}`,
					cx: "50%",
					cy: "62%",
					r: "54%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#ffffff",
							stopOpacity: "0.95"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "35%",
							stopColor: glowColor,
							stopOpacity: "0.72"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: glowColor,
							stopOpacity: "0"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `beam-${uid}`,
					x1: "50%",
					y1: "100%",
					x2: "50%",
					y2: "0%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: glowColor,
							stopOpacity: "0.88"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "55%",
							stopColor: glowColor,
							stopOpacity: "0.28"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: glowColor,
							stopOpacity: "0"
						})
					]
				})
			] }),
			/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
				cx: "60",
				cy: "101",
				rx: visualState === "open" ? 44 : 40,
				ry: "6.5",
				fill: "#000000",
				opacity: highlighted ? .62 : .45
			}),
			visualState === "open" ? /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
				isWinner && /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
					points: "34,62 86,62 110,6 10,6",
					fill: `url(#beam-${uid})`
				}), /* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "60",
					cy: "48",
					rx: "46",
					ry: "38",
					fill: `url(#burst-${uid})`
				})] }),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M20 50 C20 26, 100 26, 100 50 L96 58 L24 58 Z",
					fill: `url(#wood-lid-${uid})`,
					stroke: `url(#metal-${uid})`,
					strokeWidth: "2.8",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M24 51 C26 33, 94 33, 96 51 Z",
					fill: "#1f0a06",
					stroke: metalDark,
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M38 34 L36 52 M82 34 L84 52",
					stroke: `url(#metal-${uid})`,
					strokeWidth: "4.2",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "23",
					y: "49",
					width: "74",
					height: "17",
					rx: "3",
					fill: "#140705",
					stroke: metalDark,
					strokeWidth: "1.5"
				}),
				tier === "vacio" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M25 50 L44 50 M25 50 L40 60 M25 50 L31 64 M31 50 Q31 55 26 57 M38 50 Q37 57 29 61",
					stroke: "#94a3b8",
					strokeWidth: "0.9",
					fill: "none",
					opacity: "0.55"
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					className: "animate-dust-puff",
					opacity: "0.65",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "54",
							cy: "48",
							r: "6",
							fill: "#cbd5e1",
							opacity: "0.35"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "64",
							cy: "44",
							r: "8",
							fill: "#e2e8f0",
							opacity: "0.28"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "72",
							cy: "49",
							r: "5",
							fill: "#94a3b8",
							opacity: "0.3"
						})
					]
				})] }),
				tier === "monedas" && /* @__PURE__ */ import_jsx_runtime.jsx("g", {
					className: "animate-treasure-rise",
					children: isOro ? /* @__PURE__ */ import_jsx_runtime.jsx(import_jsx_runtime.Fragment, { children: [
						[36, 56],
						[46, 53],
						[57, 52],
						[68, 53],
						[79, 56],
						[41, 48],
						[52, 45],
						[63, 45],
						[74, 48],
						[48, 39],
						[59, 37],
						[69, 40],
						[58, 30]
					].map(([cx, cy], idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
							cx,
							cy,
							rx: "7.2",
							ry: "5.4",
							fill: "#d97706",
							stroke: "#78350f",
							strokeWidth: "1"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
							cx,
							cy: cy - 1.2,
							rx: "6.6",
							ry: "4.5",
							fill: "#fde047"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
							cx: cx - 1.5,
							cy: cy - 2.1,
							rx: "2.2",
							ry: "1.1",
							fill: "#ffffff",
							opacity: "0.7"
						})
					] }, idx)) }) : /* @__PURE__ */ import_jsx_runtime.jsx(import_jsx_runtime.Fragment, { children: [
						[
							40,
							54,
							10
						],
						[
							52,
							46,
							13
						],
						[
							65,
							45,
							13
						],
						[
							78,
							53,
							10
						],
						[
							59,
							34,
							15
						]
					].map(([cx, cy, s], idx) => /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
						points: `${cx},${cy - s} ${cx + s * .72},${cy} ${cx},${cy + s * .65} ${cx - s * .72},${cy}`,
						fill: "#38bdf8",
						stroke: "#e0f2fe",
						strokeWidth: "1.2"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
						points: `${cx},${cy - s} ${cx + s * .72},${cy} ${cx},${cy - s * .1}`,
						fill: "#bae6fd",
						opacity: "0.82"
					})] }, idx)) })
				}),
				tier === "gemas" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					className: "animate-treasure-rise",
					children: [
						[
							38,
							48,
							60,
							72,
							82
						].map((cx, i) => /* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
							cx,
							cy: 55,
							rx: "7",
							ry: "4.6",
							fill: "#facc15",
							stroke: "#92400e",
							strokeWidth: "1"
						}, i)),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "44,32 54,44 44,55 34,44",
							fill: "#10b981",
							stroke: "#a7f3d0",
							strokeWidth: "1.3"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "44,32 54,44 44,44",
							fill: "#6ee7b7",
							opacity: "0.75"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "76,33 86,44 76,55 66,44",
							fill: "#f43f5e",
							stroke: "#fecdd3",
							strokeWidth: "1.3"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "76,33 86,44 76,44",
							fill: "#fda4af",
							opacity: "0.75"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "60,18 75,36 60,55 45,36",
							fill: "#0ea5e9",
							stroke: "#e0f2fe",
							strokeWidth: "1.6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "60,18 75,36 60,36",
							fill: "#bae6fd",
							opacity: "0.88"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("polygon", {
							points: "60,18 52,36 60,36",
							fill: "#ffffff",
							opacity: "0.6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M35 24 L37 29 L42 31 L37 33 L35 38 L33 33 L28 31 L33 29 Z",
							fill: "#fef08a"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M86 22 L87.5 26 L91.5 27.5 L87.5 29 L86 33 L84.5 29 L80.5 27.5 L84.5 26 Z",
							fill: "#bae6fd"
						})
					]
				}),
				tier === "corona" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					className: "animate-treasure-rise",
					children: [
						[
							36,
							48,
							60,
							72,
							84
						].map((cx, i) => /* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
							cx,
							cy: 55,
							rx: "7.5",
							ry: "4.8",
							fill: "#fde047",
							stroke: "#92400e",
							strokeWidth: "1"
						}, i)),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M37 49 L33 27 L48 37 L60 20 L72 37 L87 27 L83 49 Z",
							fill: "#facc15",
							stroke: "#fffbeb",
							strokeWidth: "1.6",
							strokeLinejoin: "round"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
							x: "37",
							y: "47",
							width: "46",
							height: "7",
							rx: "2.5",
							fill: "#d97706",
							stroke: "#fef08a",
							strokeWidth: "1.2"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "60",
							cy: "36",
							r: "4.2",
							fill: "#ef4444",
							stroke: "#fef08a",
							strokeWidth: "1.1"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "47",
							cy: "42",
							r: "2.8",
							fill: "#38bdf8",
							stroke: "#fef08a",
							strokeWidth: "0.9"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "73",
							cy: "42",
							r: "2.8",
							fill: "#10b981",
							stroke: "#fef08a",
							strokeWidth: "0.9"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "33",
							cy: "25.5",
							r: "2.6",
							fill: "#fffbeb"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "60",
							cy: "18.5",
							r: "3.4",
							fill: "#fffbeb"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "87",
							cy: "25.5",
							r: "2.6",
							fill: "#fffbeb"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M26 22 L28 27 L33 29 L28 31 L26 36 L24 31 L19 29 L24 27 Z",
							fill: "#fef08a"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M94 20 L95.5 24 L99.5 25.5 L95.5 27 L94 31 L92.5 27 L88.5 25.5 L92.5 24 Z",
							fill: "#ffffff"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M21 58 L99 58 L94 97 C93.5 99, 91.5 100, 89 100 L31 100 C28.5 100, 26.5 99, 26 97 Z",
					fill: `url(#wood-dark-${uid})`,
					stroke: `url(#metal-${uid})`,
					strokeWidth: "3",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("line", {
					x1: "23",
					y1: "72",
					x2: "97",
					y2: "72",
					stroke: "#2c0d05",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("line", {
					x1: "25",
					y1: "86",
					x2: "95",
					y2: "86",
					stroke: "#2c0d05",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M36 59 L38 99 M84 59 L82 99",
					stroke: `url(#metal-${uid})`,
					strokeWidth: "5.2"
				}),
				[
					65,
					79,
					93
				].map((ry) => /* @__PURE__ */ import_jsx_runtime.jsxs(import_react.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "37",
					cy: ry,
					r: "1.5",
					fill: metalLight
				}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "83",
					cy: ry,
					r: "1.5",
					fill: metalLight
				})] }, ry)),
				/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "52",
					y: "58",
					width: "16",
					height: "14",
					rx: "3.5",
					fill: `url(#metal-${uid})`,
					stroke: metalDark,
					strokeWidth: "1.4"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "60",
					cy: "64",
					r: "2.2",
					fill: "#1e0b05"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M58.8 65 L61.2 65 L61.7 69.5 L58.3 69.5 Z",
					fill: "#1e0b05"
				})
			] }) : /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [
				(highlighted || visualState === "opening") && /* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "60",
					cy: "64",
					rx: "49",
					ry: "38",
					fill: `url(#burst-${uid})`,
					opacity: visualState === "opening" ? .9 : .45
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M21 60 L99 60 L94 97 C93.5 99, 91.5 100, 89 100 L31 100 C28.5 100, 26.5 99, 26 97 Z",
					fill: `url(#wood-dark-${uid})`,
					stroke: `url(#metal-${uid})`,
					strokeWidth: "3",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("line", {
					x1: "23",
					y1: "74",
					x2: "97",
					y2: "74",
					stroke: "#2c0d05",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("line", {
					x1: "25",
					y1: "87",
					x2: "95",
					y2: "87",
					stroke: "#2c0d05",
					strokeWidth: "1.5"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M36 61 L38 99 M84 61 L82 99",
					stroke: `url(#metal-${uid})`,
					strokeWidth: "5.4"
				}),
				[
					67,
					81,
					93
				].map((ry) => /* @__PURE__ */ import_jsx_runtime.jsxs(import_react.Fragment, { children: [/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "37",
					cy: ry,
					r: "1.5",
					fill: metalLight
				}), /* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "83",
					cy: ry,
					r: "1.5",
					fill: metalLight
				})] }, ry)),
				visualState === "opening" && /* @__PURE__ */ import_jsx_runtime.jsxs("g", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "22",
					y: "54",
					width: "76",
					height: "8",
					rx: "4",
					fill: "#ffffff",
					opacity: "0.92"
				}), /* @__PURE__ */ import_jsx_runtime.jsx("rect", {
					x: "18",
					y: "52",
					width: "84",
					height: "12",
					rx: "6",
					fill: glowColor,
					opacity: "0.55"
				})] }),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					transform: visualState === "opening" ? "translate(0, -6) rotate(-2.5 60 55)" : void 0,
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M19 60 L19 46 C19 27, 101 27, 101 46 L101 60 Z",
							fill: `url(#wood-lid-${uid})`,
							stroke: `url(#metal-${uid})`,
							strokeWidth: "3",
							strokeLinejoin: "round"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M24 44 C34 34, 86 34, 96 44",
							stroke: "#c2410c",
							strokeWidth: "2.4",
							fill: "none",
							opacity: "0.55"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "21",
							y1: "52",
							x2: "99",
							y2: "52",
							stroke: "#3b1307",
							strokeWidth: "1.4"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M36 33 L36 60 M84 33 L84 60",
							stroke: `url(#metal-${uid})`,
							strokeWidth: "5.4"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "36",
							cy: "40",
							r: "1.6",
							fill: metalLight
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "36",
							cy: "51",
							r: "1.6",
							fill: metalLight
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "84",
							cy: "40",
							r: "1.6",
							fill: metalLight
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "84",
							cy: "51",
							r: "1.6",
							fill: metalLight
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M50 51 L70 51 L70 67 C70 72, 60 76, 60 76 C60 76, 50 72, 50 67 Z",
							fill: `url(#metal-${uid})`,
							stroke: metalDark,
							strokeWidth: "1.6",
							strokeLinejoin: "round"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
							cx: "60",
							cy: "60.5",
							r: "3",
							fill: highlighted || visualState === "opening" ? "#fffbeb" : "#290f07"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M58.4 62 L61.6 62 L62.4 68.5 L57.6 68.5 Z",
							fill: highlighted || visualState === "opening" ? "#fef08a" : "#290f07"
						})
					]
				})
			] })
		]
	});
};
/**
* Compact standalone treasure icon for panels, history, and the Cómo se juega modal.
*/
var TreasureTierIcon = ({ tier, currency, className = "w-10 h-10" }) => {
	return /* @__PURE__ */ import_jsx_runtime.jsx(TreasureChestGraphic, {
		visualState: "open",
		tier,
		currency,
		className
	});
};
/**
* Ornate Royal Vault Chest emblem for the app header.
*/
var VaultBrandIcon = ({ className = "w-9 h-9" }) => {
	const uid = import_react.useId().replace(/:/g, "");
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		viewBox: "0 0 44 44",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
				id: `vb-bg-${uid}`,
				x1: "0%",
				y1: "0%",
				x2: "100%",
				y2: "100%",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#7c2d12"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "55%",
						stopColor: "#431407"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#1c0a04"
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
				id: `vb-gold-${uid}`,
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
						offset: "52%",
						stopColor: "#f59e0b"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#b45309"
					})
				]
			})] }),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "2",
				y: "2",
				width: "40",
				height: "40",
				rx: "11",
				fill: `url(#vb-bg-${uid})`,
				stroke: `url(#vb-gold-${uid})`,
				strokeWidth: "1.8"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M10 21 C10 13, 34 13, 34 21 L34 23 L10 23 Z",
				fill: "#9a3412",
				stroke: `url(#vb-gold-${uid})`,
				strokeWidth: "1.6"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "11",
				y: "23",
				width: "22",
				height: "11.5",
				rx: "2",
				fill: "#5c210e",
				stroke: `url(#vb-gold-${uid})`,
				strokeWidth: "1.6"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("line", {
				x1: "16",
				y1: "16",
				x2: "16",
				y2: "34.5",
				stroke: `url(#vb-gold-${uid})`,
				strokeWidth: "2.2"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("line", {
				x1: "28",
				y1: "16",
				x2: "28",
				y2: "34.5",
				stroke: `url(#vb-gold-${uid})`,
				strokeWidth: "2.2"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("rect", {
				x: "19",
				y: "20.5",
				width: "6",
				height: "6.5",
				rx: "1.6",
				fill: "#fde047",
				stroke: "#78350f",
				strokeWidth: "0.9"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "22",
				cy: "23.5",
				r: "1.2",
				fill: "#431407"
			})
		]
	});
};
// src/components/ChestVaultStage.tsx
var ChestVaultStage = ({ currency, treasureCount, phase, roundKey, chests, openingIndex, lastResult, canInteractChests, canSwitchTreasureCount, onSelectTreasureCount, onChestPress }) => {
	const [hoveredIdx, setHoveredIdx] = import_react.useState(null);
	const canvasRef = import_react.useRef(null);
	const stageRef = import_react.useRef(null);
	const embersRef = import_react.useRef([]);
	const currencyRef = import_react.useRef(currency);
	import_react.useEffect(() => {
		currencyRef.current = currency;
	}, [currency]);
	import_react.useEffect(() => {
		if (phase !== "REVEALED" || !lastResult || !lastResult.won) return;
		const stage = stageRef.current;
		if (!stage) return;
		const w = stage.clientWidth || 640;
		const h = stage.clientHeight || 360;
		const originX = (lastResult.pickedIndex + .5) / 5 * w;
		const originY = h * .48;
		const sparkCount = lastResult.tier === "corona" ? 46 : lastResult.tier === "gemas" ? 32 : 22;
		const palette = lastResult.tier === "corona" ? [
			"#fef08a",
			"#fbbf24",
			"#ffffff"
		] : lastResult.tier === "gemas" ? [
			"#bae6fd",
			"#38bdf8",
			"#6ee7b7",
			"#fda4af"
		] : currency === "oro" ? [
			"#fef08a",
			"#f59e0b",
			"#ffffff"
		] : [
			"#bae6fd",
			"#38bdf8",
			"#ffffff"
		];
		for (let i = 0; i < sparkCount; i++) {
			const ang = -Math.PI + Math.random() * Math.PI * 2;
			const spd = 60 + Math.random() * 190;
			embersRef.current.push({
				x: originX,
				y: originY,
				vx: Math.cos(ang) * spd,
				vy: Math.sin(ang) * spd - 45,
				r: 1.8 + Math.random() * 3.1,
				alpha: 1,
				twinkle: Math.random() * Math.PI * 2,
				burst: true,
				life: 0,
				maxLife: .65 + Math.random() * .45,
				color: palette[i % palette.length]
			});
		}
	}, [
		phase,
		lastResult,
		currency
	]);
	import_react.useEffect(() => {
		const canvas = canvasRef.current;
		const stage = stageRef.current;
		if (!canvas || !stage) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let w = stage.clientWidth || 640;
		let h = stage.clientHeight || 360;
		let dpr = Math.min(window.devicePixelRatio || 1, 2);
		const resize = () => {
			w = Math.max(280, stage.clientWidth);
			h = Math.max(300, stage.clientHeight);
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.floor(w * dpr);
			canvas.height = Math.floor(h * dpr);
			canvas.style.width = `${w}px`;
			canvas.style.height = `${h}px`;
		};
		resize();
		const ro = new ResizeObserver(resize);
		ro.observe(stage);
		if (embersRef.current.length === 0) for (let i = 0; i < 28; i++) embersRef.current.push({
			x: Math.random() * w,
			y: Math.random() * h,
			vx: (Math.random() - .5) * 14,
			vy: -(10 + Math.random() * 20),
			r: 1.1 + Math.random() * 2.1,
			alpha: .2 + Math.random() * .45,
			twinkle: Math.random() * Math.PI * 2
		});
		let rafId = 0;
		let prev = performance.now();
		const frame = (now) => {
			const dt = Math.min(.05, (now - prev) / 1e3);
			prev = now;
			const t = now / 1e3;
			const isOro = currencyRef.current === "oro";
			ctx.save();
			ctx.scale(dpr, dpr);
			ctx.clearRect(0, 0, w, h);
			const floorGrad = ctx.createRadialGradient(w * .5, h * .72, 20, w * .5, h * .72, w * .52);
			floorGrad.addColorStop(0, isOro ? "rgba(245, 185, 66, 0.12)" : "rgba(56, 189, 248, 0.13)");
			floorGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
			ctx.fillStyle = floorGrad;
			ctx.fillRect(0, h * .35, w, h * .65);
			for (let i = embersRef.current.length - 1; i >= 0; i--) {
				const p = embersRef.current[i];
				if (p.burst) {
					p.life = (p.life ?? 0) + dt;
					if (p.life >= (p.maxLife ?? .8)) {
						embersRef.current.splice(i, 1);
						continue;
					}
					p.vy += 260 * dt;
					p.x += p.vx * dt;
					p.y += p.vy * dt;
					const fade = 1 - p.life / (p.maxLife ?? .8);
					ctx.globalAlpha = fade;
					ctx.fillStyle = p.color ?? "#fde047";
					ctx.beginPath();
					ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
					ctx.fill();
				} else {
					p.x += (p.vx + Math.sin(t + p.twinkle) * 6) * dt;
					p.y += p.vy * dt;
					if (p.y < -8) {
						p.y = h + 6;
						p.x = Math.random() * w;
					}
					if (p.x < -8) p.x = w + 6;
					if (p.x > w + 8) p.x = -6;
					const pulse = .55 + Math.sin(t * 2.4 + p.twinkle) * .45;
					ctx.globalAlpha = p.alpha * pulse;
					ctx.fillStyle = isOro ? "#fde68a" : "#bae6fd";
					ctx.beginPath();
					ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
					ctx.fill();
				}
			}
			ctx.globalAlpha = 1;
			ctx.restore();
			rafId = window.requestAnimationFrame(frame);
		};
		rafId = window.requestAnimationFrame(frame);
		return () => {
			window.cancelAnimationFrame(rafId);
			ro.disconnect();
		};
	}, []);
	const isOro = currency === "oro";
	const promptText = phase === "SHUFFLING" ? "Sellando los 5 cofres…" : phase === "PICKING" ? `Elige 1 de los 5 cofres · ${treasureCount === 1 ? "1 tesoro oculto" : "2 tesoros ocultos"}` : phase === "OPENING" ? "Abriendo cerradura…" : phase === "REVEALED" && lastResult ? lastResult.won ? `¡${lastResult.label} encontrado!` : "Este cofre estaba vacío" : `Pulsa cualquier cofre o «Jugar» · ${treasureCount === 1 ? "1 tesoro oculto" : "2 tesoros ocultos"}`;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		ref: stageRef,
		className: `relative rounded-[26px] overflow-hidden select-none min-h-[360px] sm:min-h-[395px] flex flex-col justify-between p-4 sm:p-6 ${isOro ? "vault-chamber-oro" : "vault-chamber-creditos"}`,
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("canvas", {
				ref: canvasRef,
				className: "pointer-events-none absolute inset-0 w-full h-full",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "relative z-10 flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "inline-grid grid-cols-2 gap-1 rounded-xl bg-black/40 border border-white/[0.08] p-1",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						disabled: !canSwitchTreasureCount,
						onClick: () => onSelectTreasureCount(1),
						className: `px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer disabled:opacity-55 whitespace-nowrap ${treasureCount === 1 ? isOro ? "bg-amber-400/25 text-amber-200 border border-amber-300/45" : "bg-sky-400/25 text-sky-200 border border-sky-300/45" : "text-slate-400 hover:text-slate-200 border border-transparent"}`,
						children: "1 Tesoro · 9×"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("button", {
						type: "button",
						disabled: !canSwitchTreasureCount,
						onClick: () => onSelectTreasureCount(2),
						className: `px-3 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer disabled:opacity-55 whitespace-nowrap ${treasureCount === 2 ? isOro ? "bg-amber-400/25 text-amber-200 border border-amber-300/45" : "bg-sky-400/25 text-sky-200 border border-sky-300/45" : "text-slate-400 hover:text-slate-200 border border-transparent"}`,
						children: "2 Tesoros · 4×"
					})]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "text-xs font-medium text-slate-300/90",
					children: promptText
				})]
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "relative z-10 my-auto py-5 sm:py-7",
				children: /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "grid grid-cols-3 sm:grid-cols-5 gap-2.5 sm:gap-3.5 items-end justify-items-center max-w-[660px] mx-auto",
					children: chests.map((slot, idx) => {
						const isOpeningThis = phase === "OPENING" && openingIndex === idx;
						const visualState = slot.isOpen ? "open" : isOpeningThis ? "opening" : "closed";
						const isWinnerOpen = slot.isOpen && slot.tier !== "vacio";
						const isSelectedWin = slot.isSelected && isWinnerOpen;
						const isUnselectedReveal = slot.isOpen && !slot.isSelected;
						const isHovered = hoveredIdx === idx && canInteractChests && !slot.isOpen;
						return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
							type: "button",
							disabled: !canInteractChests,
							onClick: () => onChestPress(idx),
							onMouseEnter: () => setHoveredIdx(idx),
							onMouseLeave: () => setHoveredIdx((h) => h === idx ? null : h),
							"aria-label": `Cofre ${idx + 1}${slot.isOpen ? ` — ${slot.label}` : " — pulsar para abrir"}`,
							style: phase === "SHUFFLING" ? { animationDelay: `${idx * 55}ms` } : void 0,
							className: `group relative flex flex-col items-center justify-end w-full max-w-[116px] pt-2 pb-1 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 transition-transform duration-200 ${phase === "SHUFFLING" ? "animate-chest-drop" : ""} ${isOpeningThis ? "animate-chest-rumble z-20" : ""} ${canInteractChests && !slot.isOpen ? "cursor-pointer hover:-translate-y-2 hover:scale-[1.06] active:scale-95" : "cursor-default"} ${isUnselectedReveal ? "opacity-55 scale-[0.94]" : "opacity-100"} ${idx >= 3 ? "sm:col-span-1" : ""}`,
							children: [
								isSelectedWin && /* @__PURE__ */ import_jsx_runtime.jsx("span", { className: `pointer-events-none absolute inset-1 rounded-full border-2 animate-impact-ring ${slot.tier === "corona" ? "border-amber-300" : isOro ? "border-amber-400/80" : "border-sky-300/80"}` }),
								/* @__PURE__ */ import_jsx_runtime.jsx("span", { className: `pointer-events-none absolute bottom-5 w-16 h-4 rounded-full blur-md transition-opacity duration-200 ${isSelectedWin ? isOro ? "bg-amber-400/75 opacity-100" : "bg-sky-400/75 opacity-100" : isHovered || phase === "PICKING" ? isOro ? "bg-amber-400/40 opacity-85" : "bg-sky-400/40 opacity-85" : "opacity-0"}` }),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "relative w-[92px] h-[86px] sm:w-[112px] sm:h-[104px]",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(TreasureChestGraphic, {
										visualState,
										tier: slot.tier,
										currency,
										highlighted: isHovered || isSelectedWin || phase === "PICKING" && !slot.isOpen
									})
								}),
								/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "mt-1 h-5 flex items-center justify-center",
									children: slot.isOpen ? isWinnerOpen ? /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: `font-mono tabular-nums text-xs font-extrabold ${slot.isSelected ? getTierAccentClass(slot.tier) : "text-amber-200/80"}`,
										children: formatMult(slot.multiplier)
									}) : /* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "text-[11px] font-medium text-slate-500",
										children: "Vacío"
									}) : /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: `font-mono text-[11px] transition-colors ${isHovered ? isOro ? "text-amber-200 font-bold" : "text-sky-200 font-bold" : "text-slate-400/80"}`,
										children: ["#", idx + 1]
									})
								})
							]
						}, `${roundKey}-${idx}`);
					})
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "relative z-10 min-h-[60px] flex items-center justify-center",
				children: phase === "REVEALED" && lastResult ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: `animate-catch-banner w-full max-w-[440px] rounded-2xl px-4 py-2.5 backdrop-blur-md border flex items-center justify-between gap-3 ${lastResult.won ? lastResult.tier === "corona" ? "bg-black/65 border-amber-300/60 shadow-[0_10px_32px_rgba(245,158,11,0.3)]" : "bg-black/60 border-emerald-400/45 shadow-[0_10px_28px_rgba(16,185,129,0.22)]" : "bg-black/60 border-rose-400/30"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-3 min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "shrink-0 w-12 h-11 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(TreasureTierIcon, {
								tier: lastResult.tier,
								currency: lastResult.currency,
								className: "w-11 h-10"
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "font-display font-bold text-sm sm:text-base text-white truncate",
								children: lastResult.won ? `+${lastResult.label}` : "Cofre Vacío"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "text-xs text-slate-300 flex items-center gap-1.5",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
										className: `font-semibold ${getTierAccentClass(lastResult.tier)}`,
										children: ["Cofre #", lastResult.pickedIndex + 1]
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "opacity-40",
										children: "·"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "font-mono tabular-nums font-bold text-white",
										children: lastResult.won ? formatMult(lastResult.multiplier) : "0×"
									})
								]
							})]
						})]
					}), lastResult.won ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "shrink-0 text-right",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center justify-end gap-1.5 font-mono tabular-nums font-bold text-base sm:text-lg text-emerald-300",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["+", formatBet(lastResult.currency, lastResult.payout)] }), lastResult.currency === "oro" && /* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
								currency: lastResult.currency,
								size: 16
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-[10px] text-slate-400",
							children: lastResult.currency === "oro" ? "Oro" : "Créditos"
						})]
					}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "shrink-0 text-right text-xs font-medium text-rose-200/85",
						children: "Prueba otro cofre"
					})]
				}, lastResult.id) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "text-xs text-slate-400 text-center",
					children: phase === "PICKING" ? "Toca cualquier cofre (o pulsa las teclas 1–5) para abrirlo al instante" : "Cada ronda esconde tesoros aleatorios en 1 o 2 de los 5 cofres"
				})
			})
		]
	});
};
// src/components/ChestPanels.tsx
var ChestCompanionPanel = ({ currency, treasureCount, history, stats, onRefill, onReset, compact = false }) => {
	const [tab, setTab] = import_react.useState("tesoros");
	const isOro = currency === "oro";
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `rounded-3xl bg-black/50 backdrop-blur-xl border flex flex-col ${isOro ? "border-amber-400/20" : "border-sky-400/20"} ${compact ? "max-h-[72vh]" : "h-full"}`,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "p-2 border-b border-white/[0.07]",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-2 gap-1 rounded-2xl bg-white/[0.04] p-1",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setTab("tesoros"),
					className: `flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${tab === "tesoros" ? isOro ? "bg-gradient-to-b from-amber-300/20 to-amber-500/15 text-amber-200 border border-amber-300/30" : "bg-gradient-to-b from-sky-300/20 to-blue-500/15 text-sky-200 border border-sky-300/30" : "text-slate-400 hover:text-slate-200 border border-transparent"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(Gem, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Tesoros" })]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setTab("historial"),
					className: `flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${tab === "historial" ? isOro ? "bg-gradient-to-b from-amber-300/20 to-amber-500/15 text-amber-200 border border-amber-300/30" : "bg-gradient-to-b from-sky-300/20 to-blue-500/15 text-sky-200 border border-sky-300/30" : "text-slate-400 hover:text-slate-200 border border-transparent"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(History, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Historial" })]
				})]
			})
		}), tab === "tesoros" ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex-1 overflow-y-auto px-3 py-3 space-y-2",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "px-1.5 pb-1 flex items-center justify-between text-[11px] text-slate-400",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Premios de la bóveda" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "font-mono tabular-nums text-slate-300",
						children: treasureCount === 1 ? "1 tesoro / 5 cofres" : "2 tesoros / 5 cofres"
					})]
				}),
				CHEST_PRIZE_TIERS.map((prize) => {
					const activeMult = chestRangeFor(prize, treasureCount, currency);
					const altMult = chestRangeFor(prize, treasureCount === 1 ? 2 : 1, currency);
					return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-2xl px-3 py-2.5 bg-white/[0.035] border border-white/[0.07] flex items-center justify-between gap-2.5",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2.5 min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "shrink-0 w-12 h-11 rounded-xl bg-black/45 flex items-center justify-center",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(TreasureTierIcon, {
									tier: prize.tier,
									currency,
									className: "w-11 h-10"
								})
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-xs font-semibold text-white truncate",
									children: prize.tier === "monedas" ? currency === "oro" ? "Monedas de Oro" : "Créditos Zafiro" : prize.name
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "text-[11px] text-slate-400 flex items-center gap-1.5",
									children: [
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: `font-medium ${prize.colorClass}`,
											children: prize.rarityLabel
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "opacity-40",
											children: "·"
										}),
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "truncate",
											children: treasureCount === 1 ? `2T: ${altMult}` : `1T: ${altMult}`
										})
									]
								})]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "shrink-0 text-right",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "font-mono tabular-nums text-sm font-extrabold text-amber-200",
								children: activeMult
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-[10px] text-slate-400",
								children: "Premio"
							})]
						})]
					}, prize.tier);
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "rounded-2xl px-3 py-2.5 bg-rose-950/20 border border-rose-400/15 flex items-center justify-between gap-2.5",
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "shrink-0 w-12 h-11 rounded-xl bg-black/45 flex items-center justify-center",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(TreasureTierIcon, {
								tier: "vacio",
								currency,
								className: "w-11 h-10"
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-xs font-semibold text-rose-200",
								children: "Cofre Vacío"
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "text-[11px] text-slate-400 truncate",
								children: [treasureCount === 1 ? "4 de 5 cofres" : "3 de 5 cofres", " · Sin premio"]
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "font-mono tabular-nums text-xs font-bold text-rose-300 shrink-0",
						children: "0×"
					})]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "pt-2 px-1.5 flex items-center justify-between text-[11px] text-slate-400 border-t border-white/[0.06]",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Racha actual · Mejor racha" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
						className: "font-mono tabular-nums text-slate-200",
						children: [
							stats.currentStreak,
							" · ",
							stats.bestStreak
						]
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
							children: "Rondas"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "font-mono tabular-nums text-sm font-bold text-white mt-0.5",
							children: stats.totalRounds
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
							children: stats.biggestMultiplier > 0 ? formatMult(stats.biggestMultiplier) : "—"
						})] })
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "flex-1 overflow-y-auto px-3 py-3 space-y-1.5",
					children: history.length === 0 ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "py-12 text-center text-xs text-slate-400",
						children: [
							"Aún no has abierto ningún cofre.",
							/* @__PURE__ */ import_jsx_runtime.jsx("br", {}),
							"Tus aperturas aparecerán aquí."
						]
					}) : history.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-xl px-2.5 py-2 bg-white/[0.03] border border-white/[0.06] flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "shrink-0 w-9 h-8 rounded-lg bg-black/45 flex items-center justify-center",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(TreasureTierIcon, {
									tier: item.tier,
									currency: item.currency,
									className: "w-8 h-8"
								})
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-xs font-semibold text-white truncate",
									children: item.label
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "text-[10px] text-slate-400 font-mono tabular-nums",
									children: [
										"Cofre #",
										item.pickedIndex + 1,
										" ·",
										" ",
										/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: getTierAccentClass(item.tier),
											children: item.won ? formatMult(item.multiplier) : "0×"
										})
									]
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
					}, item.id))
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
var ChestRulesModal = ({ open, currency, onClose }) => {
	if (!open) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md",
		onClick: onClose,
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Cómo se juega a Cofres",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "w-full max-w-lg max-h-[88vh] overflow-y-auto rounded-3xl bg-[#140f0b] border border-amber-300/25 shadow-2xl p-5 sm:p-6 text-slate-100",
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
								children: "1. Elige 1 o 2 tesoros ocultos:"
							}),
							" En cada ronda se sellan ",
							/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
								className: "text-white",
								children: "5 cofres"
							}),
							". Con",
							" ",
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono text-amber-200",
								children: "2 Tesoros"
							}),
							" hay más probabilidades de acertar (hasta ",
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono text-amber-200",
								children: "4×"
							}),
							"); con",
							" ",
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono text-amber-200",
								children: "1 Tesoro"
							}),
							" el riesgo sube y el premio llega hasta ",
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono text-amber-200",
								children: "9×"
							}),
							"."
						] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [
							/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
								className: "text-white",
								children: "2. Presiona un cofre para abrirlo:"
							}),
							" Pulsa",
							" ",
							/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
								className: "text-white",
								children: "Jugar"
							}),
							" o haz clic directamente sobre cualquiera de los 5 cofres (o usa las teclas ",
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono text-white",
								children: "1–5"
							}),
							"). Al abrirlo, el resto de cofres también se revelan para mostrar dónde estaba el tesoro:"
						] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-2 pt-0.5",
							children: [CHEST_PRIZE_TIERS.map((prize) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-2xl bg-white/[0.04] border border-white/[0.08] px-2.5 py-2 flex items-center gap-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "shrink-0 w-12 h-11 rounded-xl bg-black/55 flex items-center justify-center",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(TreasureTierIcon, {
										tier: prize.tier,
										currency,
										className: "w-11 h-10"
									})
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-xs font-semibold text-white truncate",
										children: prize.tier === "monedas" ? currency === "oro" ? "Monedas de Oro" : "Créditos Zafiro" : prize.name
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "text-[11px] font-mono tabular-nums text-amber-200 mt-0.5",
										children: [
											"2T: ",
											chestRangeFor(prize, 2, currency),
											" · 1T: ",
											chestRangeFor(prize, 1, currency)
										]
									})]
								})]
							}, prize.tier)), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-2xl bg-rose-950/25 border border-rose-400/20 px-2.5 py-2 flex items-center gap-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "shrink-0 w-12 h-11 rounded-xl bg-black/55 flex items-center justify-center",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(TreasureTierIcon, {
										tier: "vacio",
										currency,
										className: "w-11 h-10"
									})
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-xs font-semibold text-rose-200",
										children: "Cofre Vacío"
									}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-[11px] font-mono tabular-nums text-rose-300/90 mt-0.5",
										children: "Sin premio · 0×"
									})]
								})]
							})]
						}),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", {
							className: "pt-1",
							children: [
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-white",
									children: "3. Modo Automático:"
								}),
								" En la pestaña",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-white",
									children: "Automático"
								}),
								" puedes abrir",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-mono text-white",
									children: "10×, 20× o 30×"
								}),
								" cofres consecutivos con velocidad ",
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
					children: "¡Entendido, a abrir cofres!"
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
export function CofresGame(props: CofresGameProps) {
	const [persisted, setPersisted] = import_react.useState(() => normalizeBet(loadPersistedChestState()));
	const [phase, setPhase] = import_react.useState("IDLE");
	const [roundKey, setRoundKey] = import_react.useState(1);
	const [chests, setChests] = import_react.useState(() => createIdleChests());
	const [openingIndex, setOpeningIndex] = import_react.useState(null);
	const [lastResult, setLastResult] = import_react.useState(null);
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
	const stateRef = import_react.useRef(persisted);
	const phaseRef = import_react.useRef(phase);
	const chestsRef = import_react.useRef(chests);
	const activeRoundBetRef = import_react.useRef(null);
	const latestRef = import_react.useRef(props);
	latestRef.current = props;
	const pendingRoundRef = import_react.useRef(false);
	const autoActiveRef = import_react.useRef(autoActive);
	const autoRemainingRef = import_react.useRef(autoRemaining);
	const timersRef = import_react.useRef([]);
	const scheduleTimer = import_react.useCallback((fn, ms) => {
		const id = window.setTimeout(() => {
			timersRef.current = timersRef.current.filter((t) => t !== id);
			fn();
		}, ms);
		timersRef.current.push(id);
		return id;
	}, []);
	const clearAllTimers = import_react.useCallback(() => {
		timersRef.current.forEach((id) => window.clearTimeout(id));
		timersRef.current = [];
	}, []);
	import_react.useEffect(() => {
		stateRef.current = persisted;
		savePersistedChestState(persisted);
		chestSound.setEnabled(persisted.soundEnabled);
	}, [persisted]);
	import_react.useEffect(() => {
		phaseRef.current = phase;
	}, [phase]);
	import_react.useEffect(() => {
		chestsRef.current = chests;
	}, [chests]);
	import_react.useEffect(() => {
		autoActiveRef.current = autoActive;
	}, [autoActive]);
	import_react.useEffect(() => {
		autoRemainingRef.current = autoRemaining;
	}, [autoRemaining]);
	import_react.useEffect(() => {
		return () => clearAllTimers();
	}, [clearAllTimers]);
	const stopAutoPlay = import_react.useCallback(() => {
		setAutoActive(false);
		setAutoRemaining(0);
		autoActiveRef.current = false;
		autoRemainingRef.current = 0;
	}, []);
	const runAutoNextRef = import_react.useRef(() => {});
	/**
	* Opens a chosen chest (0..4) with suspense rumble, lid burst reveal,
	* payout resolution, and secondary reveal of the other 4 chests.
	*/
	const openChestAtIndex = import_react.useCallback((idx, roundSlots, roundMeta) => {
		const slotsRaw = roundSlots ?? chestsRef.current;
		const meta = roundMeta ?? activeRoundBetRef.current;
		if (!meta || idx < 0 || idx >= slotsRaw.length) return;
		const slots = gateChestRound(slotsRaw, meta.currency, idx);
		const spd = stateRef.current.speed;
		setOpeningIndex(idx);
		setPhase("OPENING");
		phaseRef.current = "OPENING";
		chestSound.playChestUnlock();
		const rumbleMs = Math.round(420 / spd);
		scheduleTimer(() => {
			const pickedSlot = {
				...slots[idx],
				isOpen: true,
				isSelected: true
			};
			const afterPick = slots.map((s, i) => i === idx ? pickedSlot : s);
			setChests(afterPick);
			chestsRef.current = afterPick;
			setOpeningIndex(null);
			setPhase("REVEALED");
			phaseRef.current = "REVEALED";
			const record = createHistoryRecord({
				currency: meta.currency,
				treasureCount: meta.treasureCount,
				bet: meta.bet,
				slot: pickedSlot
			});
			setLastResult(record);
			activeRoundBetRef.current = null;
			const isCoins = record.currency === "oro";
			latestRef.current
				.onSettleRound({
					roundId: meta.roundId,
					betKind: isCoins ? "coins" : "cash",
					stakeAmount: record.bet,
					outcome: record.won ? "won" : "lost",
					multiplierBps: Math.round(record.multiplier * 100),
					payoutAmount: record.payout,
					coinReward: 0,
					summary: record.won ? `Cofres · ${record.label} · ${record.multiplier}×` : "Cofres · cofre vacío"
				})
				.catch(() => undefined);
			setPersisted((prev) => {
				const nextStreak = record.won ? prev.stats.currentStreak + 1 : 0;
				return {
					...prev,
					history: [record, ...prev.history].slice(0, 40),
					stats: {
						totalRounds: prev.stats.totalRounds + 1,
						totalWins: prev.stats.totalWins + (record.won ? 1 : 0),
						biggestMultiplier: Math.max(prev.stats.biggestMultiplier, record.multiplier),
						biggestPayout: Math.max(prev.stats.biggestPayout, record.payout),
						currentStreak: nextStreak,
						bestStreak: Math.max(prev.stats.bestStreak, nextStreak),
						totalWagered: prev.stats.totalWagered + record.bet,
						totalWon: prev.stats.totalWon + record.payout
					}
				};
			});
			if (record.won && record.tier !== "vacio") {
				chestSound.playTreasureReveal(record.tier);
				const intensity = record.tier === "corona" ? "jackpot" : record.tier === "gemas" ? "big" : "small";
				setBurst((b) => ({
					key: b.key + 1,
					intensity
				}));
			} else chestSound.playEmptyChest();
			scheduleTimer(() => {
				setChests((curr) => curr.map((s) => s.isOpen ? s : {
					...s,
					isOpen: true
				}));
				if (autoActiveRef.current) {
					const nextRem = autoRemainingRef.current - 1;
					setAutoRemaining(nextRem);
					autoRemainingRef.current = nextRem;
					if (nextRem <= 0) stopAutoPlay();
					else scheduleTimer(() => {
						if (autoActiveRef.current) runAutoNextRef.current();
					}, Math.round((record.won ? 680 : 250) / stateRef.current.speed));
				}
			}, Math.round(280 / spd));
		}, rumbleMs);
	}, [scheduleTimer, stopAutoPlay]);
	/**
	* Starts a fresh round: deducts bet, shuffles 5 sealed chests with 1 or 2 hidden treasures.
	* Optionally immediately opens a chest index (for direct chest-press or Auto-Play).
	*/
	const startNewRound = import_react.useCallback((directPickIndex) => {
		if (phaseRef.current === "SHUFFLING" || phaseRef.current === "OPENING" || pendingRoundRef.current) return false;
		const cur = stateRef.current;
		const balance = cur.currency === "oro" ? latestRef.current.user.coins : latestRef.current.user.balance;
		if (balance < cur.bet) {
			stopAutoPlay();
			return false;
		}
		pendingRoundRef.current = true;
		latestRef.current
			.onStartRound({ betKind: cur.currency === "oro" ? "coins" : "cash", stakeAmount: cur.bet, summary: "Cofres · ronda" })
			.then((roundId) => {
				pendingRoundRef.current = false;
				if (!roundId) {
					stopAutoPlay();
					return;
				}
				const meta = {
					bet: cur.bet,
					currency: cur.currency,
					treasureCount: cur.treasureCount,
					roundId
				};
				activeRoundBetRef.current = meta;
		const nextSlots = generateChestRound(cur.treasureCount, cur.currency);
		setChests(nextSlots);
		chestsRef.current = nextSlots;
		setLastResult(null);
		setOpeningIndex(null);
		if (typeof directPickIndex === "number" && !autoActiveRef.current) {
			openChestAtIndex(directPickIndex, nextSlots, meta);
			return true;
		}
		setRoundKey((k) => k + 1);
		setPhase("SHUFFLING");
		phaseRef.current = "SHUFFLING";
		chestSound.playVaultShuffle();
		const shuffleMs = Math.round(360 / cur.speed);
		scheduleTimer(() => {
			if (typeof directPickIndex === "number") openChestAtIndex(directPickIndex, nextSlots, meta);
			else {
				setPhase("PICKING");
				phaseRef.current = "PICKING";
			}
		}, shuffleMs);
		})
			.catch((err) => {
				pendingRoundRef.current = false;
				stopAutoPlay();
				latestRef.current.onToast(err instanceof Error ? err.message : "No se pudo iniciar la jugada.");
			});
		return true;
	}, [
		openChestAtIndex,
		scheduleTimer,
		stopAutoPlay
	]);
	import_react.useEffect(() => {
		runAutoNextRef.current = () => {
			const idx = pickRandomChestIndex();
			if (!startNewRound(idx)) stopAutoPlay();
		};
	}, [startNewRound, stopAutoPlay]);
	const handleChestPress = import_react.useCallback((index) => {
		if (autoActiveRef.current) return;
		if (phaseRef.current === "SHUFFLING" || phaseRef.current === "OPENING") return;
		if (phaseRef.current === "PICKING") openChestAtIndex(index);
		else startNewRound(index);
	}, [openChestAtIndex, startNewRound]);
	const startAutoPlay = () => {
		if (phase === "SHUFFLING" || phase === "OPENING" || phase === "PICKING" || currentBalance < persisted.bet) return;
		chestSound.playSelect(660);
		setAutoActive(true);
		setAutoRemaining(autoTarget);
		autoActiveRef.current = true;
		autoRemainingRef.current = autoTarget;
		runAutoNextRef.current();
	};
	const handleCurrencyChange = (next) => {
		if (isRoundLocked || autoActive || persisted.currency === next) return;
		chestSound.playSelect(next === "oro" ? 560 : 680);
		setPersisted((prev) => normalizeBet({
			...prev,
			currency: next
		}));
	};
	const handleTreasureCountChange = (count) => {
		if (isRoundLocked || autoActive || persisted.treasureCount === count) return;
		chestSound.playSelect(count === 1 ? 700 : 580);
		setPersisted((prev) => ({
			...prev,
			treasureCount: count
		}));
	};
	const handleBetChange = (bet) => {
		if (isRoundLocked || autoActive) return;
		chestSound.playSelect(540 + bet * 1.6);
		setPersisted((prev) => ({
			...prev,
			bet
		}));
	};
	const handleSpeedChange = (speed) => {
		chestSound.playSelect(620 + speed * 80);
		setPersisted((prev) => ({
			...prev,
			speed
		}));
	};
	const handleRefill = () => {
		latestRef.current.onGoWallet();
	};
	const handleReset = () => {
		clearAllTimers();
		stopAutoPlay();
		activeRoundBetRef.current = null;
		setPhase("IDLE");
		phaseRef.current = "IDLE";
		setOpeningIndex(null);
		setLastResult(null);
		setChests(createIdleChests());
		setPersisted((prev) => ({ ...prev, history: [], stats: { ...DEFAULT_CHEST_STATS } }));
		chestSound.playSelect(460);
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
			if (e.key >= "1" && e.key <= "5") {
				const idx = Number(e.key) - 1;
				handleChestPress(idx);
				return;
			}
			if (e.code === "Space" && tag !== "BUTTON") {
				e.preventDefault();
				if (autoActiveRef.current) stopAutoPlay();
				else if (phaseRef.current === "PICKING") openChestAtIndex(pickRandomChestIndex());
				else startNewRound();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		rulesOpen,
		drawerOpen,
		handleChestPress,
		openChestAtIndex,
		startNewRound,
		stopAutoPlay
	]);
	const isOro = persisted.currency === "oro";
	const currentBalance = persisted.currency === "oro" ? props.user.coins : props.user.balance;
	const canAfford = currentBalance >= persisted.bet;
	const isRoundLocked = phase === "SHUFFLING" || phase === "PICKING" || phase === "OPENING";
	const canInteractChests = !autoActive && phase !== "SHUFFLING" && phase !== "OPENING" && (phase === "PICKING" || canAfford);
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `min-h-screen text-slate-100 transition-colors duration-500 ${isOro ? "vault-bg-oro" : "vault-bg-creditos"}`,
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("style", { children: COFRES_CSS }),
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
						}), /* @__PURE__ */ import_jsx_runtime.jsx(VaultBrandIcon, { className: "w-9 h-9 sm:w-10 sm:h-10 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("h1", {
							className: "font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white truncate",
							children: "Cofres"
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setDrawerOpen(true),
								className: "lg:hidden inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] border border-white/10 text-xs font-semibold text-slate-200 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(Gem, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Tesoros" })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => {
									chestSound.playSelect(640);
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
										disabled: isRoundLocked || autoActive,
										onClick: () => handleCurrencyChange("oro"),
										className: `flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer disabled:opacity-60 ${isOro ? "bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 text-slate-950 shadow-[0_2px_12px_rgba(245,158,11,0.35)]" : "text-slate-300 hover:text-white"}`,
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
											currency: "oro",
											size: 16
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Oro" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										disabled: isRoundLocked || autoActive,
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
							/* @__PURE__ */ import_jsx_runtime.jsx(ChestVaultStage, {
								currency: persisted.currency,
								treasureCount: persisted.treasureCount,
								phase,
								roundKey,
								chests,
								openingIndex,
								lastResult,
								canInteractChests,
								canSwitchTreasureCount: !isRoundLocked && !autoActive,
								onSelectTreasureCount: handleTreasureCountChange,
								onChestPress: handleChestPress
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: `rounded-3xl bg-black/55 backdrop-blur-xl border p-4 space-y-4 ${isOro ? "border-amber-400/20" : "border-sky-400/20"}`,
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "inline-grid grid-cols-2 gap-1 rounded-xl bg-white/[0.05] p-1 sm:w-[210px]",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "button",
												disabled: autoActive,
												onClick: () => {
													chestSound.playSelect(580);
													setConsoleTab("manual");
												},
												className: `flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 ${consoleTab === "manual" ? "bg-white/[0.12] text-white" : "text-slate-400 hover:text-slate-200"}`,
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Manual" })]
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "button",
												disabled: phase === "PICKING",
												onClick: () => {
													chestSound.playSelect(640);
													setConsoleTab("auto");
												},
												className: `flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 ${consoleTab === "auto" ? "bg-white/[0.12] text-white" : "text-slate-400 hover:text-slate-200"}`,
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
														disabled: isRoundLocked || autoActive,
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
												children: "Aperturas automáticas"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "grid grid-cols-3 gap-1.5",
												children: AUTO_COUNTS.map((count) => {
													return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
														type: "button",
														disabled: autoActive,
														onClick: () => {
															chestSound.playSelect(590);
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
									!canAfford && !autoActive && phase !== "PICKING" ? /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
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
										disabled: isRoundLocked,
										onClick: startAutoPlay,
										className: `w-full h-13 rounded-2xl font-display font-extrabold text-base text-slate-950 transition active:scale-[0.99] disabled:opacity-60 flex items-center justify-center gap-2.5 cursor-pointer ${isOro ? "bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:brightness-105 shadow-[0_8px_28px_rgba(245,158,11,0.35)]" : "bg-gradient-to-b from-sky-300 via-sky-400 to-blue-500 hover:brightness-105 shadow-[0_8px_28px_rgba(56,189,248,0.35)]"}`,
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx(Repeat, { className: "w-4 h-4" }),
											/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
												"Iniciar automático (",
												autoTarget,
												"× · ",
												formatBet(persisted.currency, persisted.bet),
												")"
											] }),
											persisted.currency === "oro" && /* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
												currency: persisted.currency,
												size: 18
											})
										]
									}) : phase === "PICKING" ? /* @__PURE__ */ import_jsx_runtime.jsx("button", {
										type: "button",
										onClick: () => openChestAtIndex(pickRandomChestIndex()),
										className: `w-full h-13 rounded-2xl font-display font-extrabold text-base text-slate-950 transition active:scale-[0.99] flex items-center justify-center gap-2.5 cursor-pointer ${isOro ? "bg-gradient-to-b from-amber-200 via-amber-300 to-amber-400 hover:brightness-105 shadow-[0_8px_28px_rgba(245,158,11,0.38)]" : "bg-gradient-to-b from-sky-200 via-sky-300 to-blue-400 hover:brightness-105 shadow-[0_8px_28px_rgba(56,189,248,0.38)]"}`,
										children: /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Elige un cofre arriba · o abrir al azar" })
									}) : /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										disabled: phase === "SHUFFLING" || phase === "OPENING",
										onClick: () => startNewRound(),
										className: `w-full h-13 rounded-2xl font-display font-extrabold text-base text-slate-950 transition active:scale-[0.99] disabled:opacity-65 flex items-center justify-center gap-2.5 cursor-pointer ${isOro ? "bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:brightness-105 shadow-[0_8px_30px_rgba(245,158,11,0.38)]" : "bg-gradient-to-b from-sky-300 via-sky-400 to-blue-500 hover:brightness-105 shadow-[0_8px_30px_rgba(56,189,248,0.38)]"}`,
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: phase === "SHUFFLING" ? "Sellando cofres…" : phase === "OPENING" ? "Abriendo cofre…" : `Jugar · ${formatBet(persisted.currency, persisted.bet)}` }), persisted.currency === "oro" && phase !== "SHUFFLING" && phase !== "OPENING" && /* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
											currency: persisted.currency,
											size: 18
										})]
									})
								]
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("aside", {
						className: "hidden lg:block lg:h-[640px]",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(ChestCompanionPanel, {
							currency: persisted.currency,
							treasureCount: persisted.treasureCount,
							history: persisted.history,
							stats: persisted.stats,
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
					}), /* @__PURE__ */ import_jsx_runtime.jsx(ChestCompanionPanel, {
						currency: persisted.currency,
						treasureCount: persisted.treasureCount,
						history: persisted.history,
						stats: persisted.stats,
						onRefill: handleRefill,
						onReset: handleReset,
						compact: true
					})]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(ChestRulesModal, {
				open: rulesOpen,
				currency: persisted.currency,
				onClose: () => setRulesOpen(false)
			})
		]
	});
}
// src/main.tsx
