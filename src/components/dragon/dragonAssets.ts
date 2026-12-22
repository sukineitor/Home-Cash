// Dragón vs. Tigre VIP: diseño de referencia integrado en Home Cash.
// CSS y marcado generados desde el código de referencia; los selectores
// están bajo .dragon-root para no afectar al resto de la app.
export const DRAGON_CSS = `.dragon-root{--font-display: 'Outfit', system-ui, sans-serif;
      --font-sans: 'Plus Jakarta Sans', system-ui, sans-serif;
      --font-mono: 'JetBrains Mono', ui-monospace, monospace;}.dragon-root *,.dragon-root *::before,.dragon-root *::after{box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;}.dragon-root.mode-oro{background:
        radial-gradient(ellipse 68% 44% at 18% 16%, rgba(37, 99, 235, 0.28) 0%, transparent 62%),
        radial-gradient(ellipse 68% 44% at 82% 16%, rgba(234, 88, 12, 0.28) 0%, transparent 62%),
        radial-gradient(ellipse 80% 48% at 50% 96%, rgba(217, 119, 6, 0.16) 0%, transparent 66%),
        linear-gradient(180deg, #0b1024 0%, #090c1a 52%, #050710 100%);}.dragon-root.mode-creditos{background:
        radial-gradient(ellipse 68% 44% at 18% 16%, rgba(56, 189, 248, 0.3) 0%, transparent 62%),
        radial-gradient(ellipse 68% 44% at 82% 16%, rgba(249, 115, 22, 0.26) 0%, transparent 62%),
        radial-gradient(ellipse 80% 48% at 50% 96%, rgba(14, 165, 233, 0.2) 0%, transparent 66%),
        linear-gradient(180deg, #09132b 0%, #070d1e 52%, #040711 100%);}.dragon-root .app-wrap{min-height: 100vh;
      display: flex;
      flex-direction: column;}.dragon-root .topbar{position: relative;
      z-index: 30;
      width: 100%;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      background: rgba(8, 12, 26, 0.96);}.dragon-root .topbar-inner{max-width: 1120px;
      margin: 0 auto;
      padding: 10px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;}.dragon-root .brand{font-family: var(--font-display);
      font-weight: 900;
      font-size: clamp(16px, 2.3vw, 21px);
      letter-spacing: -0.02em;
      white-space: nowrap;
      background: linear-gradient(90deg, #7dd3fc 0%, #fde68a 50%, #fb923c 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;}.dragon-root .wallet-bar{display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: nowrap;}.dragon-root .curr-switch{display: flex;
      padding: 3px;
      border-radius: 10px;
      background: #0f172a;
      border: 1px solid rgba(255, 255, 255, 0.12);}.dragon-root .curr-btn{border: 0;
      background: transparent;
      color: #cbd5e1;
      font-family: var(--font-sans);
      font-size: 12px;
      font-weight: 700;
      padding: 6px 10px;
      border-radius: 7px;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
      transition: background 0.15s, color 0.15s;}.dragon-root .curr-btn.active-oro{background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%);
      color: #090d16;}.dragon-root .curr-btn.active-creditos{background: linear-gradient(180deg, #7dd3fc 0%, #0ea5e9 100%);
      color: #090d16;}.dragon-root .bal-box{display: inline-flex;
      align-items: center;
      gap: 6px;
      background: #0f172a;
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 10px;
      padding: 5px 10px;}.dragon-root .bal-val{font-family: var(--font-mono);
      font-weight: 800;
      font-size: 13px;
      font-variant-numeric: tabular-nums;
      color: #fcd34d;}.dragon-root.mode-creditos .bal-val{color: #7dd3fc;}.dragon-root .reload-btn{border: 0;
      border-radius: 6px;
      padding: 3px 7px;
      font-size: 11px;
      font-weight: 800;
      cursor: pointer;
      background: rgba(251, 191, 36, 0.2);
      color: #fde68a;}.dragon-root.mode-creditos .reload-btn{background: rgba(56, 189, 248, 0.22);
      color: #bae6fd;}.dragon-root .reload-btn:active{transform: scale(0.94);}.dragon-root .top-actions{display: flex;
      align-items: center;
      gap: 6px;}.dragon-root .icon-btn{height: 36px;
      min-width: 36px;
      padding: 0 10px;
      border-radius: 9px;
      border: 1px solid rgba(255, 255, 255, 0.13);
      background: rgba(255, 255, 255, 0.05);
      color: #e2e8f0;
      font-family: var(--font-sans);
      font-size: 12px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      cursor: pointer;
      white-space: nowrap;}.dragon-root .icon-btn:hover{background: rgba(255, 255, 255, 0.12);}.dragon-root .icon-btn.active{background: rgba(245, 158, 11, 0.22);
      border-color: rgba(251, 191, 36, 0.6);
      color: #fde68a;}.dragon-root .main-arena{position: relative;
      flex: 1;
      width: 100%;
      max-width: 1120px;
      margin: 0 auto;
      padding: 10px 12px 18px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 10px;}.dragon-root #fxCanvas{position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 25;}.dragon-root .shake-now{animation: arenaShake 0.42s ease-out;}@keyframes arenaShake{
      0%, 100% { transform: translate3d(0, 0, 0); }
      18% { transform: translate3d(-6px, 3px, 0); }
      36% { transform: translate3d(6px, -3px, 0); }
      54% { transform: translate3d(-4px, -2px, 0); }
      72% { transform: translate3d(4px, 2px, 0); }
    }.dragon-root .battle-stage{position: relative;
      border-radius: 18px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background:
        linear-gradient(90deg, rgba(29, 78, 216, 0.24) 0%, rgba(10, 15, 34, 0.92) 44%, rgba(10, 15, 34, 0.92) 56%, rgba(234, 88, 12, 0.24) 100%),
        #0a0f22;
      overflow: hidden;
      box-shadow: 0 20px 48px rgba(0, 0, 0, 0.65);}.dragon-root .stage-grid{position: relative;
      z-index: 5;
      display: grid;
      grid-template-columns: minmax(74px, 1fr) auto minmax(74px, 1fr);
      align-items: center;
      gap: 8px;
      padding: 12px 12px;}.dragon-root .guardian-card{position: relative;
      width: 100%;
      max-width: 245px;
      aspect-ratio: 4 / 3;
      border-radius: 14px;
      overflow: hidden;
      border: 1px solid rgba(255, 255, 255, 0.12);
      transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
      will-change: transform;}.dragon-root .guardian-dragon{justify-self: start;
      background: radial-gradient(circle at 60% 42%, #1d4ed8 0%, #0f2568 55%, #060e29 100%);
      animation: floatLeft 4.2s ease-in-out infinite;}.dragon-root .guardian-tiger{justify-self: end;
      background: radial-gradient(circle at 40% 42%, #ea580c 0%, #9a3412 55%, #2a0c05 100%);
      animation: floatRight 4.2s ease-in-out infinite;}.dragon-root .guardian-card.lunge-left{animation: none;
      transform: translate3d(16px, -3px, 0) scale(1.1);
      box-shadow: 0 0 28px rgba(56, 189, 248, 0.85);
      border-color: #7dd3fc;}.dragon-root .guardian-card.lunge-right{animation: none;
      transform: translate3d(-16px, -3px, 0) scale(1.1);
      box-shadow: 0 0 28px rgba(249, 115, 22, 0.88);
      border-color: #fcd34d;}.dragon-root .guardian-card.recoil{animation: none;
      transform: scale(0.92);
      opacity: 0.48;}@keyframes floatLeft{
      0%, 100% { transform: translate3d(0, 0, 0); }
      50% { transform: translate3d(3px, -5px, 0); }
    }@keyframes floatRight{
      0%, 100% { transform: translate3d(0, 0, 0); }
      50% { transform: translate3d(-3px, -5px, 0); }
    }.dragon-root .guardian-label{position: absolute;
      bottom: 6px;
      font-family: var(--font-display);
      font-weight: 900;
      font-size: 11px;
      letter-spacing: 0.06em;
      text-shadow: 0 2px 5px rgba(0, 0, 0, 0.95);}.dragon-root .guardian-dragon .guardian-label{left: 8px; color: #bae6fd;}.dragon-root .guardian-tiger .guardian-label{right: 8px; color: #fde68a;}.dragon-root .cards-duel{display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;}.dragon-root .card-col{display: flex;
      flex-direction: column;
      align-items: center;}.dragon-root .card-tag{font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 5px;}.dragon-root .card-tag.d{color: #7dd3fc;}.dragon-root .card-tag.t{color: #fdba74;}.dragon-root .card-tag .win-mark{color: #fde047; margin-left: 3px;}.dragon-root .card-stage{perspective: 1100px;
      position: relative;
      width: 92px;
      height: 130px;
      user-select: none;}@media (min-width: 640px){.dragon-root .card-stage{width: 112px; height: 158px;}.dragon-root .cards-duel{gap: 18px;}.dragon-root .stage-grid{padding: 14px 18px; gap: 14px;}}.dragon-root .card-well{position: absolute;
      inset: 0;
      border-radius: 12px;
      border: 1px dashed rgba(255, 255, 255, 0.25);
      background: rgba(15, 23, 42, 0.45);}.dragon-root .card-3d{position: relative;
      width: 100%;
      height: 100%;
      transform-style: preserve-3d;
      transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.28s ease;
      will-change: transform;}.dragon-root .card-3d.deal-left{animation: dealLeft 0.36s cubic-bezier(0.16, 1, 0.3, 1);}.dragon-root .card-3d.deal-right{animation: dealRight 0.36s cubic-bezier(0.16, 1, 0.3, 1);}@keyframes dealLeft{
      0% { opacity: 0; transform: translate3d(42px, -48px, 50px) rotateZ(16deg) scale(0.6); }
      100% { opacity: 1; transform: translate3d(0, 0, 0) rotateZ(0) scale(1); }
    }@keyframes dealRight{
      0% { opacity: 0; transform: translate3d(-42px, -48px, 50px) rotateZ(-16deg) scale(0.6); }
      100% { opacity: 1; transform: translate3d(0, 0, 0) rotateZ(0) scale(1); }
    }.dragon-root .card-face{position: absolute;
      inset: 0;
      border-radius: 12px;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      overflow: hidden;}.dragon-root .card-back{border: 2px solid #f3d17a;
      background: radial-gradient(circle at 50% 45%, #2b2116 0%, #141019 64%, #09080f 100%);
      box-shadow: 0 10px 22px rgba(0, 0, 0, 0.62);
      display: flex;
      align-items: center;
      justify-content: center;}.dragon-root .card-back-inner{position: absolute;
      inset: 4px;
      border-radius: 8px;
      border: 1px solid rgba(212, 175, 55, 0.65);
      display: flex;
      align-items: center;
      justify-content: center;}.dragon-root .card-front{transform: rotateY(180deg);
      border: 2.5px solid #cbd5e1;
      background: linear-gradient(165deg, #ffffff 0%, #f8fafc 68%, #e2e8f0 100%);
      box-shadow: 0 10px 22px rgba(0, 0, 0, 0.62);
      padding: 6px 7px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;}.dragon-root .card-3d.win-dragon .card-front{border-color: #7dd3fc;
      box-shadow: 0 0 24px rgba(56, 189, 248, 0.9), 0 12px 24px rgba(0, 0, 0, 0.65);}.dragon-root .card-3d.win-tiger .card-front{border-color: #fcd34d;
      box-shadow: 0 0 24px rgba(249, 115, 22, 0.92), 0 12px 24px rgba(0, 0, 0, 0.65);}.dragon-root .card-3d.win-tie .card-front{border-color: #6ee7b7;
      box-shadow: 0 0 24px rgba(52, 211, 153, 0.9), 0 12px 24px rgba(0, 0, 0, 0.65);}.dragon-root .corner-idx{display: flex;
      flex-direction: column;
      align-items: center;
      line-height: 1;
      z-index: 2;}.dragon-root .corner-idx.top{align-self: flex-start;}.dragon-root .corner-idx.bot{align-self: flex-end; transform: rotate(180deg);}.dragon-root .corner-rank{font-family: var(--font-mono);
      font-weight: 800;
      font-size: 19px;
      letter-spacing: -0.06em;}@media (min-width: 640px){.dragon-root .corner-rank{font-size: 23px;}}.dragon-root .card-center-art{position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      pointer-events: none;}.dragon-root .card-power{margin-top: 5px;
      height: 16px;
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 800;
      color: #94a3b8;}.dragon-root .vs-badge{font-family: var(--font-display);
      font-weight: 900;
      font-style: italic;
      font-size: clamp(22px, 4vw, 38px);
      background: linear-gradient(180deg, #fef9c3 0%, #facc15 50%, #d97706 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      user-select: none;}.dragon-root .clock-circle{width: 48px;
      height: 48px;
      border-radius: 50%;
      border: 3px solid #fcd34d;
      background: linear-gradient(180deg, #fef3c7 0%, #f59e0b 100%);
      color: #b91c1c;
      font-family: var(--font-mono);
      font-weight: 900;
      font-size: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 6px 18px rgba(0, 0, 0, 0.55);}.dragon-root .clock-circle.urgent{border-color: #f87171;
      background: linear-gradient(180deg, #dc2626 0%, #7f1d1d 100%);
      color: #ffffff;
      transform: scale(1.1);}.dragon-root .stage-overlay{position: absolute;
      inset: 0;
      z-index: 20;
      display: none;
      align-items: center;
      justify-content: center;
      pointer-events: none;}.dragon-root .stage-overlay.show{display: flex;}.dragon-root .ribbon-bar{width: 100%;
      padding: 12px 0;
      text-align: center;
      background: linear-gradient(90deg, transparent 0%, rgba(245, 158, 11, 0.96) 28%, rgba(234, 88, 12, 0.96) 72%, transparent 100%);
      font-family: var(--font-display);
      font-weight: 900;
      font-size: clamp(20px, 3.6vw, 32px);
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #ffffff;
      text-shadow: 0 2px 8px rgba(124, 45, 18, 0.95);
      animation: ribbonIn 0.58s cubic-bezier(0.16, 1, 0.3, 1) forwards;}@keyframes ribbonIn{
      0% { opacity: 0; transform: scaleX(0.35); }
      22% { opacity: 1; transform: scaleX(1.02); }
      82% { opacity: 1; transform: scaleX(1); }
      100% { opacity: 0; transform: scaleX(1.04); }
    }.dragon-root .clash-layer{background: rgba(6, 9, 22, 0.9);
      width: 100%;
      height: 100%;
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;}.dragon-root .clash-half-l{width: 50%;
      height: 100%;
      background: linear-gradient(90deg, rgba(29, 78, 216, 0.85), rgba(56, 189, 248, 0.35));
      display: flex;
      align-items: center;
      justify-content: center;
      animation: clashL 0.82s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.dragon-root .clash-half-r{width: 50%;
      height: 100%;
      background: linear-gradient(270deg, rgba(234, 88, 12, 0.85), rgba(251, 146, 60, 0.35));
      display: flex;
      align-items: center;
      justify-content: center;
      animation: clashR 0.82s cubic-bezier(0.16, 1, 0.3, 1) forwards;}@keyframes clashL{
      0% { transform: translate3d(-40%, 0, 0) scale(0.9); }
      40% { transform: translate3d(4%, 0, 0) scale(1.06); }
      100% { transform: translate3d(0, 0, 0) scale(1.02); }
    }@keyframes clashR{
      0% { transform: translate3d(40%, 0, 0) scale(0.9); }
      40% { transform: translate3d(-4%, 0, 0) scale(1.06); }
      100% { transform: translate3d(0, 0, 0) scale(1.02); }
    }.dragon-root .vs-slam-box{position: absolute;
      padding: 8px 24px;
      border-radius: 16px;
      background: rgba(0, 0, 0, 0.76);
      border: 2px solid #fcd34d;
      box-shadow: 0 0 36px rgba(250, 204, 21, 0.9);
      font-family: var(--font-display);
      font-weight: 900;
      font-style: italic;
      font-size: clamp(34px, 6vw, 56px);
      color: #fde047;
      animation: vsSlam 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;}@keyframes vsSlam{
      0% { opacity: 0; transform: scale(2.3) rotate(-12deg); }
      50% { opacity: 1; transform: scale(0.92) rotate(3deg); }
      100% { opacity: 1; transform: scale(1) rotate(0deg); }
    }.dragon-root .strike-pill{padding: 8px 20px;
      border-radius: 12px;
      background: rgba(0, 0, 0, 0.8);
      border: 1.5px solid rgba(255, 255, 255, 0.35);
      font-family: var(--font-display);
      font-weight: 900;
      font-size: clamp(14px, 2.8vw, 22px);
      letter-spacing: 0.06em;
      color: #ffffff;
      box-shadow: 0 12px 30px rgba(0, 0, 0, 0.7);
      animation: vsSlam 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.dragon-root .bead-bar{display: flex;
      align-items: center;
      gap: 8px;
      border-radius: 12px;
      border: 1px solid rgba(251, 191, 36, 0.35);
      background: rgba(11, 16, 36, 0.95);
      padding: 6px 10px;}.dragon-root .bead-list{flex: 1;
      display: flex;
      align-items: center;
      gap: 6px;
      overflow-x: auto;
      padding: 2px 0;
      scrollbar-width: none;}.dragon-root .bead-list::-webkit-scrollbar{display: none;}.dragon-root .bead{flex: 0 0 auto;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 800;
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;}.dragon-root .bead.d{background: linear-gradient(180deg, #38bdf8 0%, #1d4ed8 100%);}.dragon-root .bead.t{background: linear-gradient(180deg, #fbbf24 0%, #c2410c 100%);}.dragon-root .bead.tie{background: linear-gradient(180deg, #34d399 0%, #047857 100%); font-size: 9px;}.dragon-root .bead.latest{box-shadow: 0 0 0 2px #fde047, 0 0 12px rgba(253, 224, 71, 0.85);
      transform: scale(1.06);}.dragon-root .trend-btn{flex: 0 0 auto;
      height: 32px;
      padding: 0 12px;
      border: 0;
      border-radius: 8px;
      background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%);
      color: #090d16;
      font-family: var(--font-sans);
      font-size: 12px;
      font-weight: 800;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;}.dragon-root .result-strip{display: none;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 10px;
      padding: 10px 14px;
      border-radius: 14px;
      border: 1.5px solid rgba(251, 191, 36, 0.6);
      background: rgba(14, 22, 48, 0.96);
      animation: popIn 0.34s cubic-bezier(0.16, 1, 0.3, 1);}.dragon-root .result-strip.show{display: flex;}.dragon-root .result-strip.win-d{background: rgba(8, 47, 73, 0.96); border-color: rgba(56, 189, 248, 0.75);}.dragon-root .result-strip.win-t{background: rgba(67, 20, 7, 0.96); border-color: rgba(251, 146, 60, 0.78);}.dragon-root .result-strip.win-tie{background: rgba(6, 78, 59, 0.96); border-color: rgba(52, 211, 153, 0.8);}@keyframes popIn{
      0% { opacity: 0; transform: translateY(8px) scale(0.95); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }.dragon-root .result-title{font-family: var(--font-display);
      font-weight: 900;
      font-size: 16px;
      color: #ffffff;}.dragon-root .result-sub{font-size: 12px;
      color: #cbd5e1;
      margin-top: 2px;}.dragon-root .result-payout{font-family: var(--font-mono);
      font-size: 19px;
      font-weight: 900;
      color: #fde047;
      font-variant-numeric: tabular-nums;}.dragon-root .table-perspective{perspective: 1100px;}.dragon-root .table-frame{border-radius: 18px;
      padding: 10px;
      border: 2px solid rgba(245, 196, 81, 0.55);
      background: linear-gradient(180deg, #2d1b33 0%, #1d1226 48%, #130b1a 100%);
      box-shadow: 0 10px 0 #0a050f, 0 24px 54px rgba(0, 0, 0, 0.82), inset 0 2px 0 rgba(254, 240, 184, 0.34);
      transition: transform 0.2s ease-out;
      will-change: transform;}.dragon-root.mode-creditos .table-frame{border-color: rgba(96, 174, 252, 0.56);
      background: linear-gradient(180deg, #1b2442 0%, #111932 48%, #0b1022 100%);
      box-shadow: 0 10px 0 #060914, 0 24px 54px rgba(0, 0, 0, 0.84), inset 0 2px 0 rgba(224, 242, 254, 0.34);}@media (min-width: 640px){.dragon-root .table-frame{padding: 14px;}}.dragon-root .zones-grid{display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;}@media (min-width: 640px){.dragon-root .zones-grid{gap: 14px;}}.dragon-root .bet-zone{position: relative;
      border-radius: 13px;
      overflow: hidden;
      min-height: 144px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      cursor: pointer;
      user-select: none;
      transition: transform 0.1s ease;}@media (min-width: 640px){.dragon-root .bet-zone{min-height: 188px;}}.dragon-root .bet-zone:active{transform: scale(0.985);}.dragon-root .zone-dragon{background: radial-gradient(ellipse 92% 84% at 42% 46%, #4e6ad4 0%, #3049a8 56%, #1f317c 100%);
      box-shadow: inset 0 4px 16px rgba(10, 18, 58, 0.45), inset 0 1px 0 rgba(191, 219, 254, 0.34);}.dragon-root .zone-tie{background: radial-gradient(ellipse 92% 84% at 50% 46%, #45c76e 0%, #259e4c 56%, #157335 100%);
      box-shadow: inset 0 4px 16px rgba(5, 46, 22, 0.42), inset 0 1px 0 rgba(187, 247, 208, 0.36);}.dragon-root .zone-tiger{background: radial-gradient(ellipse 92% 84% at 58% 46%, #e38b46 0%, #c46825 56%, #944613 100%);
      box-shadow: inset 0 4px 16px rgba(67, 20, 7, 0.44), inset 0 1px 0 rgba(254, 215, 170, 0.38);}.dragon-root .bet-zone.win-highlight-dragon{box-shadow: inset 0 0 32px rgba(125, 211, 252, 0.72), 0 0 26px rgba(56, 189, 248, 0.8), 0 0 0 2.5px #e0f2fe;}.dragon-root .bet-zone.win-highlight-tiger{box-shadow: inset 0 0 32px rgba(254, 215, 170, 0.78), 0 0 26px rgba(249, 115, 22, 0.85), 0 0 0 2.5px #fef08a;}.dragon-root .bet-zone.win-highlight-tie{box-shadow: inset 0 0 32px rgba(167, 243, 208, 0.78), 0 0 26px rgba(52, 211, 153, 0.85), 0 0 0 2.5px #fef08a;}.dragon-root .zone-win-pulse{position: absolute;
      inset: 0;
      pointer-events: none;
      opacity: 0;}.dragon-root .bet-zone.win-highlight-dragon .zone-win-pulse{background: radial-gradient(circle, rgba(125, 211, 252, 0.58) 0%, transparent 72%);
      animation: zoneGlow 0.65s ease-in-out infinite;}.dragon-root .bet-zone.win-highlight-tiger .zone-win-pulse{background: radial-gradient(circle, rgba(254, 215, 170, 0.6) 0%, transparent 72%);
      animation: zoneGlow 0.65s ease-in-out infinite;}.dragon-root .bet-zone.win-highlight-tie .zone-win-pulse{background: radial-gradient(circle, rgba(167, 243, 208, 0.6) 0%, transparent 72%);
      animation: zoneGlow 0.65s ease-in-out infinite;}@keyframes zoneGlow{
      0%, 100% { opacity: 0.22; }
      50% { opacity: 0.72; }
    }.dragon-root .zone-head{position: relative;
      z-index: 3;
      padding: 6px 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 800;
      color: rgba(255, 255, 255, 0.95);}.dragon-root .zone-dragon .zone-head{background: rgba(30, 58, 138, 0.65);}.dragon-root .zone-tie .zone-head{background: rgba(6, 78, 59, 0.65);}.dragon-root .zone-tiger .zone-head{background: rgba(124, 45, 18, 0.65);}.dragon-root .zone-center{position: relative;
      z-index: 3;
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      pointer-events: none;
      text-align: center;
      padding: 4px;}.dragon-root .zone-name{font-family: var(--font-display);
      font-weight: 900;
      font-size: clamp(16px, 3vw, 30px);
      letter-spacing: -0.01em;
      text-shadow: 0 2px 5px rgba(0, 0, 0, 0.45);}.dragon-root .zone-odds{font-family: var(--font-mono);
      font-weight: 800;
      font-size: clamp(13px, 2vw, 20px);
      color: rgba(255, 255, 255, 0.92);}.dragon-root .chips-layer{position: absolute;
      inset: 0;
      z-index: 4;
      pointer-events: none;
      overflow: hidden;}.dragon-root .felt-chip{position: absolute;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      font-family: var(--font-mono);
      font-size: 8px;
      font-weight: 900;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 3px 6px rgba(0, 0, 0, 0.55);
      animation: chipDrop 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards;}@media (min-width: 640px){.dragon-root .felt-chip{width: 32px; height: 32px; font-size: 10px;}}@keyframes chipDrop{
      0% { opacity: 0; transform: translate(-50%, -50%) translateY(-20px) scale(1.3); }
      100% { opacity: 1; transform: translate(-50%, -50%) translateY(0) scale(1); }
    }.dragon-root .zone-foot{position: relative;
      z-index: 6;
      padding: 6px 8px;
      background: rgba(0, 0, 0, 0.36);
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 700;
      color: #fde68a;}.dragon-root .undo-chip-btn{border: 0;
      border-radius: 5px;
      padding: 2px 6px;
      background: rgba(0, 0, 0, 0.6);
      color: #ffffff;
      font-family: var(--font-mono);
      font-size: 10px;
      font-weight: 800;
      cursor: pointer;}.dragon-root .ratio-row{margin-top: 10px;
      display: flex;
      align-items: center;
      gap: 10px;}.dragon-root .ratio-badge{width: 24px;
      height: 24px;
      border-radius: 50%;
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 900;
      color: #fff;
      display: inline-flex;
      align-items: center;
      justify-content: center;}.dragon-root .ratio-badge.d{background: linear-gradient(180deg, #38bdf8, #1d4ed8);}.dragon-root .ratio-badge.t{background: linear-gradient(180deg, #fbbf24, #c2410c);}.dragon-root .ratio-track{flex: 1;
      height: 10px;
      border-radius: 99px;
      background: #0f172a;
      border: 1px solid rgba(255, 255, 255, 0.1);
      overflow: hidden;
      display: flex;}.dragon-root .ratio-fill-d{height: 100%;
      background: linear-gradient(90deg, #2563eb, #38bdf8);
      transition: width 0.45s ease;}.dragon-root .ratio-fill-t{height: 100%;
      background: linear-gradient(90deg, #fbbf24, #ea580c);
      transition: width 0.45s ease;}.dragon-root .console-dock{border-radius: 16px;
      border: 1px solid rgba(255, 255, 255, 0.12);
      background: rgba(11, 16, 36, 0.96);
      padding: 12px 14px;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.72);}.dragon-root .console-row{display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 12px;}.dragon-root .chip-tray{display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      flex-wrap: wrap;}.dragon-root .tray-chip{width: 44px;
      height: 44px;
      border-radius: 50%;
      font-family: var(--font-mono);
      font-size: 12px;
      font-weight: 900;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.14s ease, box-shadow 0.14s ease;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.55);}.dragon-root .tray-chip.selected{transform: translateY(-6px) scale(1.1);
      box-shadow: 0 0 0 2.5px #fde047, 0 8px 18px rgba(250, 204, 21, 0.45);}.dragon-root .tray-chip.dim{opacity: 0.42;}.dragon-root .ctrl-group{display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 8px;}.dragon-root .bet-readout{font-size: 12px;
      color: #cbd5e1;
      margin-right: 4px;}.dragon-root .bet-readout strong{font-family: var(--font-mono);
      font-size: 14px;
      color: #fcd34d;}.dragon-root.mode-creditos .bet-readout strong{color: #7dd3fc;}.dragon-root .sub-btn{height: 40px;
      padding: 0 12px;
      border-radius: 9px;
      border: 1px solid rgba(255, 255, 255, 0.14);
      background: rgba(255, 255, 255, 0.06);
      color: #e2e8f0;
      font-family: var(--font-sans);
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
      white-space: nowrap;}.dragon-root .sub-btn:hover:not(:disabled){background: rgba(255, 255, 255, 0.12);}.dragon-root .sub-btn:disabled{opacity: 0.36; cursor: not-allowed;}.dragon-root .deal-btn{height: 44px;
      padding: 0 22px;
      border: 0;
      border-radius: 12px;
      font-family: var(--font-display);
      font-size: 15px;
      font-weight: 900;
      color: #090d16;
      cursor: pointer;
      white-space: nowrap;
      background: linear-gradient(180deg, #fde047 0%, #f59e0b 52%, #b45309 100%);
      box-shadow: 0 5px 0 #78350f, 0 10px 22px rgba(245, 158, 11, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.6);
      transition: transform 0.08s ease;}.dragon-root.mode-creditos .deal-btn{background: linear-gradient(180deg, #7dd3fc 0%, #0ea5e9 52%, #0369a1 100%);
      box-shadow: 0 5px 0 #0c4a6e, 0 10px 22px rgba(14, 165, 233, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.6);}.dragon-root .deal-btn:active:not(:disabled){transform: translateY(3px);}.dragon-root .deal-btn:disabled{opacity: 0.5; cursor: not-allowed;}.dragon-root .helper-foot{margin-top: 10px;
      padding-top: 8px;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 6px;
      font-size: 11px;
      color: #94a3b8;}.dragon-root .toast{position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 60;
      padding: 10px 16px;
      border-radius: 12px;
      background: #0f172a;
      border: 1px solid rgba(251, 191, 36, 0.55);
      color: #fef3c7;
      font-size: 13px;
      font-weight: 700;
      box-shadow: 0 16px 36px rgba(0, 0, 0, 0.75);
      display: none;}.dragon-root .toast.show{display: block; animation: popIn 0.25s ease;}.dragon-root .modal-backdrop{position: fixed;
      inset: 0;
      z-index: 55;
      background: rgba(0, 0, 0, 0.8);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;}.dragon-root .modal-backdrop.open{display: flex;}.dragon-root .modal-box{width: 100%;
      max-width: 640px;
      max-height: 86vh;
      border-radius: 18px;
      border: 1px solid rgba(251, 191, 36, 0.4);
      background: #0d1224;
      color: #f1f5f9;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: 0 26px 60px rgba(0, 0, 0, 0.85);}.dragon-root .modal-head{padding: 14px 18px;
      background: #121933;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      align-items: center;
      justify-content: space-between;}.dragon-root .modal-head h2{margin: 0;
      font-family: var(--font-display);
      font-size: 18px;
      font-weight: 800;}.dragon-root .modal-body{padding: 16px 18px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 14px;}.dragon-root .stat-grid{display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;}.dragon-root .stat-card{border-radius: 12px;
      padding: 12px;
      text-align: center;
      border: 1px solid rgba(255, 255, 255, 0.12);}.dragon-root .road-wrap{border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      background: #080c19;
      padding: 10px;
      overflow-x: auto;}.dragon-root .road-cols{display: flex;
      gap: 6px;
      min-width: max-content;}.dragon-root .road-col{display: flex;
      flex-direction: column;
      gap: 6px;}.dragon-root .road-cell{width: 26px;
      height: 26px;
      border-radius: 6px;
      background: rgba(255, 255, 255, 0.03);
      border: 1px solid rgba(255, 255, 255, 0.04);
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-mono);
      font-size: 11px;
      font-weight: 800;}.dragon-root .road-cell.d{border-radius: 50%; border: 2px solid #38bdf8; color: #bae6fd; background: rgba(12, 74, 110, 0.5);}.dragon-root .road-cell.t{border-radius: 50%; border: 2px solid #fb923c; color: #fed7aa; background: rgba(124, 45, 18, 0.5);}.dragon-root .tie-dot{position: absolute;
      right: -3px;
      bottom: -3px;
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #10b981;
      color: #052e16;
      font-size: 9px;
      font-weight: 900;
      display: flex;
      align-items: center;
      justify-content: center;}@media (max-width: 520px){.dragon-root .guardian-card{aspect-ratio: 3 / 4;}.dragon-root .card-stage{width: 82px; height: 118px;}.dragon-root .corner-rank{font-size: 16px;}}@media (prefers-reduced-motion: reduce){.dragon-root *,.dragon-root *::before,.dragon-root *::after{animation: none !important; transition-duration: 0.01ms !important;}}
.dragon-root{position:relative;width:100%;height:100dvh;overflow:hidden;user-select:none;-webkit-user-select:none}
.dragon-root .exit-btn{height:30px;padding:0 10px;border-radius:9px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#e2e8f0;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;flex-shrink:0}
.dragon-root .exit-btn:hover{background:rgba(255,255,255,.14);color:#fff}
.dragon-root .topbar-inner{flex-wrap:wrap;gap:6px}
@media (max-width:480px){.dragon-root .exit-btn{padding:0 7px}.dragon-root .brand{font-size:14px}}
`;

export const DRAGON_MARKUP = `
  <div class="app-wrap">
    <!-- TOP BAR -->
    <header class="topbar">
      <div class="topbar-inner">
        <button type="button" id="btnBack" class="exit-btn" aria-label="Salir del juego" title="Salir">Salir</button>
        <div class="brand">Dragón vs. Tigre VIP</div>

        <div class="wallet-bar">
          <div class="curr-switch">
            <button type="button" id="btnOro" class="curr-btn active-oro">🪙 Oro</button>
            <button type="button" id="btnCreditos" class="curr-btn">💎 Créditos</button>
          </div>
          <div class="bal-box">
            <span id="balDisplay" class="bal-val">5.000</span>
            <button type="button" id="btnReload" class="reload-btn" title="Ir a la Caja">Caja</button>
          </div>
        </div>

        <div class="top-actions">
          <button type="button" id="btnAuto" class="icon-btn" title="Activar rondas automáticas cada 10s">⏱ Auto</button>
          <button type="button" id="btnSound" class="icon-btn" aria-label="Sonido">🔊</button>
          <button type="button" id="btnRules" class="icon-btn" aria-label="Cómo se juega">?</button>
        </div>
      </div>
    </header>

    <!-- MAIN ARENA -->
    <main id="mainArena" class="main-arena">
      <canvas id="fxCanvas" aria-hidden="true"></canvas>

      <!-- 1. BATTLE STAGE -->
      <section class="battle-stage">
        <div class="stage-grid">
          <!-- AZURE ELECTRIC DRAGON SVG GUARDIAN -->
          <div id="guardianDragon" class="guardian-card guardian-dragon">
            <svg viewBox="0 0 260 195" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-label="Dragón Azul Eléctrico">
              <defs>
                <radialGradient id="dGlow" cx="62%" cy="45%" r="58%">
                  <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.7" />
                  <stop offset="55%" stop-color="#1d4ed8" stop-opacity="0.35" />
                  <stop offset="100%" stop-color="#060c24" stop-opacity="0" />
                </radialGradient>
                <linearGradient id="dScale" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#bae6fd" />
                  <stop offset="45%" stop-color="#0ea5e9" />
                  <stop offset="100%" stop-color="#1e3a8a" />
                </linearGradient>
              </defs>
              <rect width="260" height="195" fill="url(#dGlow)" />
              <!-- Electric Lightning Arcs -->
              <path d="M18 35 L58 62 L44 76 L92 104" stroke="#7dd3fc" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.85" />
              <path d="M26 160 L72 132 L64 118 L116 98" stroke="#38bdf8" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.8" />
              <!-- Serpentine Dragon Body & Neck -->
              <path d="M16 170 C40 120, 74 150, 96 108 C118 68, 92 48, 134 44 C160 42, 184 56, 204 72 L236 66 L216 90 L238 106 L196 106 C176 118, 152 124, 138 148 C126 170, 98 184, 54 184 Z" fill="url(#dScale)" stroke="#e0f2fe" stroke-width="2" />
              <!-- Antler Horns & Crest -->
              <path d="M148 48 L128 16 L146 34 L158 10 L166 42 Z" fill="#7dd3fc" stroke="#ffffff" stroke-width="1.4" />
              <!-- Glowing Eye -->
              <ellipse cx="182" cy="70" rx="9" ry="5" fill="#ffffff" />
              <circle cx="184" cy="70" r="3" fill="#0284c7" />
              <!-- Fangs & Roar Energy -->
              <path d="M196 88 L226 84 L204 98 Z" fill="#e0f2fe" />
              <!-- Whisker -->
              <path d="M214 78 C236 70, 248 48, 232 34" stroke="#bae6fd" stroke-width="2.4" fill="none" stroke-linecap="round" />
            </svg>
            <div class="guardian-label">⚡ DRAGÓN</div>
          </div>

          <!-- CENTER 3D CARDS DUEL -->
          <div class="cards-duel">
            <!-- DRAGON CARD -->
            <div class="card-col">
              <div id="tagDragon" class="card-tag d">Dragón</div>
              <div class="card-stage">
                <div class="card-well"></div>
                <div id="cardDragon" class="card-3d" style="transform: rotateY(0deg) rotateX(6deg) rotateZ(-1.5deg);">
                  <div class="card-face card-back">
                    <div class="card-back-inner">
                      <svg viewBox="0 0 64 84" width="52" height="68" aria-hidden="true">
                        <polygon points="32,6 54,42 32,78 10,42" fill="none" stroke="#eab308" stroke-width="1.6" opacity="0.72" />
                        <path d="M32 16 C23 28 15 35 15 44 C15 51 20 55 26 55 C28.5 55 30.2 53.6 31 52 L28 63 L36 63 L33 52 C33.8 53.6 35.5 55 38 55 C44 55 49 51 49 44 C49 35 41 28 32 16 Z" fill="#facc15" />
                        <circle cx="32" cy="41" r="4.2" fill="#38bdf8" stroke="#fef9c3" stroke-width="1.2" />
                      </svg>
                    </div>
                  </div>
                  <div id="frontDragon" class="card-face card-front"></div>
                </div>
              </div>
              <div id="powerDragon" class="card-power">A(1) – K(13)</div>
            </div>

            <!-- VS OR AUTO COUNTDOWN -->
            <div id="centerIndicator">
              <div class="vs-badge">VS</div>
            </div>

            <!-- TIGER CARD -->
            <div class="card-col">
              <div id="tagTiger" class="card-tag t">Tigre</div>
              <div class="card-stage">
                <div class="card-well"></div>
                <div id="cardTiger" class="card-3d" style="transform: rotateY(0deg) rotateX(6deg) rotateZ(1.5deg);">
                  <div class="card-face card-back">
                    <div class="card-back-inner">
                      <svg viewBox="0 0 64 84" width="52" height="68" aria-hidden="true">
                        <polygon points="32,6 54,42 32,78 10,42" fill="none" stroke="#eab308" stroke-width="1.6" opacity="0.72" />
                        <path d="M32 16 C23 28 15 35 15 44 C15 51 20 55 26 55 C28.5 55 30.2 53.6 31 52 L28 63 L36 63 L33 52 C33.8 53.6 35.5 55 38 55 C44 55 49 51 49 44 C49 35 41 28 32 16 Z" fill="#facc15" />
                        <circle cx="32" cy="41" r="4.2" fill="#fb923c" stroke="#fef9c3" stroke-width="1.2" />
                      </svg>
                    </div>
                  </div>
                  <div id="frontTiger" class="card-face card-front"></div>
                </div>
              </div>
              <div id="powerTiger" class="card-power">A(1) – K(13)</div>
            </div>
          </div>

          <!-- BLAZING FIRE TIGER SVG GUARDIAN -->
          <div id="guardianTiger" class="guardian-card guardian-tiger">
            <svg viewBox="0 0 260 195" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-label="Tigre de Fuego">
              <defs>
                <radialGradient id="tGlow" cx="38%" cy="45%" r="58%">
                  <stop offset="0%" stop-color="#fb923c" stop-opacity="0.75" />
                  <stop offset="55%" stop-color="#c2410c" stop-opacity="0.38" />
                  <stop offset="100%" stop-color="#1f0804" stop-opacity="0" />
                </radialGradient>
                <linearGradient id="tFur" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stop-color="#fde047" />
                  <stop offset="45%" stop-color="#f97316" />
                  <stop offset="100%" stop-color="#9a3412" />
                </linearGradient>
              </defs>
              <rect width="260" height="195" fill="url(#tGlow)" />
              <!-- Blazing Flame Mane Aura -->
              <path d="M120 20 C156 12, 206 32, 240 68 C220 74, 248 112, 232 152 C192 142, 162 178, 114 172 C84 148, 86 90, 120 20 Z" fill="#f97316" opacity="0.42" />
              <!-- Roaring Tiger Head & Leaping Shoulder -->
              <path d="M242 176 C214 128, 198 76, 166 56 C142 40, 112 38, 84 48 L64 34 L66 58 C46 70, 34 88, 36 108 L64 114 L46 130 L86 134 C106 144, 128 156, 146 184 Z" fill="url(#tFur)" stroke="#fef08a" stroke-width="2" />
              <!-- Bold Bengal Stripes -->
              <path d="M110 46 L124 66 M136 48 L146 72 M162 66 L148 92 M182 94 L160 116 M196 126 L170 144" stroke="#1e1b18" stroke-width="5.5" stroke-linecap="round" />
              <!-- Glowing Amber Eye -->
              <ellipse cx="82" cy="76" rx="8.5" ry="5" fill="#fef08a" />
              <circle cx="80" cy="76" r="3" fill="#dc2626" />
              <!-- Roaring Mouth & White Fangs -->
              <path d="M40 106 L74 102 L68 124 L46 122 Z" fill="#7f1d1d" />
              <polygon points="48,105 53,115 57,104" fill="#ffffff" />
              <polygon points="58,122 63,113 67,122" fill="#ffffff" />
            </svg>
            <div class="guardian-label">TIGRE 🔥</div>
          </div>
        </div>

        <!-- OVERLAY 1: NO VA MÁS -->
        <div id="overlayStop" class="stage-overlay">
          <div class="ribbon-bar">¡No Va Más!</div>
        </div>

        <!-- OVERLAY 2: INTRO CLASH -->
        <div id="overlayClash" class="stage-overlay">
          <div class="clash-layer">
            <div class="clash-half-l">
              <span style="font-family:var(--font-display);font-weight:900;font-size:clamp(22px,4vw,38px);color:#e0f2fe;text-shadow:0 0 18px #38bdf8;">⚡ DRAGÓN</span>
            </div>
            <div class="clash-half-r">
              <span style="font-family:var(--font-display);font-weight:900;font-size:clamp(22px,4vw,38px);color:#fef08a;text-shadow:0 0 18px #f97316;">TIGRE 🔥</span>
            </div>
            <div id="vsSlamBox" class="vs-slam-box" style="display:none;">VS</div>
          </div>
        </div>

        <!-- OVERLAY 3: DECISIVE BATTLE STRIKE -->
        <div id="overlayStrike" class="stage-overlay">
          <div id="strikePill" class="strike-pill">⚡ ¡RAYO DEL DRAGÓN!</div>
        </div>
      </section>

      <!-- 2. HISTORY BEAD BAR -->
      <section class="bead-bar">
        <div id="beadList" class="bead-list"></div>
        <button type="button" id="btnTrend" class="trend-btn">📈 Tendencia</button>
      </section>

      <!-- 3. RESULT BANNER -->
      <section id="resultStrip" class="result-strip">
        <div>
          <div id="resTitle" class="result-title">¡VICTORIA DEL DRAGÓN!</div>
          <div id="resSub" class="result-sub">Dragón K (13) vs Tigre 7 (7)</div>
        </div>
        <div style="display:flex;align-items:center;gap:12px;">
          <div id="resPayout" class="result-payout">+500 Oro</div>
          <button type="button" id="btnNextRound" class="trend-btn" style="height:36px;padding:0 14px;font-size:13px;">Nueva Ronda</button>
        </div>
      </section>

      <!-- 4. 3D PERSPECTIVE BETTING TABLE -->
      <section id="tableWrap" class="table-perspective">
        <div id="tableFrame" class="table-frame">
          <div class="zones-grid">
            <!-- DRAGON ZONE -->
            <div id="zoneDragon" class="bet-zone zone-dragon" data-zone="dragon" tabindex="0" role="button">
              <div class="zone-win-pulse"></div>
              <div class="zone-head">
                <span id="starDragon">Mesa</span>
                <span id="totDragon">140</span>
              </div>
              <div class="zone-center">
                <div class="zone-name" style="color:#e0f2fe;">DRAGÓN</div>
                <div class="zone-odds">1:1</div>
              </div>
              <div id="chipsDragon" class="chips-layer"></div>
              <div class="zone-foot">
                <span id="myDragon">Tecla 1</span>
                <button type="button" class="undo-chip-btn" data-undo="dragon" style="display:none;">-1</button>
              </div>
            </div>

            <!-- TIE ZONE -->
            <div id="zoneTie" class="bet-zone zone-tie" data-zone="tie" tabindex="0" role="button">
              <div class="zone-win-pulse"></div>
              <div class="zone-head">
                <span>Mesa</span>
                <span id="totTie">35</span>
              </div>
              <div class="zone-center">
                <div class="zone-name" style="color:#d1fae5;">EMPATE</div>
                <div class="zone-odds">1:13</div>
              </div>
              <div id="chipsTie" class="chips-layer"></div>
              <div class="zone-foot">
                <span id="myTie">Tecla 2</span>
                <button type="button" class="undo-chip-btn" data-undo="tie" style="display:none;">-1</button>
              </div>
            </div>

            <!-- TIGER ZONE -->
            <div id="zoneTiger" class="bet-zone zone-tiger" data-zone="tiger" tabindex="0" role="button">
              <div class="zone-win-pulse"></div>
              <div class="zone-head">
                <span id="starTiger">Mesa</span>
                <span id="totTiger">125</span>
              </div>
              <div class="zone-center">
                <div class="zone-name" style="color:#fef3c7;">TIGRE</div>
                <div class="zone-odds">1:1</div>
              </div>
              <div id="chipsTiger" class="chips-layer"></div>
              <div class="zone-foot">
                <span id="myTiger">Tecla 3</span>
                <button type="button" class="undo-chip-btn" data-undo="tiger" style="display:none;">-1</button>
              </div>
            </div>
          </div>

          <!-- RATIO BAR -->
          <div class="ratio-row">
            <span class="ratio-badge d">D</span>
            <span id="ratioDragonTxt" style="font-family:var(--font-mono);font-size:12px;font-weight:800;color:#7dd3fc;">58%</span>
            <div class="ratio-track">
              <div id="ratioFillD" class="ratio-fill-d" style="width:58%;"></div>
              <div id="ratioFillT" class="ratio-fill-t" style="width:42%;"></div>
            </div>
            <span id="ratioTigerTxt" style="font-family:var(--font-mono);font-size:12px;font-weight:800;color:#fcd34d;">42%</span>
            <span class="ratio-badge t">T</span>
          </div>
        </div>
      </section>

      <!-- 5. BOTTOM BETTING CONSOLE -->
      <section class="console-dock">
        <div class="console-row">
          <div id="chipTray" class="chip-tray"></div>

          <div class="ctrl-group">
            <div class="bet-readout">Apuesta: <strong id="totalBetTxt">0 Oro</strong></div>
            <button type="button" id="btnClear" class="sub-btn">Limpiar</button>
            <button type="button" id="btnRepeat" class="sub-btn">Repetir</button>
            <button type="button" id="btnDouble" class="sub-btn" style="font-family:var(--font-mono);color:#fde68a;">×2</button>
            <button type="button" id="btnDeal" class="deal-btn">✨ Ver Duelo</button>
          </div>
        </div>
        <div class="helper-foot">
          <span>Orden de cartas: <strong style="color:#e2e8f0;">A (1)</strong> menor · 2–10 · <strong style="color:#e2e8f0;">J (11) · Q (12) · K (13)</strong> mayor</span>
          <span>Empate paga <strong style="color:#6ee7b7;">13:1</strong> y devuelve <strong style="color:#e2e8f0;">50%</strong> de apuestas en Dragón o Tigre</span>
        </div>
      </section>
    </main>
  </div>

  <!-- TOAST -->
  <div id="toast" class="toast"></div>

  <!-- TREND MODAL -->
  <div id="trendModal" class="modal-backdrop" role="dialog" aria-modal="true">
    <div class="modal-box">
      <div class="modal-head">
        <h2>📈 Tendencias y Camino Grande</h2>
        <button type="button" class="icon-btn" id="closeTrend">✕</button>
      </div>
      <div class="modal-body">
        <div class="stat-grid">
          <div class="stat-card" style="background:rgba(56,189,248,0.12);border-color:rgba(56,189,248,0.3);">
            <div style="font-size:12px;color:#7dd3fc;font-weight:700;">Dragón (D)</div>
            <div id="statD" style="font-family:var(--font-mono);font-size:24px;font-weight:900;">0</div>
            <div id="statDPct" style="font-family:var(--font-mono);font-size:12px;color:#bae6fd;">0%</div>
          </div>
          <div class="stat-card" style="background:rgba(16,185,129,0.12);border-color:rgba(16,185,129,0.3);">
            <div style="font-size:12px;color:#6ee7b7;font-weight:700;">Empate (1:13)</div>
            <div id="statTie" style="font-family:var(--font-mono);font-size:24px;font-weight:900;">0</div>
            <div id="statTiePct" style="font-family:var(--font-mono);font-size:12px;color:#a7f3d0;">0%</div>
          </div>
          <div class="stat-card" style="background:rgba(249,115,22,0.12);border-color:rgba(249,115,22,0.3);">
            <div style="font-size:12px;color:#fdba74;font-weight:700;">Tigre (T)</div>
            <div id="statT" style="font-family:var(--font-mono);font-size:24px;font-weight:900;">0</div>
            <div id="statTPct" style="font-family:var(--font-mono);font-size:12px;color:#fed7aa;">0%</div>
          </div>
        </div>
        <div>
          <div style="font-size:12px;font-weight:800;text-transform:uppercase;color:#fcd34d;margin-bottom:6px;">Camino Grande (Rachas)</div>
          <div class="road-wrap"><div id="bigRoadCols" class="road-cols"></div></div>
        </div>
        <div>
          <div style="font-size:12px;font-weight:800;text-transform:uppercase;color:#fcd34d;margin-bottom:6px;">Últimos Duelos</div>
          <div id="recentDuelsList" style="border-radius:12px;border:1px solid rgba(255,255,255,0.1);background:#080c19;overflow:hidden;"></div>
        </div>
      </div>
    </div>
  </div>

  <!-- RULES MODAL -->
  <div id="rulesModal" class="modal-backdrop" role="dialog" aria-modal="true">
    <div class="modal-box" style="max-width:480px;">
      <div class="modal-head">
        <h2>Cómo jugar Dragón vs. Tigre VIP</h2>
        <button type="button" class="icon-btn" id="closeRules">✕</button>
      </div>
      <div class="modal-body" style="font-size:14px;line-height:1.55;color:#cbd5e1;">
        <p style="margin:0;">Se reparte <strong style="color:#fff;">una carta para el Dragón</strong> y <strong style="color:#fff;">una carta para el Tigre</strong> desde un zapato de 8 barajas. Gana el lado con la carta más alta (los palos no influyen).</p>
        <div style="border-radius:12px;background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);padding:12px;display:flex;flex-direction:column;gap:6px;font-size:13px;">
          <div style="display:flex;justify-content:space-between;"><strong style="color:#7dd3fc;">Dragón</strong><strong style="font-family:var(--font-mono);color:#fff;">1:1 (doblas tu apuesta)</strong></div>
          <div style="display:flex;justify-content:space-between;"><strong style="color:#fdba74;">Tigre</strong><strong style="font-family:var(--font-mono);color:#fff;">1:1 (doblas tu apuesta)</strong></div>
          <div style="display:flex;justify-content:space-between;"><strong style="color:#6ee7b7;">Empate (Tie)</strong><strong style="font-family:var(--font-mono);color:#6ee7b7;">13:1 (14× retorno)</strong></div>
        </div>
        <p style="margin:0;font-size:12px;color:#94a3b8;"><strong style="color:#e2e8f0;">Regla VIP de Empate:</strong> Si ambas cartas empatan y apostaste a Dragón o Tigre, se te devuelve el 50% de esa apuesta.</p>
        <p style="margin:0;font-size:12px;color:#94a3b8;"><strong style="color:#e2e8f0;">Atajos:</strong> Teclas 1, 2, 3 apuestan · Espacio reparte · R repite · C limpia · Clic derecho quita una ficha.</p>
      </div>
    </div>
  </div>
`;
