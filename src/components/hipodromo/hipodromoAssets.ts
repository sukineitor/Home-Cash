// Hipódromo VIP: diseño de referencia integrado en Home Cash.
// CSS y marcado generados desde el código de referencia; todos los selectores
// están bajo .hipodromo-root para no afectar al resto de la app.
export const HIPODROMO_CSS = `.hipodromo-root{--font-display: 'Outfit', system-ui, -apple-system, sans-serif;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --font-mono: 'JetBrains Mono', ui-monospace, monospace;}.hipodromo-root *,.hipodromo-root *::before,.hipodromo-root *::after{box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-tap-highlight-color: transparent;}.hipodromo-root button{font-family: inherit;
      border: none;
      background: none;
      color: inherit;
      cursor: pointer;}.hipodromo-root button:disabled{cursor: default;}.hipodromo-root .tabular{font-variant-numeric: tabular-nums;}.hipodromo-root{position: relative;
      height: 100dvh;
      width: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      transition: background 0.45s ease;}.hipodromo-root.mode-oro{background:
        radial-gradient(ellipse 78% 42% at 50% 0%, rgba(217, 119, 6, 0.22) 0%, transparent 62%),
        radial-gradient(ellipse 60% 48% at 14% 88%, rgba(22, 101, 52, 0.24) 0%, transparent 62%),
        radial-gradient(ellipse 60% 48% at 86% 88%, rgba(120, 53, 15, 0.26) 0%, transparent 62%),
        linear-gradient(180deg, #1d120b 0%, #140d09 55%, #0c0705 100%);}.hipodromo-root.mode-creditos{background:
        radial-gradient(ellipse 78% 42% at 50% 0%, rgba(14, 165, 233, 0.24) 0%, transparent 62%),
        radial-gradient(ellipse 60% 48% at 14% 88%, rgba(22, 101, 52, 0.2) 0%, transparent 62%),
        radial-gradient(ellipse 60% 48% at 86% 88%, rgba(30, 64, 175, 0.24) 0%, transparent 62%),
        linear-gradient(180deg, #0d1628 0%, #09101d 55%, #050912 100%);}.hipodromo-root #fx-canvas{position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 60;}.hipodromo-root header{position: relative;
      z-index: 20;
      width: 100%;
      max-width: 1024px;
      margin: 0 auto;
      padding: 8px 12px 4px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-shrink: 0;}.hipodromo-root .brand{display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;}.hipodromo-root .brand-icon{width: 34px;
      height: 34px;
      border-radius: 50%;
      background: linear-gradient(135deg, #fde68a 0%, #f59e0b 52%, #92400e 100%);
      padding: 2px;
      box-shadow: 0 3px 12px rgba(245, 158, 11, 0.4);}.hipodromo-root .brand-icon-inner{width: 100%;
      height: 100%;
      border-radius: 50%;
      background: #19120b;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;}.hipodromo-root .brand-title{font-family: var(--font-display);
      font-weight: 800;
      font-size: 15px;
      color: #fffbeb;
      white-space: nowrap;}.hipodromo-root .wallet-cluster{display: flex;
      align-items: center;
      gap: 6px;}.hipodromo-root .wallet-switch{display: flex;
      align-items: center;
      padding: 2px;
      border-radius: 12px;
      background: rgba(0, 0, 0, 0.5);
      border: 1px solid rgba(255, 255, 255, 0.14);}.hipodromo-root .wallet-btn{display: flex;
      align-items: center;
      gap: 5px;
      padding: 6px 10px;
      border-radius: 9px;
      font-size: 12px;
      font-weight: 700;
      white-space: nowrap;
      transition: background 0.16s ease, color 0.16s ease;}.hipodromo-root .wallet-btn.oro{color: rgba(253, 230, 138, 0.85);}.hipodromo-root .wallet-btn.oro.active{background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%);
      color: #1c1917;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);}.hipodromo-root .wallet-btn.creditos{color: rgba(186, 230, 253, 0.85);}.hipodromo-root .wallet-btn.creditos.active{background: linear-gradient(180deg, #7dd3fc 0%, #0ea5e9 100%);
      color: #082f49;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);}.hipodromo-root .wallet-label{display: none;}.hipodromo-root .wallet-val{font-family: var(--font-mono); font-weight: 800;}.hipodromo-root .btn-reload{height: 36px;
      padding: 0 10px;
      border-radius: 11px;
      background: rgba(16, 185, 129, 0.2);
      border: 1px solid rgba(52, 211, 153, 0.42);
      color: #a7f3d0;
      font-family: var(--font-mono);
      font-weight: 800;
      font-size: 12px;
      white-space: nowrap;
      flex-shrink: 0;}.hipodromo-root .btn-reload:hover:not(:disabled){background: rgba(16, 185, 129, 0.35);}.hipodromo-root .btn-reload:disabled{opacity: 0.45;}.hipodromo-root .header-actions{display: flex;
      align-items: center;
      gap: 5px;
      flex-shrink: 0;}.hipodromo-root .icon-btn{width: 36px;
      height: 36px;
      border-radius: 11px;
      background: rgba(0, 0, 0, 0.45);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: center;}.hipodromo-root .icon-btn:hover{background: rgba(0, 0, 0, 0.65);}.hipodromo-root .icon-btn.accent{color: #fcd34d;}.hipodromo-root main{position: relative;
      z-index: 10;
      flex: 1;
      min-height: 0;
      width: 100%;
      max-width: 1024px;
      margin: 0 auto;
      padding: 4px 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;}.hipodromo-root .brass-frame{flex: 1.15;
      min-height: 170px;
      border-radius: 16px;
      padding: 6px;
      background: linear-gradient(180deg, #b89448 0%, #7f6127 18%, #523b16 55%, #2e200b 100%);
      border: 1.5px solid rgba(254, 240, 138, 0.48);
      box-shadow: 0 9px 0 #180f06, 0 18px 40px rgba(0, 0, 0, 0.8), inset 0 1px 0 rgba(255, 248, 212, 0.55);
      display: flex;
      flex-direction: column;
      gap: 6px;}.hipodromo-root .history-bar{display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 0 4px;}.hipodromo-root .bead-list{flex: 1;
      display: flex;
      align-items: center;
      gap: 5px;
      overflow-x: auto;
      padding: 2px 0;
      scrollbar-width: none;}.hipodromo-root .bead-list::-webkit-scrollbar{display: none;}.hipodromo-root .hist-bead{width: 24px;
      height: 24px;
      border-radius: 50%;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-weight: 900;
      font-size: 11px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.55), inset 0 1px 1px rgba(255, 255, 255, 0.5);}.hipodromo-root .hist-bead.newest{box-shadow: 0 0 0 2px #fef08a, 0 2px 6px rgba(0, 0, 0, 0.65);
      animation: beadPop 0.36s cubic-bezier(0.16, 1, 0.3, 1);}.hipodromo-root .btn-trend-mini{height: 28px;
      padding: 0 10px;
      border-radius: 8px;
      background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%);
      color: #1c1917;
      border: 1px solid rgba(254, 243, 199, 0.78);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;}.hipodromo-root .track-viewport{position: relative;
      flex: 1;
      min-height: 126px;
      border-radius: 12px;
      overflow: hidden;
      background: #1e3a29;
      border: 1px solid rgba(0, 0, 0, 0.6);
      box-shadow: inset 0 2px 10px rgba(0, 0, 0, 0.55);}.hipodromo-root #track-canvas{width: 100%;
      height: 100%;
      display: block;}.hipodromo-root .banner-overlay{position: absolute;
      inset: 0;
      z-index: 20;
      display: none;
      align-items: center;
      justify-content: center;
      pointer-events: none;}.hipodromo-root .banner-overlay.show{display: flex;}.hipodromo-root .start-ribbon{padding: 10px 38px;
      border-radius: 999px;
      background: linear-gradient(90deg, rgba(153, 27, 27, 0) 0%, rgba(220, 38, 38, 0.95) 28%, rgba(220, 38, 38, 0.95) 72%, rgba(153, 27, 27, 0) 100%);
      border-top: 2px solid #fcd34d;
      border-bottom: 2px solid #fcd34d;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.65);
      font-family: var(--font-display);
      font-weight: 900;
      font-style: italic;
      font-size: 22px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #fde68a;
      text-shadow: 0 3px 4px rgba(0, 0, 0, 0.85);
      animation: startBannerAnim 1.05s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.hipodromo-root .bang-pill{padding: 8px 28px;
      border-radius: 16px;
      background: linear-gradient(90deg, #f59e0b 0%, #fde047 50%, #f97316 100%);
      border: 2px solid #ffffff;
      box-shadow: 0 0 34px rgba(253, 224, 71, 0.95);
      font-family: var(--font-display);
      font-weight: 900;
      font-style: italic;
      font-size: 24px;
      letter-spacing: 0.05em;
      color: #1c1917;
      text-transform: uppercase;
      animation: modalPop 0.34s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.hipodromo-root .commentary-ticker{position: absolute;
      top: 8px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 22;
      display: none;
      max-width: 92%;
      padding: 4px 14px;
      border-radius: 8px;
      background: rgba(0, 0, 0, 0.68);
      border: 1px solid rgba(252, 211, 77, 0.45);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 11px;
      color: #fde68a;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      pointer-events: none;}.hipodromo-root .commentary-ticker.show{display: block;}.hipodromo-root .result-overlay{position: absolute;
      inset: 0;
      z-index: 30;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 8px;
      background: rgba(0, 0, 0, 0.48);
      cursor: pointer;}.hipodromo-root .result-overlay.show{display: flex;}.hipodromo-root .win-banner{position: relative;
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 12px 22px;
      border-radius: 18px;
      background: linear-gradient(90deg, rgba(92, 12, 12, 0.96) 0%, rgba(153, 27, 27, 0.96) 50%, rgba(69, 10, 10, 0.96) 100%);
      border: 2px solid #fcd34d;
      box-shadow: 0 18px 48px rgba(0, 0, 0, 0.88), 0 0 28px rgba(251, 191, 36, 0.45);
      overflow: hidden;
      animation: modalPop 0.46s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.hipodromo-root .win-rays{position: absolute;
      inset: -96px;
      opacity: 0.55;
      pointer-events: none;
      background: repeating-conic-gradient(from 0deg, rgba(254, 240, 138, 0.28) 0deg 12deg, rgba(254, 240, 138, 0) 12deg 28deg);
      animation: raysSpin 10s linear infinite;}.hipodromo-root .horseshoe-wrap{position: relative;
      z-index: 2;
      width: 92px;
      height: 92px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;}.hipodromo-root .horseshoe-portrait{position: relative;
      z-index: 2;
      width: 64px;
      height: 64px;
      border-radius: 50%;
      overflow: hidden;
      background: linear-gradient(180deg, rgba(120, 53, 15, 0.5), rgba(0, 0, 0, 0.78));
      border: 1px solid rgba(252, 211, 77, 0.42);
      display: flex;
      align-items: center;
      justify-content: center;}.hipodromo-root .horseshoe-num{position: absolute;
      top: -6px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 4;
      width: 30px;
      height: 30px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-weight: 900;
      font-size: 15px;
      border: 2px solid #fef3c7;
      box-shadow: 0 3px 8px rgba(0, 0, 0, 0.65);}.hipodromo-root .win-info{position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;}.hipodromo-root .win-kicker{font-family: var(--font-display);
      font-weight: 900;
      font-size: 11px;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #fde68a;}.hipodromo-root .win-mult{font-family: var(--font-display);
      font-weight: 900;
      font-style: italic;
      font-size: 28px;
      line-height: 1.08;
      color: #fcd34d;
      text-shadow: 0 3px 6px rgba(0, 0, 0, 0.8);}.hipodromo-root .win-payout{font-family: var(--font-display);
      font-weight: 900;
      font-size: 20px;
      color: #ffffff;
      margin-top: 2px;}.hipodromo-root .felt-table{flex: 1;
      min-height: 164px;
      border-radius: 16px;
      padding: 8px;
      background: radial-gradient(ellipse 90% 80% at 50% 36%, #187a46 0%, #0e5932 58%, #083b21 100%);
      border: 2px solid rgba(217, 170, 78, 0.58);
      box-shadow: 0 7px 0 #072213, 0 16px 34px rgba(0, 0, 0, 0.72), inset 0 2px 10px rgba(0, 0, 0, 0.45);
      display: flex;
      flex-direction: column;
      gap: 6px;}.hipodromo-root .table-meta{display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 0 4px;
      font-size: 11px;
      color: rgba(209, 250, 229, 0.9);
      font-weight: 600;
      flex-shrink: 0;}.hipodromo-root .table-meta-left{overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;}.hipodromo-root .table-meta-right{font-family: var(--font-mono);
      font-weight: 800;
      color: #fde68a;
      white-space: nowrap;}.hipodromo-root .stalls-grid{flex: 1;
      min-height: 0;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      grid-template-rows: repeat(2, 1fr);
      gap: 6px;}.hipodromo-root .stall-btn{position: relative;
      border-radius: 12px;
      padding: 6px 7px;
      background: linear-gradient(180deg, rgba(6, 48, 27, 0.56) 0%, rgba(4, 34, 19, 0.74) 100%);
      border: 1px solid rgba(250, 204, 21, 0.26);
      box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.36), 0 1px 0 rgba(167, 243, 208, 0.14);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      text-align: left;
      overflow: hidden;
      transition: transform 0.1s ease, border-color 0.15s ease, background 0.15s ease;}.hipodromo-root .stall-btn:hover:not(:disabled){border-color: rgba(253, 224, 71, 0.75);
      background: linear-gradient(180deg, rgba(22, 110, 62, 0.65) 0%, rgba(9, 62, 34, 0.78) 100%);}.hipodromo-root .stall-btn:active:not(:disabled){transform: scale(0.98);}.hipodromo-root .stall-btn.backed-racing{box-shadow: 0 0 0 2px rgba(253, 224, 71, 0.92), inset 0 2px 6px rgba(0, 0, 0, 0.36);}.hipodromo-root .stall-btn.winner{border-color: #fde047;
      background: linear-gradient(180deg, rgba(234, 179, 8, 0.34) 0%, rgba(16, 98, 54, 0.85) 100%);
      animation: winZoneGlow 0.68s ease-in-out infinite;}.hipodromo-root .stall-top{position: relative;
      z-index: 10;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;}.hipodromo-root .stall-id-odds{display: flex;
      align-items: center;
      gap: 5px;}.hipodromo-root .stall-num{width: 20px;
      height: 20px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-weight: 900;
      font-size: 12px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.45);
      flex-shrink: 0;}.hipodromo-root .stall-odds{font-family: var(--font-mono);
      font-weight: 800;
      font-size: 13px;
      color: #fef3c7;}.hipodromo-root .stall-odds.longshot{color: #fcd34d;}.hipodromo-root .stall-odds.fav{color: #a7f3d0;}.hipodromo-root .stall-name{display: none;
      font-size: 11px;
      font-weight: 700;
      color: rgba(209, 250, 229, 0.78);}.hipodromo-root .stall-rank{font-family: var(--font-mono);
      font-weight: 900;
      font-size: 10px;
      padding: 1px 5px;
      border-radius: 5px;
      background: rgba(0, 0, 0, 0.48);
      color: #e2e8f0;}.hipodromo-root .stall-rank.first{background: #fbbf24; color: #1c1917;}.hipodromo-root .stall-bottom{position: relative;
      flex: 1;
      min-height: 0;
      display: flex;
      align-items: flex-end;
      justify-content: space-between;}.hipodromo-root .stall-horse-art{width: 44px;
      height: 44px;
      margin: 0 0 -4px -4px;
      flex-shrink: 0;
      filter: drop-shadow(0 3px 5px rgba(0, 0, 0, 0.45));}.hipodromo-root .stall-chips{position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 15;}.hipodromo-root .stall-wager{position: relative;
      z-index: 20;
      display: flex;
      flex-direction: column;
      align-items: flex-end;}.hipodromo-root .wager-pill{font-family: var(--font-mono);
      font-weight: 800;
      font-size: 11px;
      color: #fcd34d;
      background: rgba(0, 0, 0, 0.56);
      padding: 1px 6px;
      border-radius: 5px;}.hipodromo-root .wager-pot{display: none;
      font-family: var(--font-mono);
      font-size: 10px;
      color: rgba(167, 243, 208, 0.9);
      margin-top: 2px;}.hipodromo-root .chip-visual{position: relative;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-mono);
      font-weight: 800;
      box-shadow: 0 3px 0 rgba(0, 0, 0, 0.48), 0 4px 8px rgba(0, 0, 0, 0.42), inset 0 1.5px 1.5px rgba(255, 255, 255, 0.45);}.hipodromo-root .chip-visual::before{content: '';
      position: absolute;
      inset: 2px;
      border-radius: 50%;
      border: 2px dashed rgba(255, 255, 255, 0.82);
      pointer-events: none;}.hipodromo-root .chip-visual span{position: relative; z-index: 2; text-shadow: 0 1px 1px rgba(0, 0, 0, 0.5);}.hipodromo-root .chip-10{background: radial-gradient(circle at 32% 28%, #60a5fa 0%, #2563eb 62%, #1e3a8a 100%); color: #fff;}.hipodromo-root .chip-25{background: radial-gradient(circle at 32% 28%, #34d399 0%, #059669 62%, #064e3b 100%); color: #fff;}.hipodromo-root .chip-50{background: radial-gradient(circle at 32% 28%, #fb923c 0%, #ea580c 62%, #7c2d12 100%); color: #fff;}.hipodromo-root .chip-100{background: radial-gradient(circle at 32% 28%, #e879f9 0%, #a21caf 62%, #4a044e 100%); color: #fff;}.hipodromo-root .chip-250{background: radial-gradient(circle at 32% 28%, #fde047 0%, #ca8a04 62%, #713f12 100%); color: #1c1917;}.hipodromo-root .chip-xs{width: 22px; height: 22px; font-size: 8px;}.hipodromo-root .chip-md{width: 42px; height: 42px; font-size: 11px;}.hipodromo-root .placed-chip{position: absolute;
      animation: chipDrop 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.hipodromo-root footer{position: relative;
      z-index: 20;
      width: 100%;
      max-width: 1024px;
      margin: 0 auto;
      padding: 4px 10px 10px;
      flex-shrink: 0;}.hipodromo-root .toast-wrap{display: flex; justify-content: center; margin-bottom: 5px;}.hipodromo-root .toast{padding: 5px 14px;
      border-radius: 10px;
      background: #18120c;
      border: 1px solid rgba(251, 191, 36, 0.55);
      color: #fef3c7;
      font-size: 12px;
      font-weight: 600;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.55);}.hipodromo-root .console-bar{border-radius: 16px;
      background: rgba(20, 14, 10, 0.95);
      border: 1px solid rgba(245, 158, 11, 0.3);
      box-shadow: 0 -6px 26px rgba(0, 0, 0, 0.55);
      padding: 8px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      gap: 8px;}.hipodromo-root .chip-rack{display: flex; align-items: center; gap: 8px;}.hipodromo-root .chip-btn{border-radius: 50%; transition: transform 0.14s ease, opacity 0.14s ease;}.hipodromo-root .chip-btn.selected{transform: translateY(-6px) scale(1.1);}.hipodromo-root .chip-btn.selected .chip-visual{box-shadow: 0 0 0 2.5px #fef08a, 0 8px 18px rgba(250, 204, 21, 0.45), inset 0 2px 2px rgba(255, 255, 255, 0.55);}.hipodromo-root .chip-btn.cant-afford{opacity: 0.42;}.hipodromo-root .controls-right{width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;}.hipodromo-root .aux-btns{display: flex; align-items: center; gap: 6px;}.hipodromo-root .btn-aux{height: 42px;
      padding: 0 11px;
      border-radius: 11px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: #e2e8f0;
      font-size: 12px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;}.hipodromo-root .btn-aux:hover:not(:disabled){background: rgba(255, 255, 255, 0.16);}.hipodromo-root .btn-aux:disabled{opacity: 0.38;}.hipodromo-root .btn-aux.double{background: rgba(251, 191, 36, 0.15);
      border-color: rgba(251, 191, 36, 0.38);
      color: #fde68a;
      font-family: var(--font-mono);
      font-weight: 800;}.hipodromo-root .aux-text{display: none;}.hipodromo-root .btn-launch{flex: 1;
      height: 42px;
      padding: 0 18px;
      border-radius: 11px;
      font-family: var(--font-display);
      font-weight: 900;
      font-size: 14px;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #1c1917;
      white-space: nowrap;
      transition: transform 0.08s ease, filter 0.14s ease;}.hipodromo-root .btn-launch.oro{background: linear-gradient(180deg, #fde047 0%, #f59e0b 52%, #b45309 100%);
      box-shadow: 0 5px 0 #78350f, 0 12px 24px rgba(245, 158, 11, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.65);}.hipodromo-root .btn-launch.creditos{background: linear-gradient(180deg, #7dd3fc 0%, #0ea5e9 52%, #0369a1 100%);
      box-shadow: 0 5px 0 #0c4a6e, 0 12px 24px rgba(14, 165, 233, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.65);}.hipodromo-root .btn-launch:hover:not(:disabled){filter: brightness(1.06);}.hipodromo-root .btn-launch:active:not(:disabled){transform: translateY(3px);}.hipodromo-root .btn-launch:disabled{opacity: 0.55;}.hipodromo-root .modal-backdrop{position: fixed;
      inset: 0;
      z-index: 70;
      background: rgba(0, 0, 0, 0.76);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;}.hipodromo-root .modal-backdrop.open{display: flex;}.hipodromo-root .modal-box{width: 100%;
      max-width: 500px;
      border-radius: 18px;
      border: 1px solid rgba(251, 191, 36, 0.42);
      background: #121914;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.88);
      overflow: hidden;
      animation: modalPop 0.34s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.hipodromo-root .modal-header{display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px 18px;
      border-bottom: 1px solid rgba(251, 191, 36, 0.2);
      background: #1b2b1e;}.hipodromo-root .modal-title{font-family: var(--font-display); font-weight: 800; font-size: 16px; color: #fef3c7;}.hipodromo-root .modal-close{width: 34px; height: 34px; border-radius: 10px; font-size: 20px; color: #cbd5e1;}.hipodromo-root .modal-close:hover{background: rgba(255, 255, 255, 0.1); color: #fff;}.hipodromo-root .modal-body{padding: 18px; display: flex; flex-direction: column; gap: 14px;}.hipodromo-root .freq-row{display: flex; align-items: center; gap: 10px;}.hipodromo-root .freq-badge{width: 26px; height: 26px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center;
      font-family: var(--font-display); font-weight: 900; font-size: 12px; flex-shrink: 0;}.hipodromo-root .freq-bar-bg{height: 9px; border-radius: 999px; background: rgba(0, 0, 0, 0.5); overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.1);}.hipodromo-root .freq-bar-fill{height: 100%; border-radius: 999px; transition: width 0.3s ease;}.hipodromo-root .seq-grid{display: grid; grid-template-columns: repeat(10, 1fr); gap: 5px;}.hipodromo-root .seq-dot{height: 28px; border-radius: 999px;
      display: flex; align-items: center; justify-content: center;
      font-family: var(--font-display); font-weight: 900; font-size: 12px;}.hipodromo-root .seq-dot.latest{box-shadow: 0 0 0 2px #fde047;}.hipodromo-root .rules-p{font-size: 13px; line-height: 1.55; color: #e2e8f0;}.hipodromo-root .rules-p strong{color: #fde68a;}@keyframes winZoneGlow{
      0%, 100% { box-shadow: inset 0 0 22px rgba(254, 240, 138, 0.55), 0 0 20px rgba(250, 204, 21, 0.5); }
      50% { box-shadow: inset 0 0 38px rgba(255, 255, 255, 0.78), 0 0 32px rgba(250, 204, 21, 0.85); }
    }@keyframes chipDrop{
      0% { opacity: 0; transform: translate(-50%, -50%) translateY(-18px) scale(1.32); }
      65% { opacity: 1; transform: translate(-50%, -50%) translateY(2px) scale(0.95); }
      100% { opacity: 1; transform: translate(-50%, -50%) translateY(0) scale(1); }
    }@keyframes startBannerAnim{
      0% { opacity: 0; transform: translateX(-60px) scale(0.88); }
      20% { opacity: 1; transform: translateX(0) scale(1.03); }
      80% { opacity: 1; transform: translateX(0) scale(1); }
      100% { opacity: 0; transform: translateX(60px) scale(1.04); }
    }@keyframes modalPop{
      0% { opacity: 0; transform: scale(0.75) translateY(14px); }
      62% { opacity: 1; transform: scale(1.03) translateY(-2px); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    }@keyframes raysSpin{ from { transform: rotate(0deg); } to { transform: rotate(360deg); } }@keyframes beadPop{ 0% { opacity: 0; transform: scale(0.5); } 70% { opacity: 1; transform: scale(1.14); } 100% { opacity: 1; transform: scale(1); } }@media (min-width: 640px){.hipodromo-root header{padding: 12px 18px 4px;}.hipodromo-root .brand-title{font-size: 18px;}.hipodromo-root .wallet-label{display: inline;}.hipodromo-root .wallet-btn{padding: 7px 12px; font-size: 13px;}.hipodromo-root .brass-frame{padding: 8px;}.hipodromo-root .hist-bead{width: 28px; height: 28px; font-size: 12px;}.hipodromo-root .start-ribbon{font-size: 30px;}.hipodromo-root .bang-pill{font-size: 32px;}.hipodromo-root .commentary-ticker{font-size: 12px;}.hipodromo-root .felt-table{padding: 10px;}.hipodromo-root .stalls-grid{gap: 8px;}.hipodromo-root .stall-num{width: 24px; height: 24px; font-size: 14px;}.hipodromo-root .stall-odds{font-size: 16px;}.hipodromo-root .stall-name{display: inline;}.hipodromo-root .stall-horse-art{width: 58px; height: 58px;}.hipodromo-root .wager-pot{display: inline;}.hipodromo-root .chip-md{width: 46px; height: 46px; font-size: 12px;}.hipodromo-root .console-bar{flex-direction: row; padding: 10px 16px;}.hipodromo-root .controls-right{width: auto; justify-content: flex-end;}.hipodromo-root .btn-launch{flex: initial; min-width: 184px; height: 46px; font-size: 15px;}}@media (min-width: 768px){.hipodromo-root .aux-text{display: inline;}}
.hipodromo-root{position:relative;width:100%;height:100dvh;overflow:hidden;color:#f5f2eb;font-family:var(--font-sans);user-select:none;-webkit-user-select:none}
.hipodromo-root .exit-btn{height:30px;padding:0 9px;border-radius:9px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#e2e8f0;font-family:var(--font-sans);font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;flex-shrink:0}
.hipodromo-root .exit-btn:hover{background:rgba(255,255,255,.14);color:#fff}
.hipodromo-root .caja-btn{height:30px;padding:0 9px;border-radius:9px;border:1px solid rgba(52,211,153,.45);background:rgba(16,185,129,.16);color:#6ee7b7;font-family:var(--font-mono);font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap}
.hipodromo-root .caja-btn:hover{background:rgba(16,185,129,.28)}
.hipodromo-root header{flex-wrap:wrap;gap:6px}
@media (max-width:480px){.hipodromo-root .brand-title{font-size:14px}.hipodromo-root .exit-btn{padding:0 7px}.hipodromo-root .wallet-cluster{gap:6px}}
`;

export const HIPODROMO_MARKUP = `
    <canvas id="fx-canvas" aria-hidden="true"></canvas>

    <!-- HEADER -->
    <header>
      <button type="button" id="btn-back" class="exit-btn" aria-label="Salir del juego" title="Salir">Salir</button>
      <div class="brand">
        <div class="brand-icon"><div class="brand-icon-inner">🏆</div></div>
        <h1 class="brand-title">Hipódromo VIP</h1>
      </div>

      <div class="wallet-cluster">
        <div class="wallet-switch">
          <button type="button" id="btn-oro" class="wallet-btn oro active">
            <span>🪙</span><span class="wallet-label">Oro</span>
            <span class="wallet-val tabular" id="bal-oro">5.000</span>
          </button>
          <button type="button" id="btn-cred" class="wallet-btn creditos">
            <span>💎</span><span class="wallet-label">Créditos</span>
            <span class="wallet-val tabular" id="bal-cred">2.500</span>
          </button>
        </div>
        <button type="button" id="btn-caja" class="caja-btn" title="Ir a la Caja"><span>Caja</span></button>
      </div>

      <div class="header-actions">
        <button type="button" id="btn-trend-top" class="icon-btn accent" title="Tendencias" aria-label="Tendencias">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
        </button>
        <button type="button" id="btn-rules" class="icon-btn" title="Cómo se juega" aria-label="Cómo se juega">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
        </button>
        <button type="button" id="btn-mute" class="icon-btn" title="Sonido" aria-label="Sonido">
          <svg id="vol-on" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
          <svg id="vol-off" style="display:none;color:#fda4af" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
        </button>
      </div>
    </header>

    <!-- MAIN ARENA -->
    <main>
      <section class="brass-frame">
        <div class="history-bar">
          <div class="bead-list" id="bead-list"></div>
          <button type="button" id="btn-trend-mini" class="btn-trend-mini" aria-label="Abrir gráfico de tendencias">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
          </button>
        </div>

        <div class="track-viewport">
          <canvas id="track-canvas" aria-label="Pista de carreras con 6 caballos"></canvas>

          <div class="banner-overlay" id="overlay-starting">
            <div class="start-ribbon">¡En sus marcas!</div>
          </div>

          <div class="banner-overlay" id="overlay-bang">
            <div class="bang-pill">¡BANG! ¡ARRANCAN!</div>
          </div>

          <div class="commentary-ticker" id="commentary-ticker"></div>

          <div class="result-overlay" id="result-overlay" role="status" aria-live="polite"></div>
        </div>
      </section>

      <!-- EMERALD 2x3 BETTING TABLE -->
      <section class="felt-table">
        <div class="table-meta">
          <span class="table-meta-left" id="table-status-text">Toca cualquier caballo para apostar (clic derecho quita ficha)</span>
          <span class="table-meta-right tabular" id="table-total-bet">Total: 0 Oro</span>
        </div>
        <div class="stalls-grid" id="stalls-grid"></div>
      </section>
    </main>

    <!-- FOOTER CONSOLE -->
    <footer>
      <div class="toast-wrap" id="toast-wrap"></div>
      <div class="console-bar">
        <div class="chip-rack" id="chip-rack"></div>
        <div class="controls-right">
          <div class="aux-btns">
            <button type="button" id="btn-clear" class="btn-aux" title="Limpiar apuestas">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              <span class="aux-text">Limpiar</span>
            </button>
            <button type="button" id="btn-repeat" class="btn-aux" title="Repetir apuesta">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>
              <span class="aux-text">Repetir</span>
            </button>
            <button type="button" id="btn-double" class="btn-aux double" title="Duplicar apuesta">×2</button>
          </div>
          <button type="button" id="btn-launch" class="btn-launch oro">¡Iniciar Carrera!</button>
        </div>
      </div>
    </footer>

    <!-- TREND MODAL -->
    <div class="modal-backdrop" id="modal-trend" role="dialog" aria-modal="true">
      <div class="modal-box">
        <div class="modal-header">
          <div class="modal-title" id="trend-title">Tendencia · Últimas Carreras</div>
          <button type="button" class="modal-close" id="close-trend">×</button>
        </div>
        <div class="modal-body">
          <div style="display:flex;justify-content:space-between;font-size:13px;border-bottom:1px solid rgba(255,255,255,0.1);padding-bottom:10px;color:#cbd5e1;">
            <span id="trend-hot">🔥 Caballo en racha: —</span>
            <span class="tabular" style="font-family:var(--font-mono);color:#fcd34d;font-weight:800" id="trend-hot-cnt">0 victorias</span>
          </div>
          <div id="trend-bars" style="display:flex;flex-direction:column;gap:9px;"></div>
          <div>
            <div style="font-size:12px;font-weight:700;color:#cbd5e1;margin-bottom:6px;">Historial de Ganadores Recientes</div>
            <div class="seq-grid" id="trend-seq"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- RULES MODAL -->
    <div class="modal-backdrop" id="modal-rules" role="dialog" aria-modal="true">
      <div class="modal-box">
        <div class="modal-header">
          <div class="modal-title">Cómo se juega · Hipódromo VIP</div>
          <button type="button" class="modal-close" id="close-rules">×</button>
        </div>
        <div class="modal-body">
          <div id="rules-horses" style="display:grid;grid-template-columns:repeat(6,1fr);gap:6px;"></div>
          <p class="rules-p"><strong>1. Oro o Créditos:</strong> Alterna entre <strong>Oro</strong> y <strong>Créditos</strong> en cualquier momento y recarga desde la <strong>Caja</strong>.</p>
          <p class="rules-p"><strong>2. Cuotas Dinámicas:</strong> Cada carrera renueva las cuotas desde favoritos (~2.0×) hasta sorpresas de hasta <strong>40×</strong>. Puedes apostar a uno o varios caballos.</p>
          <p class="rules-p"><strong>3. ¡Disparo de salida!:</strong> Pulsa <strong>¡Iniciar Carrera!</strong> (o <strong>Espacio</strong>). Vive la trompeta, el disparo del partidor, el galope y el grito de la tribuna en vivo.</p>
          <p class="rules-p tabular" id="rules-best-win" style="display:none;padding-top:8px;border-top:1px solid rgba(255,255,255,0.1);color:#fcd34d;font-family:var(--font-mono);font-size:12px;"></p>
        </div>
      </div>
    </div>
`;
