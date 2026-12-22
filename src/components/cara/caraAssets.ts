// Cara y Sello VIP: diseño de referencia integrado en Home Cash.
// CSS y marcado generados desde el código de referencia; todos los selectores
// están bajo .cara-root para no afectar al resto de la app.
export const CARA_CSS = `.cara-root{--font-display: 'Outfit', system-ui, -apple-system, sans-serif;
      --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      --font-mono: 'JetBrains Mono', ui-monospace, monospace;}.cara-root *,.cara-root *::before,.cara-root *::after{box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-tap-highlight-color: transparent;}.cara-root button{font-family: inherit;
      border: none;
      background: none;
      color: inherit;
      cursor: pointer;}.cara-root button:disabled{cursor: default;}.cara-root .tabular{font-variant-numeric: tabular-nums;}.cara-root{position: relative;
      height: 100dvh;
      width: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
      transition: background 0.45s ease;}.cara-root.mode-oro{background:
        radial-gradient(ellipse 74% 34% at 50% 0%, rgba(236, 72, 153, 0.24) 0%, rgba(124, 58, 237, 0.16) 40%, transparent 72%),
        radial-gradient(ellipse 52% 40% at 86% 24%, rgba(245, 158, 11, 0.18) 0%, transparent 62%),
        radial-gradient(ellipse 84% 64% at 50% 82%, rgba(13, 110, 96, 0.42) 0%, rgba(7, 54, 52, 0.55) 48%, #041d21 100%),
        linear-gradient(180deg, #1b0f2e 0%, #0d2b30 42%, #051c20 100%);}.cara-root.mode-creditos{background:
        radial-gradient(ellipse 74% 34% at 50% 0%, rgba(56, 189, 248, 0.24) 0%, rgba(99, 102, 241, 0.2) 40%, transparent 72%),
        radial-gradient(ellipse 52% 40% at 14% 24%, rgba(14, 165, 233, 0.18) 0%, transparent 62%),
        radial-gradient(ellipse 84% 64% at 50% 82%, rgba(12, 86, 118, 0.44) 0%, rgba(7, 42, 68, 0.56) 48%, #041524 100%),
        linear-gradient(180deg, #111536 0%, #092438 42%, #041422 100%);}.cara-root .terrace-horizon{position: fixed;
      inset: 0 0 auto 0;
      height: 120px;
      opacity: 0.34;
      pointer-events: none;
      z-index: 0;}.cara-root #fx-canvas{position: fixed;
      inset: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 60;}.cara-root header{position: relative;
      z-index: 20;
      width: 100%;
      max-width: 1024px;
      margin: 0 auto;
      padding: 10px 14px 4px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      flex-shrink: 0;}.cara-root .brand{display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;}.cara-root .brand-badge{width: 34px;
      height: 34px;
      border-radius: 50%;
      background: linear-gradient(135deg, #fde68a 0%, #f59e0b 52%, #92400e 100%);
      padding: 2px;
      box-shadow: 0 3px 12px rgba(245, 158, 11, 0.4);
      flex-shrink: 0;}.cara-root .brand-badge-inner{width: 100%;
      height: 100%;
      border-radius: 50%;
      background: #10262b;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-weight: 900;
      font-size: 11px;
      color: #fcd34d;}.cara-root .brand-title{font-family: var(--font-display);
      font-weight: 800;
      font-size: 15px;
      letter-spacing: -0.01em;
      color: #fffbeb;
      white-space: nowrap;}.cara-root .wallet-cluster{display: flex;
      align-items: center;
      gap: 6px;}.cara-root .wallet-switch{display: flex;
      align-items: center;
      padding: 2px;
      border-radius: 12px;
      background: rgba(0, 0, 0, 0.45);
      border: 1px solid rgba(255, 255, 255, 0.14);}.cara-root .wallet-btn{display: flex;
      align-items: center;
      gap: 5px;
      padding: 6px 10px;
      border-radius: 9px;
      font-size: 12px;
      font-weight: 700;
      white-space: nowrap;
      transition: background 0.16s ease, color 0.16s ease;}.cara-root .wallet-btn.oro{color: rgba(253, 230, 138, 0.85);}.cara-root .wallet-btn.oro.active{background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%);
      color: #1c1917;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);}.cara-root .wallet-btn.creditos{color: rgba(186, 230, 253, 0.85);}.cara-root .wallet-btn.creditos.active{background: linear-gradient(180deg, #7dd3fc 0%, #0ea5e9 100%);
      color: #082f49;
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);}.cara-root .wallet-label{display: none;}.cara-root .wallet-val{font-family: var(--font-mono);
      font-weight: 800;}.cara-root .btn-reload{height: 36px;
      padding: 0 10px;
      border-radius: 11px;
      background: rgba(16, 185, 129, 0.2);
      border: 1px solid rgba(52, 211, 153, 0.42);
      color: #a7f3d0;
      font-family: var(--font-mono);
      font-weight: 800;
      font-size: 12px;
      white-space: nowrap;
      flex-shrink: 0;
      transition: background 0.15s ease;}.cara-root .btn-reload:hover:not(:disabled){background: rgba(16, 185, 129, 0.35);}.cara-root .btn-reload:disabled{opacity: 0.45;}.cara-root .header-actions{display: flex;
      align-items: center;
      gap: 5px;
      flex-shrink: 0;}.cara-root .icon-btn{width: 36px;
      height: 36px;
      border-radius: 11px;
      background: rgba(0, 0, 0, 0.4);
      border: 1px solid rgba(255, 255, 255, 0.14);
      color: #e2e8f0;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.15s ease;}.cara-root .icon-btn:hover{background: rgba(0, 0, 0, 0.62);}.cara-root .icon-btn.accent{color: #fcd34d;}.cara-root main{position: relative;
      z-index: 10;
      flex: 1;
      min-height: 0;
      width: 100%;
      max-width: 1024px;
      margin: 0 auto;
      padding: 4px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;}.cara-root .meta-strip{display: flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      font-size: 12px;
      color: rgba(254, 243, 199, 0.88);
      font-weight: 600;
      flex-shrink: 0;
      flex-wrap: wrap;}.cara-root .meta-sep{color: rgba(255, 255, 255, 0.28);}.cara-root .meta-bet{font-family: var(--font-mono);
      color: #ffffff;
      font-weight: 700;}.cara-root .meta-streak{color: #fcd34d;
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      gap: 4px;}.cara-root .table-wrap{position: relative;
      width: 100%;
      max-width: 820px;
      flex: 1;
      min-height: 210px;
      max-height: 360px;
      display: flex;
      align-items: center;
      justify-content: center;}.cara-root .table-wrap.shaking{animation: tableShake 0.28s ease-out;}.cara-root .status-medallion{position: absolute;
      top: -13px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 30;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 4px 14px;
      border-radius: 999px;
      background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 52%, #b45309 100%);
      border: 2px solid rgba(254, 243, 199, 0.85);
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.65);
      color: #1c1917;
      font-family: var(--font-display);
      font-weight: 900;
      font-size: 11px;
      letter-spacing: 0.04em;
      white-space: nowrap;}.cara-root .wood-rim{width: 100%;
      height: 100%;
      border-radius: 72px;
      padding: 10px;
      background: linear-gradient(180deg, #e5b05c 0%, #c68432 16%, #945819 52%, #6d3c0d 84%, #4a2606 100%);
      box-shadow:
        0 11px 0 #2e1604,
        0 24px 52px rgba(0, 0, 0, 0.78),
        inset 0 2px 1px rgba(255, 236, 186, 0.72),
        inset 0 -3px 6px rgba(32, 12, 0, 0.72);}.cara-root .emerald-rail{width: 100%;
      height: 100%;
      border-radius: 62px;
      padding: 6px;
      background: linear-gradient(180deg, #25b887 0%, #148b63 45%, #0c5d43 100%);
      box-shadow:
        inset 0 2px 3px rgba(167, 243, 208, 0.45),
        inset 0 -2px 5px rgba(2, 32, 22, 0.72),
        0 0 0 1.5px rgba(61, 29, 4, 0.65);}.cara-root .felt-arena{position: relative;
      width: 100%;
      height: 100%;
      border-radius: 56px;
      overflow: hidden;
      display: grid;
      grid-template-columns: 1fr 1fr;
      border: 1px solid rgba(0, 0, 0, 0.35);}.cara-root .bet-zone{position: relative;
      width: 100%;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      transition: filter 0.18s ease, opacity 0.2s ease;
      overflow: hidden;}.cara-root .bet-zone:hover:not(:disabled){filter: brightness(1.06);}.cara-root .bet-zone:active:not(:disabled){filter: brightness(0.96);}.cara-root .bet-zone.sello{background: radial-gradient(ellipse 90% 85% at 45% 42%, #927fe0 0%, #7a66c9 54%, #614eb0 100%);
      box-shadow: inset 0 4px 14px rgba(23, 14, 62, 0.38), inset 0 1px 0 rgba(233, 226, 255, 0.34);}.cara-root .bet-zone.cara{border-left: 1px solid rgba(0, 0, 0, 0.25);
      background: radial-gradient(ellipse 90% 85% at 55% 42%, #ee836a 0%, #dc6a51 54%, #bf5039 100%);
      box-shadow: inset 0 4px 14px rgba(74, 18, 10, 0.36), inset 0 1px 0 rgba(255, 228, 220, 0.34);}.cara-root .bet-zone.winner{z-index: 10;
      animation: winZoneGlow 0.68s ease-in-out infinite;}.cara-root .bet-zone.loser{opacity: 0.62;
      filter: saturate(0.75);}.cara-root .zone-header{position: relative;
      z-index: 10;
      padding: 14px 20px 0;
      display: flex;
      flex-direction: column;
      align-items: center;}.cara-root .bet-zone.sello .zone-header{padding-left: 24px;
      padding-right: 32px;}.cara-root .bet-zone.cara .zone-header{padding-left: 32px;
      padding-right: 24px;}.cara-root .zone-title{font-family: var(--font-display);
      font-weight: 900;
      font-size: 20px;
      letter-spacing: 0.03em;
      text-shadow: 0 1px 0 rgba(255, 255, 255, 0.45);}.cara-root .bet-zone.sello .zone-title{color: #241654;}.cara-root .bet-zone.cara .zone-title{color: #57190e;}.cara-root .zone-odds{font-family: var(--font-mono);
      font-weight: 700;
      font-size: 11px;
      opacity: 0.88;}.cara-root .bet-zone.sello .zone-odds{color: #2e1e68;}.cara-root .bet-zone.cara .zone-odds{color: #6b2114;}.cara-root .zone-relief{position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      padding-bottom: 22px;
      pointer-events: none;}.cara-root .bet-zone.sello .zone-relief{padding-right: 16px;}.cara-root .bet-zone.cara .zone-relief{padding-left: 16px;}.cara-root .zone-relief svg{width: 112px;
      height: 112px;
      opacity: 0.85;}.cara-root .chip-layer{position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 18;}.cara-root .zone-tray{position: relative;
      z-index: 20;
      width: 100%;
      padding: 6px 20px;
      border-top: 1px solid rgba(255, 255, 255, 0.15);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      font-family: var(--font-mono);
      font-weight: 800;
      font-size: 13px;
      color: #fcd34d;}.cara-root .bet-zone.sello .zone-tray{background: rgba(57, 44, 112, 0.92);
      padding-left: 26px;}.cara-root .bet-zone.cara .zone-tray{background: rgba(109, 41, 29, 0.92);
      padding-right: 26px;}.cara-root .vs-wrap{position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      z-index: 22;
      pointer-events: none;}.cara-root .vs-pad{position: relative;
      width: 78px;
      height: 94px;
      border-radius: 999px;
      background: radial-gradient(circle at 50% 44%, #34d399 0%, #109e69 52%, #065f46 100%);
      box-shadow:
        0 0 0 3px rgba(253, 224, 71, 0.48),
        0 8px 24px rgba(0, 0, 0, 0.5),
        inset 0 3px 10px rgba(167, 243, 208, 0.45),
        inset 0 -4px 12px rgba(2, 44, 34, 0.72);
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;}.cara-root .vs-pad svg{position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      opacity: 0.68;}.cara-root .vs-text{position: relative;
      z-index: 2;
      font-family: var(--font-display);
      font-weight: 900;
      font-style: italic;
      font-size: 32px;
      letter-spacing: -0.04em;
      padding-right: 3px;
      background: linear-gradient(180deg, #fef3c7 0%, #fcd34d 48%, #f97316 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      filter: drop-shadow(0 3px 4px rgba(0, 0, 0, 0.72));}.cara-root .coin-overlay{position: absolute;
      inset: 0;
      z-index: 35;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;}.cara-root .coin-stage{perspective: 900px;
      position: relative;
      width: 96px;
      height: 96px;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transform: scale(0.9);
      transition: opacity 0.2s ease, transform 0.2s ease;}.cara-root .coin-stage.visible{opacity: 1;
      transform: scale(1);}.cara-root .coin-shadow{position: absolute;
      width: 78%;
      height: 78%;
      border-radius: 50%;
      background: rgba(0, 0, 0, 0.75);
      filter: blur(6px);
      transform: scale(1);
      opacity: 0.52;}.cara-root .coin-shockwave{position: absolute;
      inset: 0;
      border-radius: 50%;
      border: 3px solid rgba(254, 240, 138, 0.95);
      box-shadow: 0 0 24px rgba(253, 224, 71, 0.9);
      opacity: 0;
      pointer-events: none;}.cara-root .coin-shockwave.fire{animation: shockwaveExpand 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.cara-root .coin-rig{position: relative;
      width: 100%;
      height: 100%;
      transform-style: preserve-3d;
      will-change: transform;}.cara-root .coin-edge-slice{position: absolute;
      inset: 0;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.42);}.cara-root .coin-face{position: absolute;
      inset: 0;
      border-radius: 50%;
      overflow: hidden;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      box-shadow: 0 0 18px rgba(255, 255, 255, 0.35);}.cara-root .coin-face.front{transform: translateZ(6px);}.cara-root .coin-face.back{transform: rotateX(180deg) translateZ(6px);}.cara-root .lock-ribbon-wrap{position: absolute;
      inset: 0 16px;
      z-index: 42;
      display: none;
      align-items: center;
      justify-content: center;
      pointer-events: none;}.cara-root .lock-ribbon-wrap.show{display: flex;}.cara-root .lock-ribbon{padding: 10px 30px;
      border-radius: 999px;
      background: linear-gradient(90deg, rgba(180, 83, 9, 0) 0%, rgba(245, 158, 11, 0.96) 28%, rgba(245, 158, 11, 0.96) 72%, rgba(180, 83, 9, 0) 100%);
      border-top: 1px solid rgba(254, 243, 199, 0.85);
      border-bottom: 1px solid rgba(254, 243, 199, 0.85);
      box-shadow: 0 8px 28px rgba(0, 0, 0, 0.6);
      font-family: var(--font-display);
      font-weight: 900;
      font-size: 17px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: #1c1917;
      animation: ribbonSweep 0.65s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.cara-root .result-overlay{position: absolute;
      inset: 0;
      z-index: 45;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 12px;
      cursor: pointer;}.cara-root .result-overlay.show{display: flex;}.cara-root .win-card{position: relative;
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 16px 26px;
      border-radius: 24px;
      background: linear-gradient(180deg, #172f34 0%, #0e1f24 55%, #081317 100%);
      border: 2px solid #fcd34d;
      box-shadow: 0 18px 52px rgba(0, 0, 0, 0.88), 0 0 32px rgba(251, 191, 36, 0.45);
      overflow: hidden;
      animation: modalPop 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.cara-root .win-rays{position: absolute;
      inset: -96px;
      opacity: 0.72;
      pointer-events: none;
      background: repeating-conic-gradient(
        from 0deg,
        rgba(254, 240, 138, 0.28) 0deg 12deg,
        rgba(254, 240, 138, 0) 12deg 28deg
      );
      animation: raysSpin 10s linear infinite;}.cara-root .win-card-coin{position: relative;
      z-index: 2;
      width: 68px;
      height: 68px;
      flex-shrink: 0;
      filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.6));}.cara-root .win-card-info{position: relative;
      z-index: 2;
      display: flex;
      flex-direction: column;}.cara-root .win-card-kicker{font-family: var(--font-display);
      font-weight: 900;
      font-size: 12px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: #fcd34d;}.cara-root .win-card-amount{font-family: var(--font-display);
      font-weight: 900;
      font-size: 30px;
      line-height: 1.1;
      color: #ffffff;
      text-shadow: 0 2px 10px rgba(250, 204, 21, 0.55);}.cara-root .win-card-currency{font-size: 16px;
      color: #fcd34d;}.cara-root .win-card-net{font-family: var(--font-mono);
      font-size: 12px;
      font-weight: 700;
      color: #6ee7b7;
      margin-top: 2px;}.cara-root .loss-card{display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 20px;
      border-radius: 18px;
      background: rgba(12, 27, 32, 0.95);
      border: 1px solid rgba(255, 255, 255, 0.24);
      box-shadow: 0 16px 42px rgba(0, 0, 0, 0.82);
      animation: modalPop 0.36s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.cara-root .loss-card-coin{width: 48px;
      height: 48px;
      flex-shrink: 0;}.cara-root .bead-row{width: 100%;
      max-width: 760px;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-shrink: 0;}.cara-root .bead-rail{flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      padding: 6px 12px;
      border-radius: 16px;
      background: rgba(16, 38, 43, 0.92);
      border: 1px solid rgba(245, 158, 11, 0.35);
      box-shadow: inset 0 2px 6px rgba(0, 0, 0, 0.55);
      overflow-x: auto;
      scrollbar-width: none;}.cara-root .bead-rail::-webkit-scrollbar{display: none;}.cara-root .bead{position: relative;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-weight: 900;
      font-size: 12px;
      color: #ffffff;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.5), inset 0 1px 1px rgba(255, 255, 255, 0.45);}.cara-root .bead.cara{background: linear-gradient(180deg, #ef6c57 0%, #b93424 100%);
      border: 1px solid rgba(254, 215, 170, 0.4);}.cara-root .bead.sello{background: linear-gradient(180deg, #6e64d4 0%, #3c3491 100%);
      border: 1px solid rgba(221, 214, 254, 0.4);}.cara-root .bead.newest{box-shadow: 0 0 0 2px #fcd34d, 0 2px 6px rgba(0, 0, 0, 0.6);
      animation: beadPop 0.36s cubic-bezier(0.16, 1, 0.3, 1);}.cara-root .bead-new-tag{position: absolute;
      top: -8px;
      right: -7px;
      padding: 1px 4px;
      border-radius: 4px;
      background: #fbbf24;
      color: #1c1917;
      font-size: 8px;
      font-weight: 900;
      line-height: 1.1;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);}.cara-root .btn-trend-rail{height: 40px;
      padding: 0 12px;
      border-radius: 12px;
      background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 55%, #d97706 100%);
      color: #1c1917;
      border: 1px solid rgba(254, 243, 199, 0.78);
      box-shadow: 0 3px 0 #78350f, 0 6px 14px rgba(0, 0, 0, 0.45);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      transition: transform 0.08s ease;}.cara-root .btn-trend-rail:active{transform: translateY(2px);}.cara-root .chip-visual{position: relative;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-mono);
      font-weight: 800;
      box-shadow: 0 3px 0 rgba(0, 0, 0, 0.48), 0 4px 10px rgba(0, 0, 0, 0.42), inset 0 1.5px 1.5px rgba(255, 255, 255, 0.45);}.cara-root .chip-visual::before{content: '';
      position: absolute;
      inset: 2px;
      border-radius: 50%;
      border: 2px dashed rgba(255, 255, 255, 0.82);
      pointer-events: none;}.cara-root .chip-visual::after{content: '';
      position: absolute;
      inset: 5px;
      border-radius: 50%;
      border: 1px solid rgba(255, 255, 255, 0.36);
      background: rgba(0, 0, 0, 0.14);
      pointer-events: none;}.cara-root .chip-visual span{position: relative;
      z-index: 2;
      text-shadow: 0 1px 1px rgba(0, 0, 0, 0.5);}.cara-root .chip-10{background: radial-gradient(circle at 32% 28%, #60a5fa 0%, #2563eb 62%, #1e3a8a 100%); color: #fff;}.cara-root .chip-25{background: radial-gradient(circle at 32% 28%, #34d399 0%, #059669 62%, #064e3b 100%); color: #fff;}.cara-root .chip-50{background: radial-gradient(circle at 32% 28%, #fb923c 0%, #ea580c 62%, #7c2d12 100%); color: #fff;}.cara-root .chip-100{background: radial-gradient(circle at 32% 28%, #e879f9 0%, #a21caf 62%, #4a044e 100%); color: #fff;}.cara-root .chip-250{background: radial-gradient(circle at 32% 28%, #fde047 0%, #ca8a04 62%, #713f12 100%); color: #1c1917;}.cara-root .chip-sm{width: 28px;
      height: 28px;
      font-size: 9px;}.cara-root .chip-md{width: 42px;
      height: 42px;
      font-size: 11px;}.cara-root .placed-chip{position: absolute;
      animation: chipDrop 0.24s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.cara-root footer{position: relative;
      z-index: 20;
      width: 100%;
      max-width: 1024px;
      margin: 0 auto;
      padding: 4px 12px 12px;
      flex-shrink: 0;}.cara-root .toast-wrap{display: flex;
      justify-content: center;
      margin-bottom: 6px;
      min-height: 0;}.cara-root .toast{padding: 6px 14px;
      border-radius: 12px;
      background: #0e2228;
      border: 1px solid rgba(251, 191, 36, 0.55);
      color: #fef3c7;
      font-size: 12px;
      font-weight: 600;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.55);
      animation: toastIn 0.22s ease forwards;}.cara-root .console-bar{border-radius: 18px;
      background: rgba(8, 26, 31, 0.95);
      border: 1px solid rgba(245, 158, 11, 0.26);
      box-shadow: 0 -6px 28px rgba(0, 0, 0, 0.5);
      padding: 10px 12px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      gap: 10px;}.cara-root .chip-rack{display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;}.cara-root .chip-btn{border-radius: 50%;
      transition: transform 0.14s ease, opacity 0.14s ease;}.cara-root .chip-btn.selected{transform: translateY(-6px) scale(1.1);}.cara-root .chip-btn.selected .chip-visual{box-shadow: 0 0 0 2.5px #fef08a, 0 8px 18px rgba(250, 204, 21, 0.45), inset 0 2px 2px rgba(255, 255, 255, 0.55);}.cara-root .chip-btn.cant-afford{opacity: 0.42;}.cara-root .controls-right{width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;}.cara-root .aux-btns{display: flex;
      align-items: center;
      gap: 6px;}.cara-root .btn-aux{height: 44px;
      padding: 0 12px;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: #e2e8f0;
      font-size: 12px;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      white-space: nowrap;
      transition: background 0.14s ease;}.cara-root .btn-aux:hover:not(:disabled){background: rgba(255, 255, 255, 0.16);}.cara-root .btn-aux:disabled{opacity: 0.38;}.cara-root .btn-aux.double{background: rgba(251, 191, 36, 0.15);
      border-color: rgba(251, 191, 36, 0.38);
      color: #fde68a;
      font-family: var(--font-mono);
      font-weight: 800;}.cara-root .aux-text{display: none;}.cara-root .btn-launch{flex: 1;
      height: 44px;
      padding: 0 20px;
      border-radius: 12px;
      font-family: var(--font-display);
      font-weight: 900;
      font-size: 14px;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #1c1917;
      white-space: nowrap;
      transition: transform 0.08s ease, box-shadow 0.08s ease, filter 0.14s ease;}.cara-root .btn-launch.oro{background: linear-gradient(180deg, #fde047 0%, #f59e0b 52%, #b45309 100%);
      box-shadow: 0 5px 0 #78350f, 0 12px 24px rgba(245, 158, 11, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.65);}.cara-root .btn-launch.creditos{background: linear-gradient(180deg, #7dd3fc 0%, #0ea5e9 52%, #0369a1 100%);
      box-shadow: 0 5px 0 #0c4a6e, 0 12px 24px rgba(14, 165, 233, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.65);}.cara-root .btn-launch:hover:not(:disabled){filter: brightness(1.06);}.cara-root .btn-launch:active:not(:disabled){transform: translateY(3px);}.cara-root .btn-launch:disabled{opacity: 0.55;}.cara-root .modal-backdrop{position: fixed;
      inset: 0;
      z-index: 70;
      background: rgba(0, 0, 0, 0.76);
      display: none;
      align-items: center;
      justify-content: center;
      padding: 16px;}.cara-root .modal-backdrop.open{display: flex;}.cara-root .modal-box{width: 100%;
      max-width: 500px;
      border-radius: 20px;
      border: 1px solid rgba(251, 191, 36, 0.42);
      background: #0b1f24;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.85);
      overflow: hidden;
      animation: modalPop 0.34s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.cara-root .modal-header{display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 14px 18px;
      border-bottom: 1px solid rgba(251, 191, 36, 0.2);
      background: #123338;}.cara-root .modal-title{font-family: var(--font-display);
      font-weight: 800;
      font-size: 16px;
      color: #fef3c7;
      display: flex;
      align-items: center;
      gap: 8px;}.cara-root .modal-close{width: 34px;
      height: 34px;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #cbd5e1;
      font-size: 20px;}.cara-root .modal-close:hover{background: rgba(255, 255, 255, 0.1);
      color: #fff;}.cara-root .modal-body{padding: 18px;
      display: flex;
      flex-direction: column;
      gap: 16px;}.cara-root .ratio-labels{display: flex;
      justify-content: space-between;
      font-family: var(--font-mono);
      font-size: 12px;
      font-weight: 700;
      margin-bottom: 6px;}.cara-root .ratio-bar{height: 14px;
      border-radius: 999px;
      overflow: hidden;
      display: flex;
      background: rgba(0, 0, 0, 0.5);
      border: 1px solid rgba(255, 255, 255, 0.12);}.cara-root .ratio-sello{background: linear-gradient(90deg, #6d28d9, #818cf8); transition: width 0.3s ease;}.cara-root .ratio-cara{background: linear-gradient(90deg, #fb923c, #e11d48); transition: width 0.3s ease;}.cara-root .streak-line{display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
      padding: 10px 0;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      color: #cbd5e1;}.cara-root .road-box{border-radius: 12px;
      background: #071519;
      border: 1px solid rgba(255, 255, 255, 0.1);
      padding: 10px;
      overflow-x: auto;
      display: flex;
      align-items: flex-start;
      gap: 6px;
      min-height: 108px;}.cara-root .road-col{display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      flex-shrink: 0;}.cara-root .road-dot{width: 22px;
      height: 22px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-weight: 900;
      font-size: 10px;
      color: #fff;}.cara-root .road-dot.cara{background: linear-gradient(180deg, #fb923c, #e11d48);}.cara-root .road-dot.sello{background: linear-gradient(180deg, #a78bfa, #4338ca);}.cara-root .road-dot.latest{box-shadow: 0 0 0 2px #fcd34d;}.cara-root .seq-grid{display: grid;
      grid-template-columns: repeat(10, 1fr);
      gap: 5px;}.cara-root .seq-cell{height: 30px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-weight: 900;
      font-size: 12px;}.cara-root .seq-cell.cara{background: rgba(244, 63, 94, 0.24); border: 1px solid rgba(251, 113, 133, 0.5); color: #fed7aa;}.cara-root .seq-cell.sello{background: rgba(139, 92, 246, 0.24); border: 1px solid rgba(167, 139, 250, 0.5); color: #ddd6fe;}.cara-root .seq-cell.latest{box-shadow: 0 0 0 2px #fcd34d;}.cara-root .rules-coins{display: flex;
      align-items: center;
      justify-content: center;
      gap: 24px;
      padding: 6px 0;}.cara-root .rules-coin-item{display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      font-family: var(--font-display);
      font-weight: 800;
      font-size: 12px;}.cara-root .rules-p{font-size: 13px;
      line-height: 1.55;
      color: #e2e8f0;}.cara-root .rules-p strong{color: #fde68a;}@keyframes winZoneGlow{
      0%, 100% {
        box-shadow: inset 0 0 26px rgba(254, 240, 138, 0.55), 0 0 24px rgba(250, 204, 21, 0.5);
        filter: brightness(1.06);
      }
      50% {
        box-shadow: inset 0 0 44px rgba(255, 255, 255, 0.78), 0 0 36px rgba(250, 204, 21, 0.85);
        filter: brightness(1.18);
      }
    }@keyframes chipDrop{
      0% { opacity: 0; transform: translate(-50%, -50%) translateY(-20px) scale(1.36); }
      65% { opacity: 1; transform: translate(-50%, -50%) translateY(2px) scale(0.95); }
      100% { opacity: 1; transform: translate(-50%, -50%) translateY(0) scale(1); }
    }@keyframes ribbonSweep{
      0% { opacity: 0; transform: scaleX(0.35); }
      20% { opacity: 1; transform: scaleX(1.02); }
      82% { opacity: 1; transform: scaleX(1); }
      100% { opacity: 0; transform: scaleX(1.04); }
    }@keyframes shockwaveExpand{
      0% { opacity: 0.95; transform: scale(0.45); }
      100% { opacity: 0; transform: scale(2.4); }
    }@keyframes tableShake{
      0%, 100% { transform: translate3d(0, 0, 0); }
      20% { transform: translate3d(0, 4px, 0); }
      45% { transform: translate3d(0, -3px, 0); }
      70% { transform: translate3d(0, 2px, 0); }
    }@keyframes modalPop{
      0% { opacity: 0; transform: scale(0.75) translateY(16px); }
      62% { opacity: 1; transform: scale(1.03) translateY(-2px); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    }@keyframes raysSpin{
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }@keyframes beadPop{
      0% { opacity: 0; transform: scale(0.5); }
      70% { opacity: 1; transform: scale(1.14); }
      100% { opacity: 1; transform: scale(1); }
    }@keyframes toastIn{
      from { opacity: 0; transform: translateY(6px); }
      to { opacity: 1; transform: translateY(0); }
    }@media (min-width: 640px){.cara-root header{padding: 14px 20px 4px;}.cara-root .brand-title{font-size: 18px;}.cara-root .wallet-label{display: inline;}.cara-root .wallet-btn{padding: 7px 12px; font-size: 13px;}.cara-root .meta-strip{font-size: 13px;}.cara-root .table-wrap{max-height: 390px;}.cara-root .wood-rim{border-radius: 144px; padding: 14px;}.cara-root .emerald-rail{border-radius: 130px; padding: 8px;}.cara-root .felt-arena{border-radius: 122px;}.cara-root .zone-header{padding-top: 20px;}.cara-root .bet-zone.sello .zone-header{padding-left: 52px;}.cara-root .bet-zone.cara .zone-header{padding-right: 52px;}.cara-root .zone-title{font-size: 30px;}.cara-root .zone-odds{font-size: 13px;}.cara-root .zone-relief svg{width: 164px; height: 164px;}.cara-root .zone-tray{font-size: 16px; padding: 8px 32px;}.cara-root .vs-pad{width: 112px; height: 132px;}.cara-root .vs-text{font-size: 46px;}.cara-root .coin-stage{width: 124px; height: 124px;}.cara-root .bead{width: 32px; height: 32px; font-size: 13px;}.cara-root .chip-sm{width: 32px; height: 32px; font-size: 10px;}.cara-root .chip-md{width: 48px; height: 48px; font-size: 12px;}.cara-root .console-bar{flex-direction: row; padding: 10px 16px;}.cara-root .controls-right{width: auto; justify-content: flex-end;}.cara-root .btn-launch{flex: initial; min-width: 184px; height: 48px; font-size: 15px;}}@media (min-width: 768px){.cara-root .aux-text{display: inline;}}@media (prefers-reduced-motion: reduce){.cara-root *,.cara-root *::before,.cara-root *::after{animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;}}
.cara-root{position:relative;width:100%;height:100dvh;overflow:hidden;color:#f5f2eb;font-family:var(--font-sans);user-select:none;-webkit-user-select:none}
.cara-root .exit-btn{height:30px;padding:0 9px;border-radius:9px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#e2e8f0;font-family:var(--font-sans);font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;flex-shrink:0}
.cara-root .exit-btn:hover{background:rgba(255,255,255,.14);color:#fff}
.cara-root .caja-btn{height:30px;padding:0 9px;border-radius:9px;border:1px solid rgba(52,211,153,.45);background:rgba(16,185,129,.16);color:#6ee7b7;font-family:var(--font-mono);font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap}
.cara-root .caja-btn:hover{background:rgba(16,185,129,.28)}
.cara-root header{flex-wrap:wrap;gap:6px}
@media (max-width:480px){.cara-root .brand-title{font-size:14px}.cara-root .exit-btn{padding:0 7px}.cara-root .wallet-cluster{gap:6px}}
`;

export const CARA_MARKUP = `
    <!-- Palace Terrace Horizon Silhouette -->
    <svg class="terrace-horizon" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
      <g stroke="#fde68a" stroke-opacity="0.55" stroke-width="1.2">
        <circle cx="170" cy="36" r="24" fill="none" stroke-dasharray="2 7"></circle>
        <circle cx="1030" cy="40" r="28" fill="none" stroke-dasharray="2 7"></circle>
      </g>
      <rect x="0" y="96" width="1200" height="4" fill="#f8fafc" fill-opacity="0.18"></rect>
      <g fill="#f8fafc" fill-opacity="0.12" id="balustrade-posts"></g>
    </svg>

    <!-- Canvas Fireworks & Coins/Gems Layer -->
    <canvas id="fx-canvas" aria-hidden="true"></canvas>

    <!-- HEADER -->
    <header>
      <button type="button" id="btn-back" class="exit-btn" aria-label="Salir del juego" title="Salir">Salir</button>
      <div class="brand">
        <div class="brand-badge"><div class="brand-badge-inner">C·S</div></div>
        <h1 class="brand-title">Cara y Sello VIP</h1>
      </div>

      <div class="wallet-cluster">
        <div class="wallet-switch">
          <button type="button" id="btn-mode-oro" class="wallet-btn oro active">
            <span>🪙</span>
            <span class="wallet-label">Oro</span>
            <span class="wallet-val tabular" id="bal-oro">5.000</span>
          </button>
          <button type="button" id="btn-mode-creditos" class="wallet-btn creditos">
            <span>💎</span>
            <span class="wallet-label">Créditos</span>
            <span class="wallet-val tabular" id="bal-creditos">2.500</span>
          </button>
        </div>
        <button type="button" id="btn-caja" class="caja-btn" title="Ir a la Caja"><span>Caja</span></button>
      </div>

      <div class="header-actions">
        <button type="button" id="btn-trend-top" class="icon-btn accent" title="Tendencia" aria-label="Ver gráfico de tendencia">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
        </button>
        <button type="button" id="btn-rules" class="icon-btn" title="Cómo se juega" aria-label="Cómo se juega">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
        </button>
        <button type="button" id="btn-mute" class="icon-btn" title="Sonido" aria-label="Activar o silenciar sonido">
          <svg id="icon-vol-on" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>
          <svg id="icon-vol-off" style="display:none;color:#fda4af" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>
        </button>
      </div>
    </header>

    <!-- MAIN ARENA -->
    <main>
      <div class="meta-strip">
        <span>Pago 1:1 (×2)</span>
        <span class="meta-sep">·</span>
        <span class="meta-bet tabular" id="meta-total-bet">Apuesta actual: 0 Oro</span>
        <span id="meta-streak-wrap" style="display:none;">
          <span class="meta-sep">·</span>
          <span class="meta-streak" id="meta-streak">🔥 Racha ×0</span>
        </span>
      </div>

      <!-- CARVED OVAL CASINO TABLE -->
      <div class="table-wrap" id="table-wrap">
        <div class="status-medallion" id="status-medallion">✦ ELIGE SELLO O CARA</div>

        <div class="wood-rim">
          <div class="emerald-rail">
            <div class="felt-arena">
              <!-- SELLO ZONE -->
              <button type="button" id="zone-sello" class="bet-zone sello" aria-label="Apostar a Sello, paga 1 a 1">
                <div class="zone-header">
                  <span class="zone-title">SELLO</span>
                  <span class="zone-odds">1:1 · ×2</span>
                </div>
                <div class="zone-relief" id="relief-sello"></div>
                <div class="chip-layer" id="chips-sello"></div>
                <div class="zone-tray tabular">
                  <span id="total-sello">0</span>
                  <span id="star-sello" style="display:none;">★</span>
                </div>
              </button>

              <!-- CARA ZONE -->
              <button type="button" id="zone-cara" class="bet-zone cara" aria-label="Apostar a Cara, paga 1 a 1">
                <div class="zone-header">
                  <span class="zone-title">CARA</span>
                  <span class="zone-odds">1:1 · ×2</span>
                </div>
                <div class="zone-relief" id="relief-cara"></div>
                <div class="chip-layer" id="chips-cara"></div>
                <div class="zone-tray tabular">
                  <span id="total-cara">0</span>
                  <span id="star-cara" style="display:none;">★</span>
                </div>
              </button>

              <!-- CENTER FIERY VS MEDALLION -->
              <div class="vs-wrap">
                <div class="vs-pad">
                  <svg viewBox="0 0 120 120" aria-hidden="true">
                    <defs>
                      <radialGradient id="vsFlame" cx="50%" cy="55%" r="52%">
                        <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95"></stop>
                        <stop offset="48%" stop-color="#f59e0b" stop-opacity="0.58"></stop>
                        <stop offset="100%" stop-color="#10b981" stop-opacity="0"></stop>
                      </radialGradient>
                    </defs>
                    <circle cx="60" cy="60" r="52" fill="url(#vsFlame)"></circle>
                    <path d="M60 12 C74 30 92 38 86 64 C96 58 98 76 84 94 C72 106 48 106 36 94 C22 78 24 58 34 64 C28 38 46 30 60 12 Z" fill="#fbbf24" fill-opacity="0.28"></path>
                  </svg>
                  <span class="vs-text">VS</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- 3D METALLIC SPINNING COIN -->
        <div class="coin-overlay">
          <div class="coin-stage" id="coin-stage">
            <div class="coin-shadow" id="coin-shadow"></div>
            <div class="coin-shockwave" id="coin-shockwave"></div>
            <div class="coin-rig" id="coin-rig"></div>
          </div>
        </div>

        <!-- LOCKED BETS RIBBON -->
        <div class="lock-ribbon-wrap" id="lock-ribbon">
          <div class="lock-ribbon">¡Apuestas Cerradas!</div>
        </div>

        <!-- RESULT CELEBRATION OVERLAY -->
        <div class="result-overlay" id="result-overlay" role="status" aria-live="polite"></div>
      </div>

      <!-- BEAD HISTORY RAIL -->
      <div class="bead-row">
        <div class="bead-rail" id="bead-rail"></div>
        <button type="button" id="btn-trend-rail" class="btn-trend-rail" aria-label="Abrir gráfico de tendencias">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>
        </button>
      </div>
    </main>

    <!-- FOOTER BETTING CONSOLE -->
    <footer>
      <div class="toast-wrap" id="toast-wrap"></div>
      <div class="console-bar">
        <div class="chip-rack" id="chip-rack"></div>
        <div class="controls-right">
          <div class="aux-btns">
            <button type="button" id="btn-clear" class="btn-aux" title="Limpiar fichas">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
              <span class="aux-text">Limpiar</span>
            </button>
            <button type="button" id="btn-repeat" class="btn-aux" title="Repetir última apuesta">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>
              <span class="aux-text">Repetir</span>
            </button>
            <button type="button" id="btn-double" class="btn-aux double" title="Duplicar apuesta actual">×2</button>
          </div>
          <button type="button" id="btn-launch" class="btn-launch oro">¡Lanzar Moneda!</button>
        </div>
      </div>
    </footer>

    <!-- TREND MODAL -->
    <div class="modal-backdrop" id="modal-trend" role="dialog" aria-modal="true" aria-label="Gráfico de Tendencias">
      <div class="modal-box" id="modal-trend-box">
        <div class="modal-header">
          <div class="modal-title" id="trend-title">Tendencia de Mesa</div>
          <button type="button" class="modal-close" id="close-trend" aria-label="Cerrar">×</button>
        </div>
        <div class="modal-body">
          <div>
            <div class="ratio-labels">
              <span style="color:#c4b5fd" id="trend-sello-label">SELLO · 50%</span>
              <span style="color:#fdba74" id="trend-cara-label">50% · CARA</span>
            </div>
            <div class="ratio-bar">
              <div class="ratio-sello" id="trend-sello-bar" style="width:50%"></div>
              <div class="ratio-cara" id="trend-cara-bar" style="width:50%"></div>
            </div>
          </div>
          <div class="streak-line">
            <span id="trend-cur-streak">🔥 Racha actual: —</span>
            <span class="tabular" style="font-family:var(--font-mono);color:#fde68a" id="trend-max-streak">Máx. racha: 0</span>
          </div>
          <div>
            <div style="font-size:12px;font-weight:700;color:#cbd5e1;margin-bottom:6px;">Camino de Rachas (Columnas Consecutivas)</div>
            <div class="road-box" id="trend-road"></div>
          </div>
          <div>
            <div style="font-size:12px;font-weight:700;color:#cbd5e1;margin-bottom:6px;">Secuencia Reciente</div>
            <div class="seq-grid" id="trend-seq"></div>
          </div>
        </div>
      </div>
    </div>

    <!-- RULES MODAL -->
    <div class="modal-backdrop" id="modal-rules" role="dialog" aria-modal="true" aria-label="Cómo se juega">
      <div class="modal-box" id="modal-rules-box">
        <div class="modal-header">
          <div class="modal-title">Cómo se juega · Cara y Sello VIP</div>
          <button type="button" class="modal-close" id="close-rules" aria-label="Cerrar">×</button>
        </div>
        <div class="modal-body">
          <div class="rules-coins">
            <div class="rules-coin-item" style="color:#c4b5fd">
              <div style="width:64px;height:64px" id="rules-coin-sello"></div>
              <span>SELLO · 1:1</span>
            </div>
            <span style="font-family:var(--font-display);font-weight:900;font-style:italic;font-size:20px;color:#fcd34d">VS</span>
            <div class="rules-coin-item" style="color:#fdba74">
              <div style="width:64px;height:64px" id="rules-coin-cara"></div>
              <span>CARA · 1:1</span>
            </div>
          </div>
          <p class="rules-p"><strong>1. Elige tu moneda:</strong> Alterna en cualquier momento entre <strong>Oro</strong> y <strong>Créditos</strong> en la barra superior y recarga con <strong>+1K</strong> cuando quieras.</p>
          <p class="rules-p"><strong>2. Coloca tus fichas:</strong> Selecciona una ficha (10 a 250) y toca <strong>SELLO</strong> (violeta) o <strong>CARA</strong> (coral) en la mesa. Clic derecho quita la última ficha.</p>
          <p class="rules-p"><strong>3. Lanza la moneda 3D:</strong> Pulsa <strong>¡Lanzar Moneda!</strong> (o la tecla <strong>Espacio</strong>). Si aciertas el lado ganador, cobras el <strong>doble (1:1 · ×2)</strong> al instante.</p>
          <p class="rules-p tabular" id="rules-best-streak" style="display:none;padding-top:8px;border-top:1px solid rgba(255,255,255,0.1);color:#fcd34d;font-family:var(--font-mono);font-size:12px;"></p>
        </div>
      </div>
    </div>
`;
