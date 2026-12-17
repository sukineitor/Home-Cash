// @ts-nocheck
// Pesca Dorada: diseño de referencia integrado en Home Cash.
// La lógica visual (escena en canvas, consola y colección) viene del diseño; la
// economía (saldos, apuestas y pagos) la maneja Home Cash con las mismas rutas que el resto de minijuegos.
import { winRateFor } from '../../utils/odds';
import * as import_react from 'react';
import * as import_jsx_runtime from 'react/jsx-runtime';
import { createLucideIcon } from 'lucide-react';
import { formatCreditsLabel } from '../../utils/storage';

export interface PescaDoradaProps {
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

export const PESCA_CSS = `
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

@media (prefers-reduced-motion: reduce) {
  .animate-impact-ring, .animate-result-pop, .animate-coin-float, .animate-sheen-glide, .animate-catch-banner {
    animation: none !important;
  }
}

`;

var BookOpen = createLucideIcon("book-open", [["path", {
	d: "M12 7v14",
	key: "1akyts"
}], ["path", {
	d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
	key: "ruj8y"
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
// src/utils/fishingEngine.ts
var FISHING_STORAGE_KEY = "pesca_dorada_lujo_v1";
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
var DEFAULT_BALANCES = {
	oro: 6830,
	creditos: 2500
};
export var FISH_SPECIES = [
	{
		id: "sardina",
		name: "Sardina Plateada",
		habitat: "Aguas Superficiales",
		rarity: "comun",
		rarityLabel: "Común",
		multiplier: 1.0,
		weight: 23,
		minDepth: .24,
		maxDepth: .42,
		swimSpeed: 1.15,
		size: 24,
		accentHex: "#93c5fd",
		description: "Veloz y brillante, nada en bancos cerca de la superficie."
	},
	{
		id: "payaso",
		name: "Pez Payaso",
		habitat: "Arrecife Coralino",
		rarity: "comun",
		rarityLabel: "Común",
		multiplier: 1.3,
		weight: 12.5,
		minDepth: .34,
		maxDepth: .56,
		swimSpeed: .92,
		size: 27,
		accentHex: "#fb923c",
		description: "Juguetón y ágil entre corales de tonos cálidos."
	},
	{
		id: "cirujano",
		name: "Cirujano Azul",
		habitat: "Laguna Soleada",
		rarity: "poco_comun",
		rarityLabel: "Poco común",
		multiplier: 1.8,
		weight: 6.8,
		minDepth: .3,
		maxDepth: .62,
		swimSpeed: 1.05,
		size: 31,
		accentHex: "#38bdf8",
		description: "Cuerpo azul zafiro con cola y aleta dorada inconfundibles."
	},
	{
		id: "angel",
		name: "Pez Ángel Dorado",
		habitat: "Jardín de Kelp",
		rarity: "raro",
		rarityLabel: "Raro",
		multiplier: 2.9,
		weight: 3.6,
		minDepth: .42,
		maxDepth: .7,
		swimSpeed: .84,
		size: 33,
		accentHex: "#facc15",
		description: "Elegantes aletas largas con franjas doradas y obsidiana."
	},
	{
		id: "globo",
		name: "Pez Globo Coral",
		habitat: "Gruta Turquesa",
		rarity: "raro",
		rarityLabel: "Raro",
		multiplier: 4.2,
		weight: 2,
		minDepth: .48,
		maxDepth: .74,
		swimSpeed: .72,
		size: 32,
		accentHex: "#2dd4bf",
		description: "Se infla al morder el anzuelo para intentar escapar."
	},
	{
		id: "espada",
		name: "Pez Espada Eléctrico",
		habitat: "Corriente Abisal",
		rarity: "epico",
		rarityLabel: "Épico",
		multiplier: 6.6,
		weight: 1.2,
		minDepth: .5,
		maxDepth: .76,
		swimSpeed: 1.48,
		size: 42,
		accentHex: "#67e8f9",
		description: "Cazador veloz con aleta dorsal luminosa de alta tensión."
	},
	{
		id: "tiburon_oro",
		name: "Tiburón de Oro",
		habitat: "Fosa Real",
		rarity: "legendario",
		rarityLabel: "Legendario",
		multiplier: 12.5,
		weight: .65,
		minDepth: .58,
		maxDepth: .82,
		swimSpeed: 1.28,
		size: 48,
		accentHex: "#fbbf24",
		description: "Depredador dorado de escamas metálicas y gran recompensa."
	},
	{
		id: "koi_mitico",
		name: "Koi Imperial Mítico",
		habitat: "Santuario Sumergido",
		rarity: "mitico",
		rarityLabel: "Mítico",
		multiplier: 20.8,
		weight: .25,
		minDepth: .42,
		maxDepth: .72,
		swimSpeed: .96,
		size: 44,
		accentHex: "#fde047",
		description: "Espíritu marino envuelto en destellos de oro puro."
	}
];
var SPECIES_MAP = FISH_SPECIES.reduce((acc, sp) => {
	acc[sp.id] = sp;
	return acc;
}, {});
var DEFAULT_DISCOVERED = {
	sardina: 0,
	payaso: 0,
	cirujano: 0,
	angel: 0,
	globo: 0,
	espada: 0,
	tiburon_oro: 0,
	koi_mitico: 0
};
var DEFAULT_FISHING_STATS = {
	totalCasts: 0,
	totalCatches: 0,
	biggestMultiplier: 0,
	biggestPayout: 0,
	totalWagered: 0,
	totalWon: 0,
	currentStreak: 0,
	bestStreak: 0
};
var DEFAULT_FISHING_STATE = {
	balances: { ...DEFAULT_BALANCES },
	currency: "oro",
	bet: 25,
	speed: 1,
	soundEnabled: true,
	discovered: { ...DEFAULT_DISCOVERED },
	history: [],
	stats: { ...DEFAULT_FISHING_STATS }
};
function rollFishingOutcome(currency) {
	// Primero se decide si hay premio (oro: alta probabilidad; créditos: 40%); si no, sale la bota.
	const unit = () => {
		if (typeof window !== "undefined" && window.crypto?.getRandomValues) {
			const arr = /* @__PURE__ */ new Uint32Array(1);
			window.crypto.getRandomValues(arr);
			return arr[0] / 4294967296;
		}
		return Math.random();
	};
	if (unit() >= winRateFor(currency)) return "bota";
	const totalWeight = FISH_SPECIES.reduce((sum, sp) => sum + sp.weight, 0);
	let cursor = unit() * totalWeight;
	for (const sp of FISH_SPECIES) {
		if (cursor < sp.weight) return sp.id;
		cursor -= sp.weight;
	}
	return "sardina";
}
function createCatchRecord(params) {
	if (params.outcomeId === "bota") return {
		id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
		timestamp: Date.now(),
		currency: params.currency,
		bet: params.bet,
		outcomeId: "bota",
		speciesName: "Bota Vieja",
		rarity: "fallo",
		won: false,
		multiplier: 0,
		payout: 0,
		isNewDiscovery: false
	};
	const sp = SPECIES_MAP[params.outcomeId];
	// Oro paga unidades enteras. Créditos paga Cr enteros (10 unidades), redondeando a favor de la casa.
	const rawPayout = params.bet * sp.multiplier;
	const payout = params.currency === "oro" ? Math.round(rawPayout) : Math.floor(rawPayout / 10) * 10;
	const isNewDiscovery = (params.discovered[sp.id] ?? 0) === 0;
	return {
		id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
		timestamp: Date.now(),
		currency: params.currency,
		bet: params.bet,
		outcomeId: sp.id,
		speciesName: sp.name,
		rarity: sp.rarity,
		won: true,
		multiplier: sp.multiplier,
		payout,
		isNewDiscovery
	};
}
function getRarityColorClass(rarity) {
	switch (rarity) {
		case "mitico": return "text-yellow-200";
		case "legendario": return "text-amber-300";
		case "epico": return "text-cyan-300";
		case "raro": return "text-teal-300";
		case "poco_comun": return "text-sky-300";
		case "comun": return "text-emerald-300";
		default: return "text-rose-300/90";
	}
}
function loadPersistedFishingState() {
	if (typeof window === "undefined") return DEFAULT_FISHING_STATE;
	try {
		const raw = window.localStorage.getItem(FISHING_STORAGE_KEY);
		if (!raw) return DEFAULT_FISHING_STATE;
		const parsed = JSON.parse(raw);
		const oro = typeof parsed.balances?.oro === "number" && Number.isFinite(parsed.balances.oro) ? Math.max(0, Math.floor(parsed.balances.oro)) : DEFAULT_BALANCES.oro;
		const creditos = typeof parsed.balances?.creditos === "number" && Number.isFinite(parsed.balances.creditos) ? Math.max(0, Math.floor(parsed.balances.creditos)) : DEFAULT_BALANCES.creditos;
		const currency = parsed.currency === "creditos" ? "creditos" : "oro";
		const speed = parsed.speed === 1.5 || parsed.speed === 2 ? parsed.speed : 1;
		const bet = typeof parsed.bet === "number" && BET_OPTIONS.includes(parsed.bet) ? parsed.bet : 25;
		return {
			balances: {
				oro,
				creditos
			},
			currency,
			bet,
			speed,
			soundEnabled: parsed.soundEnabled !== false,
			discovered: {
				...DEFAULT_DISCOVERED,
				...parsed.discovered ?? {}
			},
			history: Array.isArray(parsed.history) ? parsed.history.slice(0, 40) : [],
			stats: {
				...DEFAULT_FISHING_STATS,
				...parsed.stats ?? {}
			}
		};
	} catch {
		return DEFAULT_FISHING_STATE;
	}
}
function savePersistedFishingState(state) {
	if (typeof window === "undefined") return;
	try {
		window.localStorage.setItem(FISHING_STORAGE_KEY, JSON.stringify(state));
	} catch {}
}
function formatAmount(val) {
	return Math.floor(val).toLocaleString("es-ES");
}
function formatMult(mult) {
	return Number.isInteger(mult) ? `${mult}×` : `${mult.toFixed(1)}×`;
}
// src/utils/fishingSound.ts
/**
* Web Audio API sound synthesizer for Pesca Dorada:
* line cast whoosh + water splash, underwater bubbles, bite alert,
* mechanical fishing reel clicks, water breach, and rarity-scaled catch melodies.
*/
var FishingSoundEngine = class {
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
	playSelect(pitch = 600) {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "triangle";
		osc.frequency.setValueAtTime(pitch, now);
		osc.frequency.exponentialRampToValueAtTime(pitch * 1.25, now + .045);
		gain.gain.setValueAtTime(.055, now);
		gain.gain.exponentialRampToValueAtTime(.001, now + .06);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start(now);
		osc.stop(now + .065);
	}
	/** Line cast whip + water plop splash */
	playCastSplash() {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		const plop = ctx.createOscillator();
		const plopGain = ctx.createGain();
		plop.type = "sine";
		plop.frequency.setValueAtTime(620, now + .08);
		plop.frequency.exponentialRampToValueAtTime(190, now + .16);
		plop.frequency.exponentialRampToValueAtTime(420, now + .24);
		plopGain.gain.setValueAtTime(.001, now + .07);
		plopGain.gain.linearRampToValueAtTime(.09, now + .1);
		plopGain.gain.exponentialRampToValueAtTime(.001, now + .26);
		plop.connect(plopGain);
		plopGain.connect(ctx.destination);
		plop.start(now + .07);
		plop.stop(now + .28);
		const bufferSize = Math.floor(ctx.sampleRate * .16);
		const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
		const data = buffer.getChannelData(0);
		for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
		const noise = ctx.createBufferSource();
		noise.buffer = buffer;
		const filter = ctx.createBiquadFilter();
		filter.type = "bandpass";
		filter.frequency.setValueAtTime(1200, now + .08);
		filter.Q.setValueAtTime(1.4, now + .08);
		const nGain = ctx.createGain();
		nGain.gain.setValueAtTime(.07, now + .08);
		nGain.gain.exponentialRampToValueAtTime(.001, now + .24);
		noise.connect(filter);
		filter.connect(nGain);
		nGain.connect(ctx.destination);
		noise.start(now + .08);
	}
	/** Crisp double tug alert when a fish locks onto the hook */
	playBiteAlert() {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		[0, .09].forEach((offset, i) => {
			const t = now + offset;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = "sine";
			osc.frequency.setValueAtTime(i === 0 ? 520 : 780, t);
			osc.frequency.exponentialRampToValueAtTime(i === 0 ? 680 : 1040, t + .06);
			gain.gain.setValueAtTime(.075, t);
			gain.gain.exponentialRampToValueAtTime(.001, t + .08);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(t);
			osc.stop(t + .09);
		});
	}
	/** Mechanical fishing reel click while pulling fish upward */
	playReelClick(progress = 0) {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "square";
		osc.frequency.setValueAtTime(1200 + progress * 480, now);
		osc.frequency.exponentialRampToValueAtTime(420, now + .018);
		gain.gain.setValueAtTime(.022, now);
		gain.gain.exponentialRampToValueAtTime(.001, now + .022);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start(now);
		osc.stop(now + .025);
	}
	/** Celebratory catch melody scaled by species rarity */
	playCatchFanfare(rarity) {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		const notes = {
			comun: [
				523.25,
				659.25,
				783.99
			],
			poco_comun: [
				523.25,
				659.25,
				783.99,
				1046.5
			],
			raro: [
				587.33,
				739.99,
				880,
				1174.66
			],
			epico: [
				523.25,
				659.25,
				783.99,
				987.77,
				1318.5
			],
			legendario: [
				523.25,
				659.25,
				783.99,
				1046.5,
				1318.5,
				1567.98
			],
			mitico: [
				523.25,
				659.25,
				783.99,
				1046.5,
				1318.5,
				1567.98,
				2093
			]
		}[rarity];
		notes.forEach((freq, idx) => {
			const t = now + idx * .055;
			const osc = ctx.createOscillator();
			const gain = ctx.createGain();
			osc.type = idx >= notes.length - 2 ? "triangle" : "sine";
			osc.frequency.setValueAtTime(freq, t);
			gain.gain.setValueAtTime(.001, t);
			gain.gain.linearRampToValueAtTime(.085, t + .012);
			gain.gain.exponentialRampToValueAtTime(.001, t + .36);
			osc.connect(gain);
			gain.connect(ctx.destination);
			osc.start(t);
			osc.stop(t + .38);
		});
	}
	/** Soft comic underwater bloop when snagging an old boot */
	playBootMiss() {
		const ctx = this.getContext();
		if (!ctx) return;
		const now = ctx.currentTime;
		const osc = ctx.createOscillator();
		const gain = ctx.createGain();
		osc.type = "sine";
		osc.frequency.setValueAtTime(240, now);
		osc.frequency.exponentialRampToValueAtTime(115, now + .2);
		gain.gain.setValueAtTime(.065, now);
		gain.gain.exponentialRampToValueAtTime(.001, now + .22);
		osc.connect(gain);
		gain.connect(ctx.destination);
		osc.start(now);
		osc.stop(now + .24);
	}
};
var fishingSound = new FishingSoundEngine();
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
// src/components/CoinArtwork.tsx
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
// src/components/FishArtwork.tsx
/**
* Bespoke high-craft SVG portraits for all 8 marine species + sunken boot.
* Uses unique per-instance gradient IDs via useId() to avoid collisions.
*/
var FishPortrait = ({ speciesId, className = "w-12 h-10", silhouette = false }) => {
	const uid = import_react.useId().replace(/:/g, "");
	const filterClass = silhouette ? "brightness-0 invert opacity-25" : "";
	switch (speciesId) {
		case "sardina": return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			viewBox: "0 0 80 54",
			className: `${className} ${filterClass}`,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `sd-body-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "0%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#1e3a8a"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "38%",
							stopColor: "#60a5fa"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "68%",
							stopColor: "#e2e8f0"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#94a3b8"
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `sd-fin-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#93c5fd"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#3b82f6"
					})]
				})] }),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M18 27 L4 14 L11 27 L4 40 Z",
					fill: `url(#sd-fin-${uid})`,
					stroke: "#1d4ed8",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M32 17 Q41 8 49 16 Z",
					fill: `url(#sd-fin-${uid})`,
					opacity: "0.9"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M36 37 Q42 44 47 36 Z",
					fill: "#cbd5e1",
					opacity: "0.85"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M15 27 C24 14, 56 13, 73 27 C56 41, 24 40, 15 27 Z",
					fill: `url(#sd-body-${uid})`,
					stroke: "#1e40af",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M22 25 Q45 21 66 26",
					stroke: "#ffffff",
					strokeWidth: "2.2",
					strokeLinecap: "round",
					opacity: "0.72",
					fill: "none"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M34 29 Q37 27 34 25 M42 29 Q45 27 42 25 M50 29 Q53 27 50 25",
					stroke: "#64748b",
					strokeWidth: "1",
					fill: "none",
					opacity: "0.45"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M56 21 Q53 27 56 33",
					stroke: "#1e3a8a",
					strokeWidth: "1.4",
					fill: "none",
					opacity: "0.65"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "62",
					cy: "24.5",
					r: "3.4",
					fill: "#ffffff",
					stroke: "#1e3a8a",
					strokeWidth: "0.9"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "63",
					cy: "24.5",
					r: "1.8",
					fill: "#0f172a"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "63.7",
					cy: "23.6",
					r: "0.7",
					fill: "#ffffff"
				})
			]
		});
		case "payaso": return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			viewBox: "0 0 80 54",
			className: `${className} ${filterClass}`,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `cl-body-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "0%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#ff8a2b"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "55%",
							stopColor: "#f97316"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#c2410c"
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("clipPath", {
					id: `cl-clip-${uid}`,
					children: /* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M18 27 C25 11, 56 10, 71 27 C56 44, 25 43, 18 27 Z" })
				})] }),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M20 27 L6 15 C3 22, 3 32, 6 39 Z",
					fill: "#fb923c",
					stroke: "#18181b",
					strokeWidth: "2",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M28 16 C32 6, 42 6, 44 15 Z",
					fill: "#fb923c",
					stroke: "#18181b",
					strokeWidth: "1.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M45 15 C50 8, 57 9, 58 17 Z",
					fill: "#fb923c",
					stroke: "#18181b",
					strokeWidth: "1.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M35 39 C38 47, 47 47, 50 38 Z",
					fill: "#f97316",
					stroke: "#18181b",
					strokeWidth: "1.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M18 27 C25 11, 56 10, 71 27 C56 44, 25 43, 18 27 Z",
					fill: `url(#cl-body-${uid})`
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					clipPath: `url(#cl-clip-${uid})`,
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M26 11 Q23 27 26 43",
							stroke: "#18181b",
							strokeWidth: "6.5",
							fill: "none"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M26 11 Q23 27 26 43",
							stroke: "#ffffff",
							strokeWidth: "4",
							fill: "none"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M43 10 Q48 27 42 44",
							stroke: "#18181b",
							strokeWidth: "8.5",
							fill: "none"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M43 10 Q48 27 42 44",
							stroke: "#ffffff",
							strokeWidth: "5.6",
							fill: "none"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M56 11 Q53 27 56 43",
							stroke: "#18181b",
							strokeWidth: "7",
							fill: "none"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M56 11 Q53 27 56 43",
							stroke: "#ffffff",
							strokeWidth: "4.4",
							fill: "none"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M18 27 C25 11, 56 10, 71 27 C56 44, 25 43, 18 27 Z",
					fill: "none",
					stroke: "#18181b",
					strokeWidth: "1.4"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "47",
					cy: "18",
					rx: "14",
					ry: "3.2",
					fill: "#ffffff",
					opacity: "0.28"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M51 28 C44 26, 43 36, 51 35 Z",
					fill: "#fdba74",
					stroke: "#18181b",
					strokeWidth: "1.4"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "62",
					cy: "24",
					r: "3.8",
					fill: "#ffffff",
					stroke: "#18181b",
					strokeWidth: "1.1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "63",
					cy: "24",
					r: "2.1",
					fill: "#09090b"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "63.7",
					cy: "23.1",
					r: "0.8",
					fill: "#ffffff"
				})
			]
		});
		case "cirujano": return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			viewBox: "0 0 80 54",
			className: `${className} ${filterClass}`,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `bt-body-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "0%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#2563eb"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "52%",
							stopColor: "#3b82f6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#1d4ed8"
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `bt-gold-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#fef08a"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#eab308"
					})]
				})] }),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M21 27 L5 13 L11 27 L5 41 Z",
					fill: `url(#bt-gold-${uid})`,
					stroke: "#a16207",
					strokeWidth: "1.2",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M25 18 C34 7, 51 7, 57 17 Z",
					fill: `url(#bt-gold-${uid})`,
					stroke: "#a16207",
					strokeWidth: "1.1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M36 39 L40 47 L47 40 Z",
					fill: `url(#bt-gold-${uid})`,
					stroke: "#a16207",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M17 27 C23 11, 59 10, 72 27 C59 44, 23 43, 17 27 Z",
					fill: `url(#bt-body-${uid})`,
					stroke: "#1e3a8a",
					strokeWidth: "1.4"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M21 26 C26 16, 47 14, 57 22 C49 21, 38 22, 34 26 C40 27, 47 26, 51 28 C41 31, 29 30, 21 26 Z",
					fill: "#0f172a",
					opacity: "0.88"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M28 33 Q47 39 63 32",
					stroke: "#93c5fd",
					strokeWidth: "2.4",
					fill: "none",
					opacity: "0.55",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M50 30 L42 36 L52 36 Z",
					fill: `url(#bt-gold-${uid})`,
					opacity: "0.92"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M67 30 Q69.5 31 71 29.5",
					stroke: "#0f172a",
					strokeWidth: "1.2",
					fill: "none",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "62.5",
					cy: "24",
					r: "3.9",
					fill: "#ffffff",
					stroke: "#0f172a",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "63.5",
					cy: "24",
					r: "2.1",
					fill: "#09090b"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "64.2",
					cy: "23",
					r: "0.85",
					fill: "#ffffff"
				})
			]
		});
		case "angel": return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			viewBox: "0 0 80 54",
			className: `${className} ${filterClass}`,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `an-body-${uid}`,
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
							offset: "48%",
							stopColor: "#f59e0b"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#b45309"
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsx("clipPath", {
					id: `an-clip-${uid}`,
					children: /* @__PURE__ */ import_jsx_runtime.jsx("path", { d: "M20 27 L46 8 L70 27 L46 46 Z" })
				})] }),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M46 11 C38 3, 25 2, 16 5 C24 10, 32 14, 37 19 Z",
					fill: "#fde047",
					opacity: "0.88"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M46 43 C38 51, 25 52, 16 49 C24 44, 32 40, 37 35 Z",
					fill: "#f59e0b",
					opacity: "0.88"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M23 27 L9 19 L14 27 L9 35 Z",
					fill: "#fef08a",
					stroke: "#b45309",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M20 27 Q44 6 70 27 Q44 48 20 27 Z",
					fill: `url(#an-body-${uid})`,
					stroke: "#78350f",
					strokeWidth: "1.3"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					clipPath: `url(#an-clip-${uid})`,
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M35 8 Q32 27 35 46",
							stroke: "#1e1b4b",
							strokeWidth: "4.6",
							fill: "none",
							opacity: "0.88"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M48 8 Q45 27 48 46",
							stroke: "#1e1b4b",
							strokeWidth: "5.2",
							fill: "none",
							opacity: "0.88"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("path", {
							d: "M59 12 Q57 27 59 42",
							stroke: "#1e1b4b",
							strokeWidth: "3.2",
							fill: "none",
							opacity: "0.85"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M34 19 Q49 15 62 24",
					stroke: "#ffffff",
					strokeWidth: "2",
					opacity: "0.45",
					fill: "none",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "60",
					cy: "24.5",
					r: "3.4",
					fill: "#ffffff",
					stroke: "#1e1b4b",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "61",
					cy: "24.5",
					r: "1.9",
					fill: "#0f172a"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "61.6",
					cy: "23.7",
					r: "0.75",
					fill: "#ffffff"
				})
			]
		});
		case "globo": return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			viewBox: "0 0 80 54",
			className: `${className} ${filterClass}`,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("radialGradient", {
					id: `gl-body-${uid}`,
					cx: "58%",
					cy: "35%",
					r: "62%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#99f6e4"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "45%",
							stopColor: "#14b8a6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#0f766e"
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `gl-belly-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "0%",
					y2: "100%",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#fef9c3"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#fde047"
					})]
				})] }),
				/* @__PURE__ */ import_jsx_runtime.jsxs("g", {
					stroke: "#facc15",
					strokeWidth: "2",
					strokeLinecap: "round",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "42",
							y1: "7",
							x2: "42",
							y2: "3"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "54",
							y1: "10",
							x2: "57",
							y2: "6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "30",
							y1: "10",
							x2: "27",
							y2: "6"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "23",
							y1: "19",
							x2: "18",
							y2: "17"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "23",
							y1: "35",
							x2: "18",
							y2: "37"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "32",
							y1: "45",
							x2: "29",
							y2: "49"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "44",
							y1: "47",
							x2: "44",
							y2: "51"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("line", {
							x1: "56",
							y1: "44",
							x2: "59",
							y2: "48"
						})
					]
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M22 27 L9 19 L12 27 L9 35 Z",
					fill: "#2dd4bf",
					stroke: "#0f766e",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "44",
					cy: "27",
					rx: "22",
					ry: "19",
					fill: `url(#gl-body-${uid})`,
					stroke: "#115e59",
					strokeWidth: "1.4"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M24 31 C30 44, 58 44, 64 31 C56 36, 32 36, 24 31 Z",
					fill: `url(#gl-belly-${uid})`,
					opacity: "0.92"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "34",
					cy: "20",
					r: "2.6",
					fill: "#0d9488",
					opacity: "0.7"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "44",
					cy: "16",
					r: "3",
					fill: "#0d9488",
					opacity: "0.7"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "52",
					cy: "21",
					r: "2.2",
					fill: "#0d9488",
					opacity: "0.7"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "38",
					cy: "28",
					r: "2.4",
					fill: "#0d9488",
					opacity: "0.6"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "46",
					cy: "30",
					rx: "5.5",
					ry: "3.5",
					fill: "#99f6e4",
					stroke: "#0f766e",
					strokeWidth: "1",
					transform: "rotate(-18 46 30)"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "57",
					cy: "23",
					r: "4.5",
					fill: "#ffffff",
					stroke: "#0f172a",
					strokeWidth: "1.1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "58.2",
					cy: "23",
					r: "2.4",
					fill: "#0f172a"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "59",
					cy: "21.9",
					r: "0.95",
					fill: "#ffffff"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "66",
					cy: "28.5",
					rx: "2.4",
					ry: "1.8",
					fill: "#fb7185",
					stroke: "#9f1239",
					strokeWidth: "0.9"
				})
			]
		});
		case "espada": return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			viewBox: "0 0 80 54",
			className: `${className} ${filterClass}`,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `sw-body-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "0%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#0e7490"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "45%",
							stopColor: "#22d3ee"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "82%",
							stopColor: "#cffafe"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#0891b2"
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `sw-sail-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#a5f3fc"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "55%",
							stopColor: "#06b6d4"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#1d4ed8"
						})
					]
				})] }),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M22 23 C26 6, 42 4, 52 17 L48 24 Z",
					fill: `url(#sw-sail-${uid})`,
					stroke: "#67e8f9",
					strokeWidth: "1.1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M18 28 L4 11 L13 28 L4 45 Z",
					fill: "#06b6d4",
					stroke: "#cffafe",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M14 28 C24 18, 44 17, 56 24 L78 27 L56 31 C44 37, 24 37, 14 28 Z",
					fill: `url(#sw-body-${uid})`,
					stroke: "#155e75",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M22 28 L31 24 L36 28 L46 24 L53 27",
					stroke: "#fef08a",
					strokeWidth: "1.8",
					fill: "none",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M46 32 L34 44 L44 36 Z",
					fill: "#22d3ee",
					stroke: "#0e7490",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "53.5",
					cy: "25.5",
					r: "2.8",
					fill: "#fef08a",
					stroke: "#083344",
					strokeWidth: "0.9"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "54.2",
					cy: "25.5",
					r: "1.4",
					fill: "#083344"
				})
			]
		});
		case "tiburon_oro": return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			viewBox: "0 0 80 54",
			className: `${className} ${filterClass}`,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `sh-gold-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "0%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#fef08a"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "40%",
							stopColor: "#f59e0b"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "75%",
							stopColor: "#d97706"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#fef3c7"
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `sh-fin-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#fde047"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#b45309"
					})]
				})] }),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M34 20 C36 6, 44 5, 48 18 Z",
					fill: `url(#sh-fin-${uid})`,
					stroke: "#78350f",
					strokeWidth: "1.2"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M18 28 L4 10 L13 28 L8 42 Z",
					fill: `url(#sh-fin-${uid})`,
					stroke: "#78350f",
					strokeWidth: "1.2",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M14 28 C25 14, 54 13, 74 26 C64 36, 48 39, 14 28 Z",
					fill: `url(#sh-gold-${uid})`,
					stroke: "#78350f",
					strokeWidth: "1.4"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M24 31 C40 36, 56 35, 68 29 C56 38, 36 37, 24 31 Z",
					fill: "#fef9c3",
					opacity: "0.88"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M44 31 L34 45 L51 35 Z",
					fill: `url(#sh-fin-${uid})`,
					stroke: "#78350f",
					strokeWidth: "1.1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M49 23 L48 29 M52 23 L51 29 M55 24 L54 29",
					stroke: "#78350f",
					strokeWidth: "1.3",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M58 31 Q64 33 68 29",
					stroke: "#451a03",
					strokeWidth: "1.4",
					fill: "none",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M60 31 L61.5 32.8 L63 31 L64.5 32.4 L66 30.5",
					stroke: "#ffffff",
					strokeWidth: "1.2",
					fill: "none"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "62",
					cy: "23.5",
					r: "2.9",
					fill: "#ffffff",
					stroke: "#451a03",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "62.8",
					cy: "23.5",
					r: "1.5",
					fill: "#1c1917"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "63.3",
					cy: "22.8",
					r: "0.6",
					fill: "#fef08a"
				})
			]
		});
		case "koi_mitico": return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			viewBox: "0 0 80 54",
			className: `${className} ${filterClass}`,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `ko-body-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#ffffff"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "52%",
							stopColor: "#fef9c3"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#fde047"
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `ko-veil-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#fef08a",
							stopOpacity: "0.95"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "55%",
							stopColor: "#fbbf24",
							stopOpacity: "0.82"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#f97316",
							stopOpacity: "0.65"
						})
					]
				})] }),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "43",
					cy: "27",
					rx: "31",
					ry: "20",
					fill: "#fde047",
					opacity: "0.18"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M21 27 C13 13, 6 10, 3 16 C8 22, 8 32, 3 38 C6 44, 13 41, 21 27 Z",
					fill: `url(#ko-veil-${uid})`,
					stroke: "#f59e0b",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M26 19 C33 7, 48 6, 56 17 C46 16, 35 17, 26 19 Z",
					fill: `url(#ko-veil-${uid})`
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M32 35 C38 47, 50 48, 56 36 Z",
					fill: `url(#ko-veil-${uid})`,
					opacity: "0.9"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M18 27 C27 14, 55 12, 71 27 C55 42, 27 40, 18 27 Z",
					fill: `url(#ko-body-${uid})`,
					stroke: "#d97706",
					strokeWidth: "1.3"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M30 22 C36 16, 44 18, 41 25 C38 30, 30 28, 30 22 Z",
					fill: "#ef4444",
					opacity: "0.9"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M47 21 C53 16, 61 19, 57 26 C53 29, 46 27, 47 21 Z",
					fill: "#f59e0b",
					opacity: "0.9"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "62",
					cy: "19.5",
					r: "2.6",
					fill: "#ef4444",
					opacity: "0.92"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M69 29 Q74 33 77 31",
					stroke: "#f59e0b",
					strokeWidth: "1.4",
					fill: "none",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M68 31 Q72 36 75 35",
					stroke: "#fbbf24",
					strokeWidth: "1.1",
					fill: "none",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "62",
					cy: "24.5",
					r: "3.4",
					fill: "#ffffff",
					stroke: "#b45309",
					strokeWidth: "1"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "63",
					cy: "24.5",
					r: "1.9",
					fill: "#0f172a"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "63.6",
					cy: "23.6",
					r: "0.8",
					fill: "#fef08a"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M16 10 L17 13 L20 14 L17 15 L16 18 L15 15 L12 14 L15 13 Z",
					fill: "#fef08a"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M68 11 L68.8 13 L71 13.8 L68.8 14.6 L68 16.6 L67.2 14.6 L65 13.8 L67.2 13 Z",
					fill: "#fef08a"
				})
			]
		});
		default: return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
			viewBox: "0 0 80 54",
			className: `${className} ${filterClass}`,
			"aria-hidden": "true",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("defs", { children: /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
					id: `bt-leather-${uid}`,
					x1: "0%",
					y1: "0%",
					x2: "100%",
					y2: "100%",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "0%",
							stopColor: "#92400e"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "55%",
							stopColor: "#78350f"
						}),
						/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
							offset: "100%",
							stopColor: "#451a03"
						})
					]
				}) }),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M26 12 Q21 5 27 3 M31 11 Q35 4 30 2",
					stroke: "#22c55e",
					strokeWidth: "2.4",
					fill: "none",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M25 11 L43 11 L42 29 L58 31 C64 32, 65 41, 58 43 L24 43 L25 11 Z",
					fill: `url(#bt-leather-${uid})`,
					stroke: "#291206",
					strokeWidth: "1.6",
					strokeLinejoin: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M23 41 L61 41 L60 46 L23 46 Z",
					fill: "#1c1917"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("path", {
					d: "M41 18 L45 19 M41 23 L45 24 M41 28 L46 29",
					stroke: "#d6d3d1",
					strokeWidth: "1.6",
					strokeLinecap: "round"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("ellipse", {
					cx: "34",
					cy: "11",
					rx: "9",
					ry: "2.6",
					fill: "#291206"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "56",
					cy: "24",
					r: "1.8",
					fill: "#7dd3fc",
					opacity: "0.8"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
					cx: "62",
					cy: "28",
					r: "1.3",
					fill: "#7dd3fc",
					opacity: "0.7"
				})
			]
		});
	}
};
/**
* Custom golden fishing rod & glistening hook icon for the header brand mark.
*/
var FishingBrandIcon = ({ className = "w-8 h-8" }) => {
	const uid = import_react.useId().replace(/:/g, "");
	return /* @__PURE__ */ import_jsx_runtime.jsxs("svg", {
		viewBox: "0 0 44 44",
		className,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsxs("defs", { children: [/* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
				id: `fb-bg-${uid}`,
				x1: "0%",
				y1: "0%",
				x2: "100%",
				y2: "100%",
				children: [
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "0%",
						stopColor: "#0ea5e9"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "55%",
						stopColor: "#0369a1"
					}),
					/* @__PURE__ */ import_jsx_runtime.jsx("stop", {
						offset: "100%",
						stopColor: "#0c4a6e"
					})
				]
			}), /* @__PURE__ */ import_jsx_runtime.jsxs("linearGradient", {
				id: `fb-gold-${uid}`,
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
						offset: "55%",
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
				fill: `url(#fb-bg-${uid})`,
				stroke: `url(#fb-gold-${uid})`,
				strokeWidth: "1.8"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M12 4 L24 4 L16 38 L7 38 Z",
				fill: "#ffffff",
				opacity: "0.1"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M9 34 Q16 14 31 11",
				stroke: `url(#fb-gold-${uid})`,
				strokeWidth: "2.8",
				fill: "none",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("circle", {
				cx: "13",
				cy: "27",
				r: "3",
				fill: "#fde047",
				stroke: "#78350f",
				strokeWidth: "1"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("line", {
				x1: "31",
				y1: "11",
				x2: "31",
				y2: "25",
				stroke: "#e0f2fe",
				strokeWidth: "1.4",
				strokeDasharray: "2 1.5"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M31 25 L31 30 C31 34, 24 34, 24 30 L26 28.5",
				stroke: "#fef08a",
				strokeWidth: "2.1",
				fill: "none",
				strokeLinecap: "round",
				strokeLinejoin: "round"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M19 31 C22 28, 26 28, 28 31 C26 34, 22 34, 19 31 Z",
				fill: "#38bdf8",
				opacity: "0.9"
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx("path", {
				d: "M19 31 L16 28.5 L16 33.5 Z",
				fill: "#fef08a"
			})
		]
	});
};
// src/components/FishingOceanCanvas.tsx
var AMBIENT_POOL = [
	"sardina",
	"sardina",
	"sardina",
	"payaso",
	"payaso",
	"cirujano",
	"cirujano",
	"angel",
	"globo",
	"espada",
	"tiburon_oro",
	"koi_mitico"
];
function createAmbientSchool() {
	return AMBIENT_POOL.map((speciesId, idx) => {
		const sp = SPECIES_MAP[speciesId];
		const dir = idx % 2 === 0 ? 1 : -1;
		const depthSpan = sp.maxDepth - sp.minDepth;
		return {
			id: idx,
			speciesId,
			x: .08 + idx * .19 % .84,
			y: sp.minDepth + idx * .37 % 1 * depthSpan,
			dir,
			speed: sp.swimSpeed * (.048 + idx % 3 * .011),
			size: sp.size * (speciesId === "tiburon_oro" || speciesId === "koi_mitico" ? .86 : .92),
			phase: idx * 1.45,
			bobAmp: .008 + idx % 4 * .003,
			bobFreq: 1.2 + idx % 3 * .45
		};
	});
}
var KELP_STRANDS = [
	{
		xFrac: .06,
		heightFrac: .28,
		segments: 7,
		phase: .2,
		hue: "#0f766e",
		width: 9
	},
	{
		xFrac: .1,
		heightFrac: .21,
		segments: 6,
		phase: 1.4,
		hue: "#14b8a6",
		width: 7
	},
	{
		xFrac: .16,
		heightFrac: .17,
		segments: 5,
		phase: 2.3,
		hue: "#0d9488",
		width: 6
	},
	{
		xFrac: .82,
		heightFrac: .19,
		segments: 6,
		phase: .8,
		hue: "#0d9488",
		width: 7
	},
	{
		xFrac: .89,
		heightFrac: .3,
		segments: 7,
		phase: 1.9,
		hue: "#0f766e",
		width: 9
	},
	{
		xFrac: .94,
		heightFrac: .22,
		segments: 6,
		phase: 2.8,
		hue: "#14b8a6",
		width: 7
	}
];
/**
* Procedural articulated Canvas 2D renderer for every marine species + sunken boot.
* Supports real tail-wagging, fin flapping, body flexing, pufferfish inflation,
* electric swordfish sparks, and imperial koi golden trails.
*/
function drawFishProcedural(ctx, outcomeId, x, y, size, dir, time, phase, opts) {
	const struggle = opts?.struggle ?? 0;
	const puff = opts?.puffAmount ?? 0;
	const tilt = opts?.tilt ?? 0;
	const spotlightGlow = opts?.spotlightGlow ?? false;
	const wagSpeed = 6.5 + struggle * 18;
	const wagAmp = .26 + struggle * .38;
	const tailWag = Math.sin(time * wagSpeed + phase) * wagAmp;
	const finFlap = Math.sin(time * (wagSpeed * .85) + phase + .8) * (.28 + struggle * .25);
	ctx.save();
	ctx.translate(x, y);
	ctx.rotate(tilt);
	ctx.scale(dir, 1);
	if (spotlightGlow) {
		const glow = ctx.createRadialGradient(0, 0, size * .2, 0, 0, size * 1.9);
		const glowColor = outcomeId === "koi_mitico" || outcomeId === "tiburon_oro" ? "rgba(253, 224, 71, 0.44)" : outcomeId === "espada" ? "rgba(103, 232, 249, 0.42)" : outcomeId === "bota" ? "rgba(248, 113, 113, 0.22)" : "rgba(125, 211, 252, 0.36)";
		glow.addColorStop(0, glowColor);
		glow.addColorStop(1, "rgba(0,0,0,0)");
		ctx.fillStyle = glow;
		ctx.beginPath();
		ctx.arc(0, 0, size * 1.9, 0, Math.PI * 2);
		ctx.fill();
	}
	const s = size / 30;
	ctx.scale(s, s);
	if (outcomeId === "bota") {
		ctx.rotate(Math.sin(time * 5 + phase) * .14);
		ctx.strokeStyle = "#22c55e";
		ctx.lineWidth = 2.6;
		ctx.lineCap = "round";
		ctx.beginPath();
		ctx.moveTo(-6, -15);
		ctx.quadraticCurveTo(-13 + Math.sin(time * 4) * 3, -24, -7, -30);
		ctx.moveTo(0, -15);
		ctx.quadraticCurveTo(5 + Math.cos(time * 4) * 3, -23, 1, -29);
		ctx.stroke();
		const bGrad = ctx.createLinearGradient(-14, -14, 18, 16);
		bGrad.addColorStop(0, "#92400e");
		bGrad.addColorStop(.55, "#78350f");
		bGrad.addColorStop(1, "#451a03");
		ctx.fillStyle = bGrad;
		ctx.strokeStyle = "#291206";
		ctx.lineWidth = 1.8;
		ctx.beginPath();
		ctx.moveTo(-12, -16);
		ctx.lineTo(5, -16);
		ctx.lineTo(4, 2);
		ctx.lineTo(20, 4);
		ctx.quadraticCurveTo(26, 6, 20, 15);
		ctx.lineTo(-13, 15);
		ctx.closePath();
		ctx.fill();
		ctx.stroke();
		ctx.fillStyle = "#1c1917";
		ctx.fillRect(-14, 13, 36, 4.5);
		ctx.strokeStyle = "#e7e5e4";
		ctx.lineWidth = 1.6;
		[
			-9,
			-4,
			1
		].forEach((ly) => {
			ctx.beginPath();
			ctx.moveTo(2, ly);
			ctx.lineTo(7, ly + 1);
			ctx.stroke();
		});
		ctx.restore();
		return;
	}
	switch (outcomeId) {
		case "sardina": {
			ctx.save();
			ctx.translate(-22, 0);
			ctx.rotate(tailWag);
			ctx.fillStyle = "#60a5fa";
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(-14, -10);
			ctx.lineTo(-8, 0);
			ctx.lineTo(-14, 10);
			ctx.closePath();
			ctx.fill();
			ctx.restore();
			ctx.fillStyle = "rgba(147, 197, 253, 0.85)";
			ctx.beginPath();
			ctx.moveTo(-6, -9);
			ctx.quadraticCurveTo(2, -18, 10, -8);
			ctx.closePath();
			ctx.fill();
			const grad = ctx.createLinearGradient(0, -11, 0, 11);
			grad.addColorStop(0, "#1e40af");
			grad.addColorStop(.38, "#60a5fa");
			grad.addColorStop(.68, "#f1f5f9");
			grad.addColorStop(1, "#94a3b8");
			ctx.fillStyle = grad;
			ctx.beginPath();
			ctx.moveTo(-24, 0);
			ctx.bezierCurveTo(-15, -13, 14, -12, 27, 0);
			ctx.bezierCurveTo(14, 12, -15, 13, -24, 0);
			ctx.closePath();
			ctx.fill();
			ctx.strokeStyle = "rgba(255,255,255,0.75)";
			ctx.lineWidth = 2;
			ctx.beginPath();
			ctx.moveTo(-16, -2);
			ctx.quadraticCurveTo(4, -5, 20, -1);
			ctx.stroke();
			ctx.save();
			ctx.translate(6, 3);
			ctx.rotate(finFlap);
			ctx.fillStyle = "rgba(226, 232, 240, 0.82)";
			ctx.beginPath();
			ctx.ellipse(-4, 2, 6, 2.8, .35, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
			ctx.fillStyle = "#ffffff";
			ctx.beginPath();
			ctx.arc(17, -2, 3.3, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#0f172a";
			ctx.beginPath();
			ctx.arc(18, -2, 1.7, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#ffffff";
			ctx.beginPath();
			ctx.arc(18.6, -2.8, .7, 0, Math.PI * 2);
			ctx.fill();
			break;
		}
		case "payaso": {
			ctx.save();
			ctx.translate(-21, 0);
			ctx.rotate(tailWag * 1.15);
			ctx.fillStyle = "#fb923c";
			ctx.strokeStyle = "#18181b";
			ctx.lineWidth = 1.8;
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(-13, -10);
			ctx.quadraticCurveTo(-17, 0, -13, 10);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.restore();
			ctx.fillStyle = "#fb923c";
			ctx.strokeStyle = "#18181b";
			ctx.lineWidth = 1.6;
			ctx.beginPath();
			ctx.moveTo(-12, -10);
			ctx.quadraticCurveTo(-4, -21, 4, -12);
			ctx.quadraticCurveTo(10, -19, 15, -10);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.beginPath();
			ctx.moveTo(-7, 11);
			ctx.quadraticCurveTo(0, 20, 8, 11);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			const bodyPath = new Path2D();
			bodyPath.moveTo(-22, 0);
			bodyPath.bezierCurveTo(-15, -17, 16, -16, 26, 0);
			bodyPath.bezierCurveTo(16, 16, -15, 17, -22, 0);
			bodyPath.closePath();
			const grad = ctx.createLinearGradient(0, -15, 0, 15);
			grad.addColorStop(0, "#ff8a2b");
			grad.addColorStop(.55, "#f97316");
			grad.addColorStop(1, "#c2410c");
			ctx.fillStyle = grad;
			ctx.fill(bodyPath);
			ctx.save();
			ctx.clip(bodyPath);
			const drawStripe = (sx, curve, w) => {
				ctx.strokeStyle = "#18181b";
				ctx.lineWidth = w + 2.4;
				ctx.beginPath();
				ctx.moveTo(sx, -18);
				ctx.quadraticCurveTo(sx + curve, 0, sx, 18);
				ctx.stroke();
				ctx.strokeStyle = "#ffffff";
				ctx.lineWidth = w;
				ctx.stroke();
			};
			drawStripe(-13, -3, 3.6);
			drawStripe(2, 5, 5.2);
			drawStripe(14, -2, 4);
			ctx.restore();
			ctx.strokeStyle = "#18181b";
			ctx.lineWidth = 1.4;
			ctx.stroke(bodyPath);
			ctx.save();
			ctx.translate(8, 3);
			ctx.rotate(finFlap * 1.2);
			ctx.fillStyle = "#fdba74";
			ctx.strokeStyle = "#18181b";
			ctx.lineWidth = 1.4;
			ctx.beginPath();
			ctx.ellipse(-3, 2, 6.5, 4, .3, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.restore();
			ctx.fillStyle = "#ffffff";
			ctx.strokeStyle = "#18181b";
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.arc(18, -2.5, 3.8, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#09090b";
			ctx.beginPath();
			ctx.arc(19, -2.5, 2, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#ffffff";
			ctx.beginPath();
			ctx.arc(19.6, -3.3, .8, 0, Math.PI * 2);
			ctx.fill();
			break;
		}
		case "cirujano": {
			ctx.save();
			ctx.translate(-22, 0);
			ctx.rotate(tailWag);
			const tGrad = ctx.createLinearGradient(-15, -13, 0, 13);
			tGrad.addColorStop(0, "#fef08a");
			tGrad.addColorStop(1, "#eab308");
			ctx.fillStyle = tGrad;
			ctx.strokeStyle = "#a16207";
			ctx.lineWidth = 1.2;
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(-15, -13);
			ctx.lineTo(-9, 0);
			ctx.lineTo(-15, 13);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.restore();
			ctx.fillStyle = "#facc15";
			ctx.strokeStyle = "#a16207";
			ctx.lineWidth = 1.1;
			ctx.beginPath();
			ctx.moveTo(-15, -10);
			ctx.bezierCurveTo(-5, -22, 11, -21, 18, -10);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.beginPath();
			ctx.moveTo(-4, 13);
			ctx.lineTo(0, 21);
			ctx.lineTo(7, 13);
			ctx.closePath();
			ctx.fill();
			const bGrad = ctx.createLinearGradient(0, -16, 0, 16);
			bGrad.addColorStop(0, "#2563eb");
			bGrad.addColorStop(.5, "#3b82f6");
			bGrad.addColorStop(1, "#1d4ed8");
			ctx.fillStyle = bGrad;
			ctx.strokeStyle = "#1e3a8a";
			ctx.lineWidth = 1.4;
			ctx.beginPath();
			ctx.moveTo(-24, 0);
			ctx.bezierCurveTo(-18, -17, 17, -17, 28, 0);
			ctx.bezierCurveTo(17, 17, -18, 17, -24, 0);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "rgba(15, 23, 42, 0.88)";
			ctx.beginPath();
			ctx.moveTo(-20, -1);
			ctx.bezierCurveTo(-14, -12, 6, -13, 16, -4);
			ctx.bezierCurveTo(8, -5, -3, -4, -6, 0);
			ctx.bezierCurveTo(0, 1, 7, 0, 11, 2);
			ctx.bezierCurveTo(1, 5, -11, 4, -20, -1);
			ctx.closePath();
			ctx.fill();
			ctx.strokeStyle = "rgba(147, 197, 253, 0.6)";
			ctx.lineWidth = 2.4;
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.moveTo(-12, 8);
			ctx.quadraticCurveTo(6, 13, 19, 6);
			ctx.stroke();
			ctx.save();
			ctx.translate(8, 4);
			ctx.rotate(finFlap);
			ctx.fillStyle = "#fde047";
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(-9, 6);
			ctx.lineTo(1, 6);
			ctx.closePath();
			ctx.fill();
			ctx.restore();
			ctx.fillStyle = "#ffffff";
			ctx.strokeStyle = "#0f172a";
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.arc(19.5, -2.5, 4, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#09090b";
			ctx.beginPath();
			ctx.arc(20.5, -2.5, 2.1, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#ffffff";
			ctx.beginPath();
			ctx.arc(21.2, -3.4, .85, 0, Math.PI * 2);
			ctx.fill();
			break;
		}
		case "angel": {
			const ribbonWave = Math.sin(time * 4.5 + phase) * 4;
			ctx.fillStyle = "rgba(253, 224, 71, 0.9)";
			ctx.beginPath();
			ctx.moveTo(5, -17);
			ctx.bezierCurveTo(-5, -26, -18, -28 + ribbonWave, -28, -23 + ribbonWave);
			ctx.bezierCurveTo(-18, -16, -9, -12, -4, -7);
			ctx.closePath();
			ctx.fill();
			ctx.fillStyle = "rgba(245, 158, 11, 0.9)";
			ctx.beginPath();
			ctx.moveTo(5, 17);
			ctx.bezierCurveTo(-5, 26, -18, 28 - ribbonWave, -28, 23 - ribbonWave);
			ctx.bezierCurveTo(-18, 16, -9, 12, -4, 7);
			ctx.closePath();
			ctx.fill();
			ctx.save();
			ctx.translate(-20, 0);
			ctx.rotate(tailWag);
			ctx.fillStyle = "#fef08a";
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(-13, -8);
			ctx.lineTo(-8, 0);
			ctx.lineTo(-13, 8);
			ctx.closePath();
			ctx.fill();
			ctx.restore();
			const dPath = new Path2D();
			dPath.moveTo(-21, 0);
			dPath.quadraticCurveTo(3, -22, 26, 0);
			dPath.quadraticCurveTo(3, 22, -21, 0);
			dPath.closePath();
			const grad = ctx.createLinearGradient(-15, -18, 20, 18);
			grad.addColorStop(0, "#fef08a");
			grad.addColorStop(.5, "#f59e0b");
			grad.addColorStop(1, "#b45309");
			ctx.fillStyle = grad;
			ctx.fill(dPath);
			ctx.save();
			ctx.clip(dPath);
			ctx.strokeStyle = "rgba(30, 27, 75, 0.88)";
			ctx.lineWidth = 4.6;
			[
				-7,
				5,
				15
			].forEach((sx, idx) => {
				ctx.lineWidth = idx === 2 ? 3 : 4.8;
				ctx.beginPath();
				ctx.moveTo(sx, -22);
				ctx.quadraticCurveTo(sx - 3, 0, sx, 22);
				ctx.stroke();
			});
			ctx.restore();
			ctx.strokeStyle = "#78350f";
			ctx.lineWidth = 1.3;
			ctx.stroke(dPath);
			ctx.fillStyle = "#ffffff";
			ctx.beginPath();
			ctx.arc(17, -2, 3.4, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#0f172a";
			ctx.beginPath();
			ctx.arc(18, -2, 1.8, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#ffffff";
			ctx.beginPath();
			ctx.arc(18.6, -2.7, .7, 0, Math.PI * 2);
			ctx.fill();
			break;
		}
		case "globo": {
			const pScale = 1 + puff * .44;
			ctx.scale(pScale, pScale);
			ctx.save();
			ctx.translate(-18, 0);
			ctx.rotate(tailWag * 1.45);
			ctx.fillStyle = "#2dd4bf";
			ctx.strokeStyle = "#0f766e";
			ctx.lineWidth = 1.2;
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(-11, -8);
			ctx.lineTo(-8, 0);
			ctx.lineTo(-11, 8);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.restore();
			const spikeLen = 2.5 + puff * 5.5;
			ctx.strokeStyle = "#facc15";
			ctx.lineWidth = 2;
			ctx.lineCap = "round";
			for (let i = 0; i < 12; i++) {
				const a = i / 12 * Math.PI * 2;
				const rx = 20;
				const ry = 17;
				ctx.beginPath();
				ctx.moveTo(Math.cos(a) * rx, Math.sin(a) * ry);
				ctx.lineTo(Math.cos(a) * (rx + spikeLen), Math.sin(a) * (ry + spikeLen));
				ctx.stroke();
			}
			const gGrad = ctx.createRadialGradient(8, -6, 3, 2, 0, 24);
			gGrad.addColorStop(0, "#99f6e4");
			gGrad.addColorStop(.5, "#14b8a6");
			gGrad.addColorStop(1, "#0f766e");
			ctx.fillStyle = gGrad;
			ctx.strokeStyle = "#115e59";
			ctx.lineWidth = 1.4;
			ctx.beginPath();
			ctx.ellipse(2, 0, 20, 17, 0, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "rgba(254, 240, 138, 0.9)";
			ctx.beginPath();
			ctx.ellipse(2, 9, 15, 7, 0, 0, Math.PI);
			ctx.fill();
			ctx.fillStyle = "rgba(13, 148, 136, 0.72)";
			[
				[
					-7,
					-7,
					2.5
				],
				[
					2,
					-10,
					3
				],
				[
					9,
					-5,
					2.2
				],
				[
					-3,
					1,
					2.3
				]
			].forEach(([cx, cy, cr]) => {
				ctx.beginPath();
				ctx.arc(cx, cy, cr, 0, Math.PI * 2);
				ctx.fill();
			});
			ctx.save();
			ctx.translate(4, 3);
			ctx.rotate(finFlap * 1.6);
			ctx.fillStyle = "#99f6e4";
			ctx.strokeStyle = "#0f766e";
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.ellipse(0, 0, 5.5, 3.2, -.3, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.restore();
			ctx.fillStyle = "#ffffff";
			ctx.strokeStyle = "#0f172a";
			ctx.lineWidth = 1.1;
			ctx.beginPath();
			ctx.arc(14, -4, 4.3, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#0f172a";
			ctx.beginPath();
			ctx.arc(15.2, -4, 2.2, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#ffffff";
			ctx.beginPath();
			ctx.arc(16, -5, .9, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#fb7185";
			ctx.beginPath();
			ctx.ellipse(22.5, 2, 2.4, 1.8, 0, 0, Math.PI * 2);
			ctx.fill();
			break;
		}
		case "espada": {
			ctx.save();
			ctx.translate(-24, 0);
			ctx.rotate(tailWag * .95);
			ctx.fillStyle = "#06b6d4";
			ctx.strokeStyle = "#cffafe";
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(-15, -16);
			ctx.lineTo(-7, 0);
			ctx.lineTo(-15, 16);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.restore();
			const sailGrad = ctx.createLinearGradient(-15, -24, 10, -4);
			sailGrad.addColorStop(0, "#a5f3fc");
			sailGrad.addColorStop(.55, "#06b6d4");
			sailGrad.addColorStop(1, "#1d4ed8");
			ctx.fillStyle = sailGrad;
			ctx.strokeStyle = "#67e8f9";
			ctx.lineWidth = 1.1;
			ctx.beginPath();
			ctx.moveTo(-18, -5);
			ctx.bezierCurveTo(-13, -24, 5, -24, 14, -9);
			ctx.lineTo(10, -3);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			const mGrad = ctx.createLinearGradient(0, -10, 0, 10);
			mGrad.addColorStop(0, "#0e7490");
			mGrad.addColorStop(.45, "#22d3ee");
			mGrad.addColorStop(.85, "#cffafe");
			mGrad.addColorStop(1, "#0891b2");
			ctx.fillStyle = mGrad;
			ctx.strokeStyle = "#155e75";
			ctx.lineWidth = 1.2;
			ctx.beginPath();
			ctx.moveTo(-26, 0);
			ctx.bezierCurveTo(-16, -11, 5, -11, 17, -3);
			ctx.lineTo(40, 0);
			ctx.lineTo(17, 4);
			ctx.bezierCurveTo(5, 10, -16, 10, -26, 0);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			const sparkOffset = Math.sin(time * 24 + phase) * 1.4;
			ctx.strokeStyle = "#fef08a";
			ctx.lineWidth = 1.8;
			ctx.lineJoin = "round";
			ctx.beginPath();
			ctx.moveTo(-18, 0);
			ctx.lineTo(-9, -3.5 + sparkOffset);
			ctx.lineTo(-3, 1.5 - sparkOffset);
			ctx.lineTo(6, -3 + sparkOffset);
			ctx.lineTo(14, 0);
			ctx.stroke();
			ctx.save();
			ctx.translate(6, 4);
			ctx.rotate(finFlap * .7);
			ctx.fillStyle = "#22d3ee";
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(-11, 12);
			ctx.lineTo(-2, 4);
			ctx.closePath();
			ctx.fill();
			ctx.restore();
			ctx.fillStyle = "#fef08a";
			ctx.beginPath();
			ctx.arc(14.5, -1.5, 2.7, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#083344";
			ctx.beginPath();
			ctx.arc(15.2, -1.5, 1.3, 0, Math.PI * 2);
			ctx.fill();
			break;
		}
		case "tiburon_oro": {
			ctx.save();
			ctx.translate(-25, 0);
			ctx.rotate(tailWag * .9);
			const tGrad = ctx.createLinearGradient(-15, -18, 0, 15);
			tGrad.addColorStop(0, "#fef08a");
			tGrad.addColorStop(1, "#b45309");
			ctx.fillStyle = tGrad;
			ctx.strokeStyle = "#78350f";
			ctx.lineWidth = 1.2;
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(-16, -19);
			ctx.lineTo(-6, 0);
			ctx.lineTo(-12, 13);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.restore();
			ctx.fillStyle = "#f59e0b";
			ctx.strokeStyle = "#78350f";
			ctx.lineWidth = 1.2;
			ctx.beginPath();
			ctx.moveTo(-5, -8);
			ctx.bezierCurveTo(-3, -24, 5, -24, 10, -10);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			const sGrad = ctx.createLinearGradient(0, -14, 0, 14);
			sGrad.addColorStop(0, "#fef08a");
			sGrad.addColorStop(.38, "#f59e0b");
			sGrad.addColorStop(.76, "#d97706");
			sGrad.addColorStop(1, "#fef3c7");
			ctx.fillStyle = sGrad;
			ctx.strokeStyle = "#78350f";
			ctx.lineWidth = 1.4;
			ctx.beginPath();
			ctx.moveTo(-27, 0);
			ctx.bezierCurveTo(-15, -14, 14, -14, 34, -1);
			ctx.bezierCurveTo(24, 10, 6, 13, -27, 0);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "rgba(254, 249, 195, 0.85)";
			ctx.beginPath();
			ctx.moveTo(-14, 4);
			ctx.bezierCurveTo(2, 10, 18, 9, 28, 2);
			ctx.bezierCurveTo(16, 12, -2, 11, -14, 4);
			ctx.fill();
			ctx.save();
			ctx.translate(4, 5);
			ctx.rotate(finFlap * .65);
			ctx.fillStyle = "#fbbf24";
			ctx.strokeStyle = "#78350f";
			ctx.lineWidth = 1.1;
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.lineTo(-10, 14);
			ctx.lineTo(7, 4);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.restore();
			ctx.strokeStyle = "#78350f";
			ctx.lineWidth = 1.3;
			[
				9,
				12.2,
				15.4
			].forEach((gx) => {
				ctx.beginPath();
				ctx.moveTo(gx, -4);
				ctx.lineTo(gx - 1, 2);
				ctx.stroke();
			});
			ctx.strokeStyle = "#451a03";
			ctx.lineWidth = 1.4;
			ctx.beginPath();
			ctx.moveTo(18, 4);
			ctx.quadraticCurveTo(24, 6, 28, 2);
			ctx.stroke();
			ctx.fillStyle = "#ffffff";
			ctx.beginPath();
			ctx.arc(22, -3.5, 2.8, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "#1c1917";
			ctx.beginPath();
			ctx.arc(22.8, -3.5, 1.5, 0, Math.PI * 2);
			ctx.fill();
			break;
		}
		case "koi_mitico": {
			const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, 38);
			aura.addColorStop(0, "rgba(254, 240, 138, 0.34)");
			aura.addColorStop(1, "rgba(254, 240, 138, 0)");
			ctx.fillStyle = aura;
			ctx.beginPath();
			ctx.arc(0, 0, 38, 0, Math.PI * 2);
			ctx.fill();
			ctx.save();
			ctx.translate(-21, 0);
			ctx.rotate(tailWag * 1.15);
			const vGrad = ctx.createLinearGradient(-20, -16, 0, 16);
			vGrad.addColorStop(0, "rgba(254, 240, 138, 0.95)");
			vGrad.addColorStop(.55, "rgba(251, 191, 36, 0.8)");
			vGrad.addColorStop(1, "rgba(249, 115, 22, 0.6)");
			ctx.fillStyle = vGrad;
			ctx.beginPath();
			ctx.moveTo(0, 0);
			ctx.bezierCurveTo(-9, -15, -18, -17, -22, -10);
			ctx.bezierCurveTo(-15, -3, -15, 3, -22, 10);
			ctx.bezierCurveTo(-18, 17, -9, 15, 0, 0);
			ctx.closePath();
			ctx.fill();
			ctx.restore();
			ctx.fillStyle = "rgba(253, 224, 71, 0.85)";
			ctx.beginPath();
			ctx.moveTo(-14, -8);
			ctx.bezierCurveTo(-7, -21, 8, -21, 16, -9);
			ctx.closePath();
			ctx.fill();
			const kGrad = ctx.createLinearGradient(-20, -12, 24, 12);
			kGrad.addColorStop(0, "#ffffff");
			kGrad.addColorStop(.55, "#fef9c3");
			kGrad.addColorStop(1, "#fde047");
			ctx.fillStyle = kGrad;
			ctx.strokeStyle = "#d97706";
			ctx.lineWidth = 1.3;
			ctx.beginPath();
			ctx.moveTo(-22, 0);
			ctx.bezierCurveTo(-13, -14, 15, -14, 28, 0);
			ctx.bezierCurveTo(15, 14, -13, 14, -22, 0);
			ctx.closePath();
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "rgba(239, 68, 68, 0.9)";
			ctx.beginPath();
			ctx.ellipse(-5, -3, 6.5, 4.5, -.25, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "rgba(245, 158, 11, 0.92)";
			ctx.beginPath();
			ctx.ellipse(9, -3, 5.5, 4, .2, 0, Math.PI * 2);
			ctx.fill();
			ctx.fillStyle = "rgba(239, 68, 68, 0.92)";
			ctx.beginPath();
			ctx.arc(20, -5, 2.4, 0, Math.PI * 2);
			ctx.fill();
			ctx.save();
			ctx.translate(6, 5);
			ctx.rotate(finFlap * 1.1);
			ctx.fillStyle = "rgba(254, 240, 138, 0.88)";
			ctx.beginPath();
			ctx.ellipse(-4, 4, 9, 4.2, .45, 0, Math.PI * 2);
			ctx.fill();
			ctx.restore();
			ctx.strokeStyle = "#f59e0b";
			ctx.lineWidth = 1.4;
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.moveTo(26, 2);
			ctx.quadraticCurveTo(32, 6 + Math.sin(time * 7) * 1.5, 35, 4);
			ctx.stroke();
			ctx.fillStyle = "#ffffff";
			ctx.strokeStyle = "#b45309";
			ctx.lineWidth = 1;
			ctx.beginPath();
			ctx.arc(20, -2, 3.3, 0, Math.PI * 2);
			ctx.fill();
			ctx.stroke();
			ctx.fillStyle = "#0f172a";
			ctx.beginPath();
			ctx.arc(21, -2, 1.8, 0, Math.PI * 2);
			ctx.fill();
			for (let i = 0; i < 3; i++) {
				const ang = time * 2.2 + i * 2.09;
				const sx = Math.cos(ang) * 26;
				const sy = Math.sin(ang) * 15;
				ctx.fillStyle = "rgba(254, 249, 195, 0.9)";
				ctx.beginPath();
				ctx.arc(sx, sy, 1.7, 0, Math.PI * 2);
				ctx.fill();
			}
			break;
		}
	}
	ctx.restore();
}
var FishingOceanCanvas = ({ currency, phase, activeCast, lastCatch, speed, canCast, onPhaseChange, onCatchResolved, onTankClick }) => {
	const canvasRef = import_react.useRef(null);
	const containerRef = import_react.useRef(null);
	const ambientRef = import_react.useRef(createAmbientSchool());
	const bubblesRef = import_react.useRef([]);
	const splashesRef = import_react.useRef([]);
	const currencyRef = import_react.useRef(currency);
	const speedRef = import_react.useRef(speed);
	const onPhaseChangeRef = import_react.useRef(onPhaseChange);
	const onCatchResolvedRef = import_react.useRef(onCatchResolved);
	import_react.useEffect(() => {
		currencyRef.current = currency;
	}, [currency]);
	import_react.useEffect(() => {
		speedRef.current = speed;
	}, [speed]);
	import_react.useEffect(() => {
		onPhaseChangeRef.current = onPhaseChange;
	}, [onPhaseChange]);
	import_react.useEffect(() => {
		onCatchResolvedRef.current = onCatchResolved;
	}, [onCatchResolved]);
	const castAnimRef = import_react.useRef({
		job: null,
		stage: "IDLE",
		stageStart: 0,
		targetDepth: .56,
		hookX: .5,
		hookY: .14,
		fishX: .2,
		fishY: .56,
		fishDir: 1,
		fishStartX: .2,
		fishStartY: .56,
		lastReelTick: 0,
		resolved: false,
		surfaceRipple: 0
	});
	import_react.useEffect(() => {
		if (!activeCast) return;
		const now = performance.now();
		const isBoot = activeCast.outcomeId === "bota";
		const sp = !isBoot ? SPECIES_MAP[activeCast.outcomeId] : null;
		const targetDepth = isBoot ? .72 : sp.minDepth + (sp.maxDepth - sp.minDepth) * .52;
		const fromLeft = Math.random() > .5;
		castAnimRef.current = {
			job: activeCast,
			stage: "CASTING",
			stageStart: now,
			targetDepth,
			hookX: .5,
			hookY: .12,
			fishX: fromLeft ? .16 : .84,
			fishY: targetDepth + (Math.random() - .5) * .08,
			fishDir: fromLeft ? 1 : -1,
			fishStartX: fromLeft ? .16 : .84,
			fishStartY: targetDepth + (Math.random() - .5) * .08,
			lastReelTick: now,
			resolved: false,
			surfaceRipple: 1
		};
		onPhaseChangeRef.current("CASTING");
		fishingSound.playCastSplash();
	}, [activeCast]);
	import_react.useEffect(() => {
		const canvas = canvasRef.current;
		const container = containerRef.current;
		if (!canvas || !container) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		if (bubblesRef.current.length === 0) for (let i = 0; i < 24; i++) bubblesRef.current.push({
			x: Math.random(),
			y: .16 + Math.random() * .82,
			r: 1.5 + Math.random() * 3.8,
			vy: .03 + Math.random() * .055,
			wobble: Math.random() * Math.PI * 2,
			alpha: .22 + Math.random() * .35
		});
		let width = 640;
		let height = 370;
		let dpr = Math.min(window.devicePixelRatio || 1, 2);
		const resize = () => {
			const rect = container.getBoundingClientRect();
			width = Math.max(300, Math.floor(rect.width));
			height = Math.max(310, Math.floor(rect.height));
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.floor(width * dpr);
			canvas.height = Math.floor(height * dpr);
			canvas.style.width = `${width}px`;
			canvas.style.height = `${height}px`;
		};
		resize();
		const ro = new ResizeObserver(resize);
		ro.observe(container);
		const spawnSplashes = (px, py, count, color = "#e0f2fe") => {
			for (let i = 0; i < count; i++) {
				const ang = -Math.PI * .88 + Math.random() * Math.PI * .76;
				const spd = 75 + Math.random() * 140;
				splashesRef.current.push({
					x: px,
					y: py,
					vx: Math.cos(ang) * spd,
					vy: Math.sin(ang) * spd - 35,
					r: 1.8 + Math.random() * 2.8,
					life: 0,
					maxLife: .45 + Math.random() * .32,
					color
				});
			}
		};
		let rafId = 0;
		let prevTime = performance.now();
		const render = (now) => {
			const dt = Math.min(.05, (now - prevTime) / 1e3);
			prevTime = now;
			const t = now / 1e3;
			const isOro = currencyRef.current === "oro";
			const spd = speedRef.current;
			ctx.save();
			ctx.scale(dpr, dpr);
			const surfaceY = height * .135;
			const skyGrad = ctx.createLinearGradient(0, 0, 0, surfaceY + 8);
			if (isOro) {
				skyGrad.addColorStop(0, "#072a42");
				skyGrad.addColorStop(1, "#126e94");
			} else {
				skyGrad.addColorStop(0, "#082047");
				skyGrad.addColorStop(1, "#145da0");
			}
			ctx.fillStyle = skyGrad;
			ctx.fillRect(0, 0, width, surfaceY + 8);
			const waterGrad = ctx.createLinearGradient(0, surfaceY, 0, height);
			if (isOro) {
				waterGrad.addColorStop(0, "#17a4cb");
				waterGrad.addColorStop(.28, "#0c7ba8");
				waterGrad.addColorStop(.68, "#074870");
				waterGrad.addColorStop(1, "#04223d");
			} else {
				waterGrad.addColorStop(0, "#2297e3");
				waterGrad.addColorStop(.28, "#0f6cb8");
				waterGrad.addColorStop(.68, "#093e7a");
				waterGrad.addColorStop(1, "#051e42");
			}
			ctx.fillStyle = waterGrad;
			ctx.fillRect(0, surfaceY, width, height - surfaceY);
			ctx.save();
			for (let i = 0; i < 5; i++) {
				const beamX = width * (.14 + i * .2) + Math.sin(t * .35 + i * 1.3) * 26;
				const beamW = 46 + i % 2 * 28;
				const rayGrad = ctx.createLinearGradient(beamX, surfaceY, beamX + 55, height * .85);
				rayGrad.addColorStop(0, isOro ? "rgba(224, 247, 255, 0.17)" : "rgba(186, 230, 253, 0.16)");
				rayGrad.addColorStop(.6, "rgba(125, 211, 252, 0.04)");
				rayGrad.addColorStop(1, "rgba(125, 211, 252, 0)");
				ctx.fillStyle = rayGrad;
				ctx.beginPath();
				ctx.moveTo(beamX - beamW * .35, surfaceY);
				ctx.lineTo(beamX + beamW * .35, surfaceY);
				ctx.lineTo(beamX + beamW * 1.45, height * .9);
				ctx.lineTo(beamX - beamW * .35, height * .9);
				ctx.closePath();
				ctx.fill();
			}
			ctx.restore();
			ctx.fillStyle = isOro ? "rgba(3, 28, 48, 0.72)" : "rgba(5, 24, 56, 0.72)";
			ctx.beginPath();
			ctx.moveTo(0, height);
			ctx.lineTo(0, height * .89);
			ctx.quadraticCurveTo(width * .22, height * .83, width * .48, height * .9);
			ctx.quadraticCurveTo(width * .76, height * .96, width, height * .86);
			ctx.lineTo(width, height);
			ctx.closePath();
			ctx.fill();
			for (const strand of KELP_STRANDS) {
				const baseX = width * strand.xFrac;
				const baseY = height * .98;
				const segH = height * strand.heightFrac / strand.segments;
				ctx.strokeStyle = strand.hue;
				ctx.lineCap = "round";
				ctx.beginPath();
				ctx.moveTo(baseX, baseY);
				let px = baseX;
				let py = baseY;
				for (let s = 1; s <= strand.segments; s++) {
					const nx = baseX + Math.sin(t * 1.65 + strand.phase + s * .55) * (s * 3.1);
					const ny = baseY - s * segH;
					ctx.lineWidth = Math.max(2, strand.width * (1 - s / (strand.segments + 2)));
					ctx.quadraticCurveTo(px, (py + ny) / 2, nx, ny);
					px = nx;
					py = ny;
				}
				ctx.stroke();
			}
			const anim = castAnimRef.current;
			const activeSpecies = anim.job && anim.stage !== "IDLE" && anim.job.outcomeId !== "bota" ? anim.job.outcomeId : null;
			for (const fish of ambientRef.current) {
				fish.x += fish.dir * fish.speed * dt;
				if (fish.dir === 1 && fish.x > 1.14) fish.x = -.14;
				else if (fish.dir === -1 && fish.x < -.14) fish.x = 1.14;
				const drawX = fish.x * width;
				const drawY = (fish.y + Math.sin(t * fish.bobFreq + fish.phase) * fish.bobAmp) * height;
				const subtleTilt = Math.cos(t * fish.bobFreq + fish.phase) * .06 * fish.dir;
				ctx.save();
				if (anim.stage === "RESULT" || anim.stage === "REELING") ctx.globalAlpha = .52;
				else if (activeSpecies && fish.speciesId === activeSpecies) ctx.globalAlpha = .85;
				drawFishProcedural(ctx, fish.speciesId, drawX, drawY, fish.size, fish.dir, t, fish.phase, { tilt: subtleTilt });
				ctx.restore();
			}
			const castDur = 540 / spd;
			const bootCast = anim.job?.outcomeId === "bota";
			const biteDur = (bootCast ? 260 : 620) / spd;
			const reelDur = (bootCast ? 360 : 860) / spd;
			const elapsed = now - anim.stageStart;
			if (anim.job && anim.stage === "CASTING") {
				const p = Math.min(1, elapsed / castDur);
				const ease = 1 - Math.pow(1 - p, 3);
				anim.hookX = .5 + Math.sin(p * Math.PI * 2) * .012;
				anim.hookY = .135 + (anim.targetDepth - .135) * ease;
				anim.surfaceRipple = Math.max(0, 1 - p * 1.4);
				if (Math.random() < .45) bubblesRef.current.push({
					x: anim.hookX + (Math.random() - .5) * .018,
					y: anim.hookY,
					r: 1.4 + Math.random() * 2.2,
					vy: .07 + Math.random() * .04,
					wobble: Math.random() * Math.PI * 2,
					alpha: .55
				});
				if (p === 1) {
					anim.stage = "BITING";
					anim.stageStart = now;
					onPhaseChangeRef.current("BITING");
					fishingSound.playBiteAlert();
				}
			} else if (anim.job && anim.stage === "BITING") {
				const p = Math.min(1, elapsed / biteDur);
				const ease = 1 - Math.pow(1 - p, 3);
				anim.fishX = anim.fishStartX + (anim.hookX - anim.fishStartX) * ease;
				anim.fishY = anim.fishStartY + (anim.hookY - anim.fishStartY) * ease;
				anim.hookX = .5 + (p > .6 ? Math.sin(t * 36) * .012 : 0);
				anim.hookY = anim.targetDepth + (p > .6 ? Math.cos(t * 28) * .01 : 0);
				if (p === 1) {
					anim.stage = "REELING";
					anim.stageStart = now;
					anim.lastReelTick = now;
					onPhaseChangeRef.current("REELING");
					spawnSplashes(anim.hookX * width, anim.hookY * height, 10, "#bae6fd");
				}
			} else if (anim.job && anim.stage === "REELING") {
				const p = Math.min(1, elapsed / reelDur);
				const ease = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
				const spotlightY = .44;
				anim.hookX = .5 + Math.sin(p * Math.PI * 6.5) * .065 * (1 - p * .55);
				anim.hookY = anim.targetDepth + (spotlightY - anim.targetDepth) * ease;
				anim.fishX = anim.hookX;
				anim.fishY = anim.hookY + .025;
				anim.fishDir = Math.cos(p * Math.PI * 6.5) >= 0 ? 1 : -1;
				const tickGap = 115 / spd;
				if (now - anim.lastReelTick >= tickGap) {
					anim.lastReelTick = now;
					fishingSound.playReelClick(p);
				}
				if (Math.random() < .62) bubblesRef.current.push({
					x: anim.fishX + (Math.random() - .5) * .04,
					y: anim.fishY + .02,
					r: 1.8 + Math.random() * 3.1,
					vy: .08 + Math.random() * .05,
					wobble: Math.random() * Math.PI * 2,
					alpha: .6
				});
				if (p === 1) {
					anim.stage = "RESULT";
					anim.stageStart = now;
					anim.hookX = .5;
					anim.hookY = spotlightY;
					anim.fishX = .5;
					anim.fishY = .46;
					anim.fishDir = 1;
					anim.surfaceRipple = 1;
					const isRare = anim.job.outcomeId !== "bota" && [
						"raro",
						"epico",
						"legendario",
						"mitico"
					].includes(SPECIES_MAP[anim.job.outcomeId].rarity);
					spawnSplashes(width * .5, surfaceY + 4, isRare ? 22 : 14, isRare ? "#fef08a" : "#e0f2fe");
					if (!anim.resolved) {
						anim.resolved = true;
						onPhaseChangeRef.current("RESULT");
						onCatchResolvedRef.current(anim.job);
					}
				}
			} else if (anim.stage === "RESULT") {
				anim.surfaceRipple = Math.max(0, anim.surfaceRipple - dt * 1.1);
				anim.hookX = .5;
				anim.hookY = .42 + Math.sin(t * 2.8) * .012;
				anim.fishX = .5;
				anim.fishY = anim.hookY + .025;
			}
			ctx.save();
			ctx.beginPath();
			ctx.moveTo(0, surfaceY);
			for (let x = 0; x <= width; x += 14) {
				const wave = Math.sin(x * .022 + t * 2.3) * 2.8 + Math.cos(x * .045 - t * 1.6) * 1.5;
				ctx.lineTo(x, surfaceY + wave);
			}
			ctx.lineTo(width, surfaceY + 12);
			ctx.lineTo(0, surfaceY + 12);
			ctx.closePath();
			ctx.fillStyle = "rgba(186, 230, 253, 0.22)";
			ctx.fill();
			ctx.beginPath();
			for (let x = 0; x <= width; x += 14) {
				const wave = Math.sin(x * .022 + t * 2.3) * 2.8 + Math.cos(x * .045 - t * 1.6) * 1.5;
				if (x === 0) ctx.moveTo(x, surfaceY + wave);
				else ctx.lineTo(x, surfaceY + wave);
			}
			ctx.strokeStyle = "rgba(224, 242, 254, 0.72)";
			ctx.lineWidth = 2;
			ctx.stroke();
			ctx.restore();
			const topLineX = width * .5;
			const hookPxX = anim.stage === "IDLE" ? topLineX : anim.hookX * width;
			const hookPxY = anim.stage === "IDLE" ? surfaceY + 26 + Math.sin(t * 2.4) * 4 : anim.hookY * height;
			if (anim.surfaceRipple > .02) {
				const ripR = 14 + (1 - anim.surfaceRipple) * 42;
				ctx.strokeStyle = `rgba(224, 242, 254, ${anim.surfaceRipple * .7})`;
				ctx.lineWidth = 1.6;
				ctx.beginPath();
				ctx.ellipse(topLineX, surfaceY + 2, ripR, ripR * .26, 0, 0, Math.PI * 2);
				ctx.stroke();
			}
			ctx.save();
			ctx.strokeStyle = "rgba(241, 245, 249, 0.85)";
			ctx.lineWidth = anim.stage === "REELING" ? 2 : 1.5;
			ctx.beginPath();
			ctx.moveTo(topLineX, 0);
			const ctrlX = anim.stage === "REELING" ? (topLineX + hookPxX) * .5 + (topLineX - hookPxX) * .35 : topLineX + Math.sin(t * 2.2) * 3;
			const ctrlY = hookPxY * .55;
			ctx.quadraticCurveTo(ctrlX, ctrlY, hookPxX, hookPxY);
			ctx.stroke();
			const bobY = surfaceY + Math.sin(t * 3.2) * 2.5 + (anim.stage === "BITING" ? 5 : 0);
			ctx.fillStyle = "#ef4444";
			ctx.beginPath();
			ctx.arc(topLineX, bobY - 2, 6.5, Math.PI, 0);
			ctx.fill();
			ctx.fillStyle = "#fef08a";
			ctx.beginPath();
			ctx.arc(topLineX, bobY - 2, 6.5, 0, Math.PI);
			ctx.fill();
			ctx.strokeStyle = "#78350f";
			ctx.lineWidth = 1.1;
			ctx.beginPath();
			ctx.arc(topLineX, bobY - 2, 6.5, 0, Math.PI * 2);
			ctx.stroke();
			ctx.strokeStyle = "#fde047";
			ctx.lineWidth = 2.4;
			ctx.lineCap = "round";
			ctx.beginPath();
			ctx.moveTo(hookPxX, hookPxY - 4);
			ctx.lineTo(hookPxX, hookPxY + 6);
			ctx.arc(hookPxX - 5, hookPxY + 6, 5, 0, Math.PI, false);
			ctx.lineTo(hookPxX - 8, hookPxY + 3.5);
			ctx.stroke();
			ctx.restore();
			if (anim.job && (anim.stage === "BITING" || anim.stage === "REELING" || anim.stage === "RESULT")) {
				const fx = anim.fishX * width;
				const fy = anim.fishY * height;
				const isBoot = anim.job.outcomeId === "bota";
				const baseSize = isBoot ? 34 : SPECIES_MAP[anim.job.outcomeId].size * 1.25;
				if (anim.stage === "BITING" || anim.stage === "RESULT" && !isBoot) {
					const reticleRadius = anim.stage === "BITING" ? baseSize * 1.55 + Math.sin(t * 14) * 3 : baseSize * 1.72;
					ctx.save();
					ctx.translate(fx, fy);
					ctx.rotate(t * (anim.stage === "BITING" ? 2.4 : .65));
					const rGlow = ctx.createRadialGradient(0, 0, reticleRadius * .2, 0, 0, reticleRadius);
					rGlow.addColorStop(0, "rgba(254, 240, 138, 0.22)");
					rGlow.addColorStop(1, "rgba(254, 240, 138, 0)");
					ctx.fillStyle = rGlow;
					ctx.beginPath();
					ctx.arc(0, 0, reticleRadius, 0, Math.PI * 2);
					ctx.fill();
					ctx.strokeStyle = anim.stage === "BITING" ? "rgba(254, 240, 138, 0.92)" : "rgba(253, 224, 71, 0.62)";
					ctx.lineWidth = anim.stage === "BITING" ? 2.4 : 1.8;
					ctx.setLineDash([12, 9]);
					ctx.beginPath();
					ctx.arc(0, 0, reticleRadius, 0, Math.PI * 2);
					ctx.stroke();
					ctx.restore();
				}
				const puffAmount = anim.job.outcomeId === "globo" ? anim.stage === "BITING" ? .55 : anim.stage === "REELING" ? 1 : .85 : 0;
				const struggle = anim.stage === "REELING" ? 1 : anim.stage === "BITING" ? .55 : .12;
				const tilt = anim.stage === "REELING" ? -.35 * anim.fishDir + Math.sin(t * 22) * .16 : anim.stage === "RESULT" ? Math.sin(t * 3) * .05 : 0;
				drawFishProcedural(ctx, anim.job.outcomeId, fx, fy, baseSize, anim.fishDir, t, .4, {
					struggle,
					puffAmount,
					tilt,
					spotlightGlow: anim.stage === "RESULT"
				});
			}
			for (let i = bubblesRef.current.length - 1; i >= 0; i--) {
				const b = bubblesRef.current[i];
				b.y -= b.vy * dt;
				const bx = b.x * width + Math.sin(t * 2.5 + b.wobble) * 5;
				const by = b.y * height;
				if (by <= surfaceY + 3) {
					if (i < 24) {
						b.y = .92 + Math.random() * .1;
						b.x = Math.random();
					} else bubblesRef.current.splice(i, 1);
					continue;
				}
				ctx.strokeStyle = `rgba(224, 242, 254, ${b.alpha})`;
				ctx.fillStyle = `rgba(255, 255, 255, ${b.alpha * .32})`;
				ctx.lineWidth = 1;
				ctx.beginPath();
				ctx.arc(bx, by, b.r, 0, Math.PI * 2);
				ctx.fill();
				ctx.stroke();
				ctx.fillStyle = `rgba(255, 255, 255, ${b.alpha * .9})`;
				ctx.beginPath();
				ctx.arc(bx - b.r * .32, by - b.r * .32, b.r * .25, 0, Math.PI * 2);
				ctx.fill();
			}
			for (let i = splashesRef.current.length - 1; i >= 0; i--) {
				const d = splashesRef.current[i];
				d.life += dt;
				if (d.life >= d.maxLife) {
					splashesRef.current.splice(i, 1);
					continue;
				}
				d.vy += 420 * dt;
				d.x += d.vx * dt;
				d.y += d.vy * dt;
				const alpha = 1 - d.life / d.maxLife;
				ctx.globalAlpha = alpha;
				ctx.fillStyle = d.color;
				ctx.beginPath();
				ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
				ctx.fill();
				ctx.globalAlpha = 1;
			}
			const vig = ctx.createRadialGradient(width * .5, height * .45, width * .28, width * .5, height * .5, width * .72);
			vig.addColorStop(0, "rgba(0,0,0,0)");
			vig.addColorStop(1, "rgba(2, 12, 27, 0.38)");
			ctx.fillStyle = vig;
			ctx.fillRect(0, 0, width, height);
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
	const showResultBanner = phase === "RESULT" && lastCatch !== null;
	const activeFishName = activeCast && activeCast.outcomeId !== "bota" ? SPECIES_MAP[activeCast.outcomeId].name : null;
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: `relative rounded-[26px] p-[2px] ${isOro ? "ocean-tank-oro" : "ocean-tank-creditos"}`,
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			ref: containerRef,
			onClick: () => {
				if (canCast) onTankClick();
			},
			role: "button",
			tabIndex: 0,
			onKeyDown: (e) => {
				if ((e.key === "Enter" || e.key === " ") && canCast) {
					e.preventDefault();
					onTankClick();
				}
			},
			"aria-label": "Acuario de Pesca Dorada — pulsa para lanzar el anzuelo",
			className: `relative w-full h-[340px] sm:h-[385px] rounded-[24px] overflow-hidden select-none bg-[#04223d] ${canCast ? "cursor-pointer" : "cursor-default"}`,
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsx("canvas", {
					ref: canvasRef,
					className: "block w-full h-full"
				}),
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "pointer-events-none absolute top-3 left-4 right-4 flex items-center justify-between text-[11px] font-medium tracking-wide text-sky-100/80",
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "drop-shadow-sm",
						children: phase === "CASTING" ? "Bajando anzuelo…" : phase === "BITING" ? "¡Pica el anzuelo!" : phase === "REELING" ? "¡Recogiendo captura!" : "Laguna Soleada · 8 especies"
					}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "font-mono tabular-nums text-amber-200/90 drop-shadow-sm",
						children: `Hasta ${formatMult(Math.max(...FISH_SPECIES.map((sp) => sp.multiplier)))}`
					})]
				}),
				phase === "IDLE" && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "pointer-events-none absolute inset-x-0 bottom-4 flex justify-center",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "text-xs sm:text-sm font-medium text-sky-100/85 bg-slate-950/45 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10",
						children: "Pulsa el océano o «Lanzar anzuelo» para pescar"
					})
				}),
				showResultBanner && lastCatch && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "pointer-events-none absolute inset-x-3 sm:inset-x-5 bottom-3 sm:bottom-4 flex justify-center",
					children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: `animate-catch-banner w-full max-w-[440px] rounded-2xl px-4 py-3 backdrop-blur-md border flex items-center justify-between gap-3 ${lastCatch.won ? lastCatch.isNewDiscovery ? "bg-slate-950/78 border-amber-300/60 shadow-[0_12px_36px_rgba(245,158,11,0.3)]" : "bg-slate-950/72 border-emerald-400/45 shadow-[0_12px_32px_rgba(16,185,129,0.22)]" : "bg-slate-950/75 border-rose-400/35 shadow-[0_12px_30px_rgba(0,0,0,0.45)]"}`,
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-3 min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "shrink-0 w-14 h-11 rounded-xl bg-sky-950/70 border border-white/10 flex items-center justify-center",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(FishPortrait, {
									speciesId: lastCatch.outcomeId,
									className: "w-12 h-9"
								})
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [
									lastCatch.isNewDiscovery && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-[10px] font-bold uppercase tracking-[0.14em] text-amber-300 leading-tight mb-0.5",
										children: "¡Nuevo Pez descubierto!"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "font-display font-bold text-sm sm:text-base text-white truncate",
										children: lastCatch.won ? `+${lastCatch.speciesName}` : "Bota Vieja"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "text-xs text-slate-300 flex items-center gap-1.5",
										children: [
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: `font-semibold ${getRarityColorClass(lastCatch.rarity)}`,
												children: lastCatch.won ? SPECIES_MAP[lastCatch.outcomeId].rarityLabel : "Sin premio"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "opacity-45",
												children: "·"
											}),
											/* @__PURE__ */ import_jsx_runtime.jsx("span", {
												className: "font-mono tabular-nums font-bold text-white/95",
												children: lastCatch.won ? formatMult(lastCatch.multiplier) : "0×"
											})
										]
									})
								]
							})]
						}), lastCatch.won ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "shrink-0 text-right",
							children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-end gap-1.5 font-mono tabular-nums font-bold text-base sm:text-lg text-emerald-300",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["+", formatBet(lastCatch.currency, lastCatch.payout)] }), lastCatch.currency === "oro" && /* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
									currency: lastCatch.currency,
									className: "w-4 h-4"
								})]
							}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "text-[10px] text-slate-400",
								children: lastCatch.currency === "oro" ? "Oro" : "Créditos"
							})]
						}) : /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "shrink-0 text-right text-xs font-medium text-rose-200/85",
							children: "Sigue intentando"
						})]
					}, lastCatch.id)
				}),
				phase === "BITING" && activeFishName && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
					className: "pointer-events-none absolute top-10 inset-x-0 flex justify-center",
					children: /* @__PURE__ */ import_jsx_runtime.jsx("span", {
						className: "animate-result-pop text-xs font-display font-bold tracking-wide text-amber-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]",
						children: "¡Algo grande muerde el anzuelo!"
					})
				})
			]
		})
	});
};
FISH_SPECIES.length;
// src/components/FishingPanels.tsx
var FishingCompanionPanel = ({ currency, discovered, history, stats, onRefill, onReset, compact = false }) => {
	const [tab, setTab] = import_react.useState("especies");
	const isOro = currency === "oro";
	const discoveredCount = FISH_SPECIES.filter((sp) => (discovered[sp.id] ?? 0) > 0).length;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `rounded-3xl bg-slate-950/65 backdrop-blur-xl border flex flex-col ${isOro ? "border-amber-400/20" : "border-sky-400/20"} ${compact ? "max-h-[72vh]" : "h-full"}`,
		children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
			className: "p-2 border-b border-white/[0.07]",
			children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "grid grid-cols-2 gap-1 rounded-2xl bg-slate-900/80 p-1",
				children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setTab("especies"),
					className: `flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${tab === "especies" ? isOro ? "bg-gradient-to-b from-amber-300/20 to-amber-500/15 text-amber-200 border border-amber-300/30" : "bg-gradient-to-b from-sky-300/20 to-blue-500/15 text-sky-200 border border-sky-300/30" : "text-slate-400 hover:text-slate-200 border border-transparent"}`,
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-3.5 h-3.5" }),
						/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Especies" }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("span", {
							className: "font-mono text-[11px] opacity-80",
							children: [
								discoveredCount,
								"/",
								FISH_SPECIES.length
							]
						})
					]
				}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
					type: "button",
					onClick: () => setTab("historial"),
					className: `flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${tab === "historial" ? isOro ? "bg-gradient-to-b from-amber-300/20 to-amber-500/15 text-amber-200 border border-amber-300/30" : "bg-gradient-to-b from-sky-300/20 to-blue-500/15 text-sky-200 border border-sky-300/30" : "text-slate-400 hover:text-slate-200 border border-transparent"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsx(History, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Historial" })]
				})]
			})
		}), tab === "especies" ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex-1 overflow-y-auto px-3 py-3 space-y-1.5",
			children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
				className: "px-1.5 pb-1.5 flex items-center justify-between text-[11px] text-slate-400",
				children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Enciclopedia marina" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", {
					className: "font-mono tabular-nums text-slate-300",
					children: [
						discoveredCount,
						" de ",
						FISH_SPECIES.length,
						" descubiertas"
					]
				})]
			}), FISH_SPECIES.map((sp) => {
				const count = discovered[sp.id] ?? 0;
				const unlocked = count > 0;
				return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: `rounded-2xl px-3 py-2.5 flex items-center justify-between gap-2.5 border transition-colors ${unlocked ? "bg-slate-900/65 border-white/[0.08]" : "bg-slate-900/35 border-white/[0.04]"}`,
					children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2.5 min-w-0",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: `shrink-0 w-12 h-9 rounded-xl flex items-center justify-center ${unlocked ? "bg-sky-950/75" : "bg-slate-900/80"}`,
							children: /* @__PURE__ */ import_jsx_runtime.jsx(FishPortrait, {
								speciesId: sp.id,
								className: "w-11 h-8",
								silhouette: !unlocked
							})
						}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: `text-xs font-semibold truncate ${unlocked ? "text-white" : "text-slate-400"}`,
								children: sp.name
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "text-[11px] text-slate-400 flex items-center gap-1.5 truncate",
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: `font-medium ${getRarityColorClass(sp.rarity)}`,
										children: sp.rarityLabel
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "opacity-40",
										children: "·"
									}),
									/* @__PURE__ */ import_jsx_runtime.jsx("span", {
										className: "truncate",
										children: sp.habitat
									})
								]
							})]
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "shrink-0 text-right",
						children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "font-mono tabular-nums text-xs font-bold text-amber-200",
							children: formatMult(sp.multiplier)
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "font-mono tabular-nums text-[10px] text-slate-400",
							children: unlocked ? `×${count}` : "Sin capturar"
						})]
					})]
				}, sp.id);
			})]
		}) : /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "flex-1 flex flex-col min-h-0",
			children: [
				/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "grid grid-cols-3 divide-x divide-white/[0.06] border-b border-white/[0.07] py-3 px-2 text-center",
					children: [
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-[10px] uppercase tracking-wider text-slate-400",
							children: "Lances"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "font-mono tabular-nums text-sm font-bold text-white mt-0.5",
							children: stats.totalCasts
						})] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "text-[10px] uppercase tracking-wider text-slate-400",
							children: "Capturas"
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "font-mono tabular-nums text-sm font-bold text-emerald-300 mt-0.5",
							children: stats.totalCatches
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
							"Aún no has lanzado el anzuelo.",
							/* @__PURE__ */ import_jsx_runtime.jsx("br", {}),
							"Tus capturas aparecerán aquí."
						]
					}) : history.map((item) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "rounded-xl px-2.5 py-2 bg-slate-900/55 border border-white/[0.06] flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "flex items-center gap-2 min-w-0",
							children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
								className: "shrink-0 w-10 h-7 rounded-lg bg-sky-950/65 flex items-center justify-center",
								children: /* @__PURE__ */ import_jsx_runtime.jsx(FishPortrait, {
									speciesId: item.outcomeId,
									className: "w-9 h-6"
								})
							}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "min-w-0",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "text-xs font-semibold text-white truncate",
									children: item.speciesName
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "text-[10px] text-slate-400 font-mono tabular-nums",
									children: [
										"Apuesta ",
										formatBet(item.currency, item.bet),
										" ·",
										" ",
										item.won ? formatMult(item.multiplier) : "0×"
									]
								})]
							})]
						}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
							className: "shrink-0 text-right",
							children: item.won ? /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "flex items-center justify-end gap-1 font-mono tabular-nums text-xs font-bold text-emerald-300",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: ["+", formatBet(item.currency, item.payout)] }), item.currency === "oro" && /* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
									currency: item.currency,
									className: "w-3.5 h-3.5"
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
var FishingRulesModal = ({ open, onClose }) => {
	if (!open) return null;
	return /* @__PURE__ */ import_jsx_runtime.jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md",
		onClick: onClose,
		role: "dialog",
		"aria-modal": "true",
		"aria-label": "Cómo se juega a Pesca Dorada",
		children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
			className: "w-full max-w-lg max-h-[88vh] overflow-y-auto rounded-3xl bg-[#091829] border border-sky-300/25 shadow-2xl p-5 sm:p-6 text-slate-100",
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
								children: "1. Lanza el anzuelo:"
							}),
							" Elige tu apuesta (",
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono text-amber-200",
								children: "10 · 25 · 50 · 100"
							}),
							") en modo",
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
								children: "Lanzar anzuelo"
							}),
							", toca el océano o presiona",
							" ",
							/* @__PURE__ */ import_jsx_runtime.jsx("span", {
								className: "font-mono text-white",
								children: "Espacio"
							}),
							"."
						] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("p", { children: [/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
							className: "text-white",
							children: "2. Especies y multiplicadores:"
						}), " Cada pez multiplica tu apuesta según su rareza y se desbloquea en tu enciclopedia:"] }),
						/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
							className: "grid grid-cols-2 gap-2 pt-0.5",
							children: [FISH_SPECIES.map((sp) => /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "rounded-2xl bg-slate-900/75 border border-white/[0.08] px-2.5 py-2 flex items-center gap-2.5",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
									className: "shrink-0 w-12 h-9 rounded-xl bg-sky-950/80 flex items-center justify-center",
									children: /* @__PURE__ */ import_jsx_runtime.jsx(FishPortrait, {
										speciesId: sp.id,
										className: "w-11 h-8"
									})
								}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "min-w-0 flex-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "text-xs font-semibold text-white truncate",
										children: sp.name
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex items-center justify-between gap-1 text-[11px] mt-0.5",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: `font-medium truncate ${getRarityColorClass(sp.rarity)}`,
											children: sp.rarityLabel
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
											className: "font-mono tabular-nums font-bold text-amber-200",
											children: formatMult(sp.multiplier)
										})]
									})]
								})]
							}, sp.id)), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: "col-span-2 rounded-2xl bg-rose-950/25 border border-rose-400/20 px-3 py-2 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "flex items-center gap-2.5 min-w-0",
									children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
										className: "shrink-0 w-12 h-9 rounded-xl bg-slate-900/85 flex items-center justify-center",
										children: /* @__PURE__ */ import_jsx_runtime.jsx(FishPortrait, {
											speciesId: "bota",
											className: "w-10 h-8"
										})
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "text-xs font-semibold text-rose-200",
											children: "Bota Vieja"
										}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
											className: "text-[11px] text-slate-400",
											children: "Captura fallida — sin premio en ese lance"
										})]
									})]
								}), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-mono tabular-nums text-xs font-bold text-rose-300 shrink-0",
									children: "0×"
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
								" Desde la pestaña",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("strong", {
									className: "text-white",
									children: "Automático"
								}),
								" programa",
								" ",
								/* @__PURE__ */ import_jsx_runtime.jsx("span", {
									className: "font-mono text-white",
									children: "10×, 20× o 30×"
								}),
								" lances seguidos con velocidad ",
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
					children: "¡Entendido, a pescar!"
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
export function PescaDoradaGame(props: PescaDoradaProps) {
	// Los saldos y los pagos son los de Home Cash; aquí solo se maneja la jugada.
	const latestRef = import_react.useRef(props);
	latestRef.current = props;
	const pendingCastRef = import_react.useRef(false);
	const [persisted, setPersisted] = import_react.useState(() => normalizeBet(loadPersistedFishingState()));
	const [phase, setPhase] = import_react.useState("IDLE");
	const [activeCast, setActiveCast] = import_react.useState(null);
	const [lastCatch, setLastCatch] = import_react.useState(null);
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
	const castSeqRef = import_react.useRef(1);
	const autoTimerRef = import_react.useRef(null);
	const stateRef = import_react.useRef(persisted);
	const phaseRef = import_react.useRef(phase);
	const autoActiveRef = import_react.useRef(autoActive);
	const autoRemainingRef = import_react.useRef(autoRemaining);
	import_react.useEffect(() => {
		stateRef.current = persisted;
		savePersistedFishingState(persisted);
		fishingSound.setEnabled(persisted.soundEnabled);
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
	}, []);
	import_react.useEffect(() => {
		return () => {
			if (autoTimerRef.current !== null) window.clearTimeout(autoTimerRef.current);
		};
	}, []);
	const isBusy = phase === "CASTING" || phase === "BITING" || phase === "REELING";
	const currentBalance = persisted.currency === "oro" ? props.user.coins : props.user.balance;
	const canAfford = currentBalance >= persisted.bet;
	const isOro = persisted.currency === "oro";
	const triggerCast = import_react.useCallback(() => {
		const cur = stateRef.current;
		if (pendingCastRef.current) return false;
		if (phaseRef.current === "CASTING" || phaseRef.current === "BITING" || phaseRef.current === "REELING") return false;
		const betKind = cur.currency === "oro" ? "coins" : "cash";
		const balance = cur.currency === "oro" ? latestRef.current.user.coins : latestRef.current.user.balance;
		if (balance < cur.bet) {
			stopAutoPlay();
			return false;
		}
		const outcomeId = rollFishingOutcome(cur.currency);
		const isNewDiscovery = outcomeId !== "bota" && (cur.discovered[outcomeId] ?? 0) === 0;
		const summary = outcomeId === "bota" ? "Pesca Dorada · sin premio" : `Pesca Dorada · ${SPECIES_MAP[outcomeId].name}`;
		pendingCastRef.current = true;
		latestRef.current
			.onStartRound({ betKind, stakeAmount: cur.bet, summary })
			.then((roundId) => {
				pendingCastRef.current = false;
				if (!roundId) {
					stopAutoPlay();
					return;
				}
				setActiveCast({
					castId: castSeqRef.current++,
					outcomeId,
					bet: cur.bet,
					currency: cur.currency,
					isNewDiscovery,
					roundId
				});
			})
			.catch((err) => {
				pendingCastRef.current = false;
				stopAutoPlay();
				latestRef.current.onToast(err instanceof Error ? err.message : "No se pudo iniciar la jugada.");
			});
		return true;
	}, [stopAutoPlay]);
	const handleCatchResolved = import_react.useCallback((cast) => {
		const cur = stateRef.current;
		const record = createCatchRecord({
			currency: cast.currency,
			bet: cast.bet,
			outcomeId: cast.outcomeId,
			discovered: cur.discovered
		});
		setLastCatch(record);
		const isCoins = cast.currency === "oro";
		latestRef.current
			.onSettleRound({
				roundId: cast.roundId,
				betKind: isCoins ? "coins" : "cash",
				stakeAmount: cast.bet,
				outcome: record.won ? "won" : "lost",
				multiplierBps: Math.round(record.multiplier * 100),
				payoutAmount: isCoins ? 0 : record.payout,
				coinReward: isCoins ? record.payout : 0,
				summary: record.won ? `Pesca Dorada · ${record.speciesName} · ${record.multiplier}×` : "Pesca Dorada · sin premio"
			})
			.catch(() => undefined);
		setPersisted((prev) => {
			const nextDiscovered = { ...prev.discovered };
			if (record.won && record.outcomeId !== "bota") {
				const spId = record.outcomeId;
				nextDiscovered[spId] = (nextDiscovered[spId] ?? 0) + 1;
			}
			const nextStreak = record.won ? prev.stats.currentStreak + 1 : 0;
			return {
				...prev,
				discovered: nextDiscovered,
				history: [record, ...prev.history].slice(0, 40),
				stats: {
					totalCasts: prev.stats.totalCasts + 1,
					totalCatches: prev.stats.totalCatches + (record.won ? 1 : 0),
					biggestMultiplier: Math.max(prev.stats.biggestMultiplier, record.multiplier),
					biggestPayout: Math.max(prev.stats.biggestPayout, record.payout),
					totalWagered: prev.stats.totalWagered + record.bet,
					totalWon: prev.stats.totalWon + record.payout,
					currentStreak: nextStreak,
					bestStreak: Math.max(prev.stats.bestStreak, nextStreak)
				}
			};
		});
		if (record.won && record.outcomeId !== "bota") {
			const rarity = SPECIES_MAP[record.outcomeId].rarity;
			fishingSound.playCatchFanfare(rarity);
			const intensity = rarity === "mitico" || rarity === "legendario" ? "jackpot" : rarity === "epico" || rarity === "raro" ? "big" : "small";
			setBurst((b) => ({
				key: b.key + 1,
				intensity
			}));
		} else fishingSound.playBootMiss();
		if (autoActiveRef.current) {
			const nextRemaining = autoRemainingRef.current - 1;
			setAutoRemaining(nextRemaining);
			if (nextRemaining <= 0) stopAutoPlay();
			else {
				const pauseMs = Math.round((!record.won ? 250 : record.isNewDiscovery ? 1050 : 720) / stateRef.current.speed);
				autoTimerRef.current = window.setTimeout(() => {
					if (!autoActiveRef.current) return;
					if (!triggerCast()) stopAutoPlay();
				}, pauseMs);
			}
		}
	}, [stopAutoPlay, triggerCast]);
	const startAutoPlay = () => {
		if (isBusy || !canAfford) return;
		fishingSound.playSelect(660);
		setAutoActive(true);
		setAutoRemaining(autoTarget);
		autoActiveRef.current = true;
		autoRemainingRef.current = autoTarget;
		triggerCast();
	};
	const handleCurrencyChange = (next) => {
		if (isBusy || autoActive || persisted.currency === next) return;
		fishingSound.playSelect(next === "oro" ? 580 : 680);
		setPersisted((prev) => normalizeBet({
			...prev,
			currency: next
		}));
	};
	const handleBetChange = (bet) => {
		if (isBusy || autoActive) return;
		fishingSound.playSelect(540 + bet * 1.8);
		setPersisted((prev) => ({
			...prev,
			bet
		}));
	};
	const handleSpeedChange = (speed) => {
		fishingSound.playSelect(620 + speed * 80);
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
		setActiveCast(null);
		setLastCatch(null);
		setPersisted((prev) => ({ ...prev, discovered: { ...DEFAULT_DISCOVERED }, history: [], stats: { ...DEFAULT_FISHING_STATS } }));
		fishingSound.playSelect(460);
	};
	import_react.useEffect(() => {
		const onKeyDown = (e) => {
			if (e.key === "Escape") {
				setRulesOpen(false);
				setDrawerOpen(false);
				return;
			}
			if (e.code === "Space" && !rulesOpen && !drawerOpen) {
				const tag = e.target?.tagName;
				if (tag === "INPUT" || tag === "TEXTAREA" || tag === "BUTTON") return;
				e.preventDefault();
				if (autoActiveRef.current) stopAutoPlay();
				else triggerCast();
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [
		rulesOpen,
		drawerOpen,
		stopAutoPlay,
		triggerCast
	]);
	const discoveredCount = FISH_SPECIES.filter((sp) => (persisted.discovered[sp.id] ?? 0) > 0).length;
	return /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
		className: `min-h-screen text-slate-100 transition-colors duration-500 ${isOro ? "ocean-bg-oro" : "ocean-bg-creditos"}`,
		children: [
			/* @__PURE__ */ import_jsx_runtime.jsx("style", { children: PESCA_CSS }),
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
						}), /* @__PURE__ */ import_jsx_runtime.jsx(FishingBrandIcon, { className: "w-9 h-9 sm:w-10 sm:h-10 shrink-0" }), /* @__PURE__ */ import_jsx_runtime.jsx("h1", {
							className: "font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white truncate",
							children: "Pesca Dorada"
						})]
					}), /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => setDrawerOpen(true),
								className: "lg:hidden inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-slate-900/75 hover:bg-slate-800/85 border border-white/10 text-xs font-semibold text-slate-200 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(BookOpen, { className: "w-3.5 h-3.5 text-amber-300" }), /* @__PURE__ */ import_jsx_runtime.jsxs("span", { children: [
									discoveredCount,
									"/",
									FISH_SPECIES.length
								] })]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
								type: "button",
								onClick: () => {
									fishingSound.playSelect(640);
									setRulesOpen(true);
								},
								className: "inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-slate-900/75 hover:bg-slate-800/85 border border-white/10 text-xs font-semibold text-slate-200 transition-colors cursor-pointer",
								children: [/* @__PURE__ */ import_jsx_runtime.jsx(CircleQuestionMark, { className: "w-3.5 h-3.5 text-sky-300" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", {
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
								className: "w-9 h-9 rounded-xl bg-slate-900/75 hover:bg-slate-800/85 border border-white/10 flex items-center justify-center text-slate-200 transition-colors cursor-pointer",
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
								className: "rounded-2xl bg-slate-950/65 backdrop-blur-xl border border-white/[0.08] p-2 flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
									className: "inline-grid grid-cols-2 gap-1 rounded-xl bg-slate-900/90 p-1",
									children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										disabled: isBusy || autoActive,
										onClick: () => handleCurrencyChange("oro"),
										className: `flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer disabled:opacity-60 ${isOro ? "bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 text-slate-950 shadow-[0_2px_12px_rgba(245,158,11,0.35)]" : "text-slate-300 hover:text-white"}`,
										children: [/* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
											currency: "oro",
											size: 16
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Oro" })]
									}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										disabled: isBusy || autoActive,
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
										children: [persisted.currency === "oro" && /* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
											currency: persisted.currency,
											size: 18
										}), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: formatBet(persisted.currency, currentBalance) })]
									})]
								})]
							}),
							/* @__PURE__ */ import_jsx_runtime.jsx(FishingOceanCanvas, {
								currency: persisted.currency,
								phase,
								activeCast,
								lastCatch,
								speed: persisted.speed,
								canCast: !isBusy && !autoActive && canAfford,
								onPhaseChange: setPhase,
								onCatchResolved: handleCatchResolved,
								onTankClick: () => {
									if (!isBusy && !autoActive && canAfford) triggerCast();
								}
							}),
							/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
								className: `rounded-3xl bg-slate-950/70 backdrop-blur-xl border p-4 space-y-4 ${isOro ? "border-amber-400/20" : "border-sky-400/20"}`,
								children: [
									/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
										className: "flex flex-col sm:flex-row sm:items-center justify-between gap-3",
										children: [/* @__PURE__ */ import_jsx_runtime.jsxs("div", {
											className: "inline-grid grid-cols-2 gap-1 rounded-xl bg-slate-900/90 p-1 sm:w-[210px]",
											children: [/* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "button",
												disabled: autoActive,
												onClick: () => {
													fishingSound.playSelect(580);
													setConsoleTab("manual");
												},
												className: `flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50 ${consoleTab === "manual" ? "bg-white/[0.11] text-white" : "text-slate-400 hover:text-slate-200"}`,
												children: [/* @__PURE__ */ import_jsx_runtime.jsx(Play, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ import_jsx_runtime.jsx("span", { children: "Manual" })]
											}), /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
												type: "button",
												onClick: () => {
													fishingSound.playSelect(640);
													setConsoleTab("auto");
												},
												className: `flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${consoleTab === "auto" ? "bg-white/[0.11] text-white" : "text-slate-400 hover:text-slate-200"}`,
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
														disabled: isBusy || autoActive,
														onClick: () => handleBetChange(amount),
														className: `h-9 rounded-xl font-mono tabular-nums text-xs font-bold flex items-center justify-center gap-1 transition-all cursor-pointer disabled:opacity-50 ${active ? isOro ? "bg-amber-400/20 text-amber-200 border border-amber-300/55 shadow-[0_0_16px_rgba(245,158,11,0.2)]" : "bg-sky-400/20 text-sky-200 border border-sky-300/55 shadow-[0_0_16px_rgba(56,189,248,0.2)]" : "bg-slate-900/80 text-slate-300 border border-white/[0.07] hover:border-white/20 hover:text-white"}`,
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
												children: "Lances automáticos"
											}), /* @__PURE__ */ import_jsx_runtime.jsx("div", {
												className: "grid grid-cols-3 gap-1.5",
												children: AUTO_COUNTS.map((count) => {
													return /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
														type: "button",
														disabled: autoActive,
														onClick: () => {
															fishingSound.playSelect(590);
															setAutoTarget(count);
														},
														className: `h-9 rounded-xl font-mono tabular-nums text-xs font-bold transition-all cursor-pointer disabled:opacity-50 ${autoTarget === count ? isOro ? "bg-amber-400/20 text-amber-200 border border-amber-300/50" : "bg-sky-400/20 text-sky-200 border border-sky-300/50" : "bg-slate-900/80 text-slate-300 border border-white/[0.07] hover:border-white/20"}`,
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
														className: `h-9 rounded-xl font-mono tabular-nums text-xs font-bold transition-all cursor-pointer ${selected ? isOro ? "bg-amber-400/20 text-amber-200 border border-amber-300/50" : "bg-sky-400/20 text-sky-200 border border-sky-300/50" : "bg-slate-900/80 text-slate-300 border border-white/[0.07] hover:border-white/20"}`,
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
										disabled: isBusy,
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
									}) : /* @__PURE__ */ import_jsx_runtime.jsxs("button", {
										type: "button",
										disabled: isBusy,
										onClick: () => triggerCast(),
										className: `relative overflow-hidden w-full h-13 rounded-2xl font-display font-extrabold text-base text-slate-950 transition active:scale-[0.99] disabled:opacity-65 flex items-center justify-center gap-2.5 cursor-pointer ${isOro ? "bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:brightness-105 shadow-[0_8px_30px_rgba(245,158,11,0.38)]" : "bg-gradient-to-b from-sky-300 via-sky-400 to-blue-500 hover:brightness-105 shadow-[0_8px_30px_rgba(56,189,248,0.38)]"}`,
										children: [/* @__PURE__ */ import_jsx_runtime.jsx("span", { children: isBusy ? phase === "CASTING" ? "Lanzando anzuelo…" : phase === "BITING" ? "¡Pica el anzuelo!" : "Recogiendo captura…" : `Lanzar anzuelo · ${formatBet(persisted.currency, persisted.bet)}` }), !isBusy && persisted.currency === "oro" && /* @__PURE__ */ import_jsx_runtime.jsx(CoinCurrencyIcon, {
											currency: persisted.currency,
											size: 18
										})]
									})
								]
							})
						]
					}), /* @__PURE__ */ import_jsx_runtime.jsx("aside", {
						className: "hidden lg:block lg:h-[632px]",
						children: /* @__PURE__ */ import_jsx_runtime.jsx(FishingCompanionPanel, {
							currency: persisted.currency,
							discovered: persisted.discovered,
							history: persisted.history,
							stats: persisted.stats,
							onRefill: handleRefill,
							onReset: handleReset
						})
					})]
				})]
			}),
			drawerOpen && /* @__PURE__ */ import_jsx_runtime.jsx("div", {
				className: "lg:hidden fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-3",
				onClick: () => setDrawerOpen(false),
				children: /* @__PURE__ */ import_jsx_runtime.jsxs("div", {
					className: "w-full max-w-md space-y-2",
					onClick: (e) => e.stopPropagation(),
					children: [/* @__PURE__ */ import_jsx_runtime.jsx("div", {
						className: "flex justify-end",
						children: /* @__PURE__ */ import_jsx_runtime.jsx("button", {
							type: "button",
							onClick: () => setDrawerOpen(false),
							className: "w-9 h-9 rounded-xl bg-slate-900/90 border border-white/15 flex items-center justify-center text-slate-200 cursor-pointer",
							"aria-label": "Cerrar panel",
							children: /* @__PURE__ */ import_jsx_runtime.jsx(X, { className: "w-4 h-4" })
						})
					}), /* @__PURE__ */ import_jsx_runtime.jsx(FishingCompanionPanel, {
						currency: persisted.currency,
						discovered: persisted.discovered,
						history: persisted.history,
						stats: persisted.stats,
						onRefill: handleRefill,
						onReset: handleReset,
						compact: true
					})]
				})
			}),
			/* @__PURE__ */ import_jsx_runtime.jsx(FishingRulesModal, {
				open: rulesOpen,
				onClose: () => setRulesOpen(false)
			})
		]
	});
}
// src/main.tsx
