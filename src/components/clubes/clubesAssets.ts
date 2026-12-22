// Clubes VIP: diseño de referencia integrado en Home Cash.
// CSS y marcado generados desde el código de referencia; todos los selectores
// están bajo .clubes-root para no afectar al resto de la app.
export const CLUBES_CSS = `.clubes-root{--font-display: "Outfit", system-ui, -apple-system, sans-serif;
        --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
        --font-mono: "JetBrains Mono", ui-monospace, monospace;}.clubes-root *{box-sizing: border-box;
        margin: 0;
        padding: 0;
        -webkit-tap-highlight-color: transparent;}.clubes-root.mode-oro{background:
          radial-gradient(ellipse 76% 48% at 50% 4%, rgba(16, 185, 129, 0.24) 0%, transparent 56%),
          radial-gradient(ellipse 56% 44% at 88% 86%, rgba(234, 179, 8, 0.18) 0%, transparent 60%),
          radial-gradient(ellipse 50% 40% at 12% 80%, rgba(30, 64, 175, 0.24) 0%, transparent 62%),
          linear-gradient(180deg, #091428 0%, #050b18 58%, #02050b 100%);}.clubes-root.mode-creditos{background:
          radial-gradient(ellipse 76% 48% at 50% 4%, rgba(56, 189, 248, 0.26) 0%, transparent 56%),
          radial-gradient(ellipse 56% 44% at 88% 86%, rgba(16, 185, 129, 0.17) 0%, transparent 60%),
          radial-gradient(ellipse 50% 40% at 12% 80%, rgba(99, 102, 241, 0.22) 0%, transparent 62%),
          linear-gradient(180deg, #07142b 0%, #050b1c 58%, #02050d 100%);}.clubes-root .app{position: relative;
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 100dvh;
        overflow: hidden;}.clubes-root .hidden{display: none !important;}.clubes-root .topbar{position: relative;
        z-index: 20;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 7px 10px;
        background: rgba(5, 10, 22, 0.92);
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);}.clubes-root .brand{display: flex;
        align-items: center;
        gap: 7px;
        min-width: 0;}.clubes-root .brand-title{font-family: var(--font-display);
        font-size: 15px;
        font-weight: 800;
        letter-spacing: -0.02em;
        color: #fff;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;}.clubes-root .top-controls{display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;}.clubes-root .currency-switch{display: flex;
        align-items: center;
        padding: 2px;
        border-radius: 9px;
        background: rgba(0, 0, 0, 0.55);
        border: 1px solid rgba(255, 255, 255, 0.12);}.clubes-root .curr-btn{display: inline-flex;
        align-items: center;
        gap: 4px;
        border: none;
        background: transparent;
        color: #cbd5e1;
        font-family: var(--font-sans);
        font-size: 12px;
        font-weight: 700;
        padding: 4px 8px;
        border-radius: 7px;
        cursor: pointer;
        white-space: nowrap;}.clubes-root .curr-btn.active-oro{background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%);
        color: #1f1302;}.clubes-root .curr-btn.active-creditos{background: linear-gradient(180deg, #7dd3fc 0%, #2563eb 100%);
        color: #ffffff;}.clubes-root .balance-box{display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 4px 8px;
        border-radius: 9px;
        background: rgba(0, 0, 0, 0.55);
        border: 1px solid rgba(255, 255, 255, 0.12);}.clubes-root .balance-val{font-family: var(--font-mono);
        font-size: 12px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        color: #fff;}.clubes-root .reload-btn{display: inline-flex;
        align-items: center;
        gap: 1px;
        height: 21px;
        padding: 0 6px;
        border: none;
        border-radius: 5px;
        font-family: var(--font-sans);
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;}.clubes-root.mode-oro .reload-btn{background: rgba(251, 191, 36, 0.22);
        color: #fde68a;}.clubes-root.mode-creditos .reload-btn{background: rgba(56, 189, 248, 0.22);
        color: #bae6fd;}.clubes-root .icon-btn{width: 32px;
        height: 32px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 9px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.06);
        color: #e2e8f0;
        cursor: pointer;}.clubes-root .icon-btn:hover{background: rgba(255, 255, 255, 0.14);
        color: #fff;}.clubes-root .stage{position: relative;
        flex: 1 1 0%;
        min-height: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 8px;}.clubes-root .board-frame{position: relative;
        display: flex;
        flex-direction: column;
        width: 100%;
        max-width: 980px;
        height: 100%;
        border-radius: 22px;
        padding: 8px;}.clubes-root.mode-oro .board-frame{background: linear-gradient(180deg, #2b3550 0%, #192136 16%, #0f1627 65%, #090e1a 100%);
        border: 2px solid rgba(245, 196, 81, 0.56);
        box-shadow:
          0 10px 0 #070b14,
          0 22px 48px rgba(0, 0, 0, 0.85),
          inset 0 2px 0 rgba(254, 243, 199, 0.42),
          inset 0 -4px 8px rgba(0, 0, 0, 0.72),
          inset 0 0 0 2px rgba(202, 138, 4, 0.24);}.clubes-root.mode-creditos .board-frame{background: linear-gradient(180deg, #21345c 0%, #142242 16%, #0c152c 65%, #070d1c 100%);
        border: 2px solid rgba(96, 174, 252, 0.58);
        box-shadow:
          0 10px 0 #050914,
          0 22px 48px rgba(0, 0, 0, 0.86),
          inset 0 2px 0 rgba(224, 242, 254, 0.42),
          inset 0 -4px 8px rgba(0, 0, 0, 0.72),
          inset 0 0 0 2px rgba(56, 189, 248, 0.24);}.clubes-root .clasp-top,.clubes-root .clasp-bot{pointer-events: none;
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
        width: 96px;
        height: 6px;}.clubes-root .clasp-top{top: -2px;
        border-radius: 0 0 99px 99px;}.clubes-root .clasp-bot{bottom: -2px;
        border-radius: 99px 99px 0 0;}.clubes-root.mode-oro .clasp-top,.clubes-root.mode-oro .clasp-bot{background: linear-gradient(90deg, #d97706, #fef08a, #d97706);}.clubes-root.mode-creditos .clasp-top,.clubes-root.mode-creditos .clasp-bot{background: linear-gradient(90deg, #2563eb, #bae6fd, #2563eb);}.clubes-root .hist-bar{flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 6px;
        padding: 4px 8px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(5, 9, 20, 0.86);}.clubes-root .hist-label{display: none;
        font-size: 11px;
        font-weight: 600;
        color: #94a3b8;
        flex-shrink: 0;}.clubes-root .hist-list{flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 4px;
        overflow: hidden;}.clubes-root .hist-newest{border-radius: 999px;
        background: rgba(251, 191, 36, 0.2);
        padding: 2px;
        box-shadow: 0 0 0 1.5px #fcd34d, 0 0 10px rgba(250, 204, 21, 0.72);}.clubes-root .trend-btn{flex-shrink: 0;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        border: none;
        border-radius: 8px;
        padding: 5px 9px;
        background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%);
        color: #1f1302;
        font-family: var(--font-sans);
        font-size: 11px;
        font-weight: 800;
        box-shadow: 0 2px 0 #92400e;
        cursor: pointer;}.clubes-root .trend-btn-label{display: none;}.clubes-root .board-well{position: relative;
        flex: 1 1 0%;
        min-height: 0;
        display: grid;
        grid-template-columns: repeat(9, minmax(0, 1fr));
        grid-template-rows: repeat(5, minmax(0, 1fr));
        gap: 4px;
        padding: 4px;
        border-radius: 16px;
        background: linear-gradient(180deg, #060b16 0%, #0a1426 100%);
        box-shadow:
          inset 0 4px 12px rgba(0, 0, 0, 0.85),
          inset 0 0 0 1px rgba(255, 255, 255, 0.08),
          0 1px 0 rgba(255, 255, 255, 0.14);}.clubes-root .track-tile{position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 8px;
        background:
          linear-gradient(165deg, rgba(52, 211, 153, 0.22) 0%, rgba(15, 118, 110, 0.28) 42%, rgba(6, 48, 52, 0.88) 100%),
          linear-gradient(180deg, #115e59 0%, #083336 100%);
        border: 1px solid rgba(110, 231, 183, 0.34);
        box-shadow:
          0 3px 0 rgba(3, 18, 22, 0.95),
          inset 0 1px 0 rgba(209, 250, 229, 0.36),
          inset 0 -2px 4px rgba(0, 0, 0, 0.52);
        transition: transform 0.08s ease, box-shadow 0.08s ease, border-color 0.08s ease;}.clubes-root .track-tile::after{content: "";
        position: absolute;
        inset: 1px 2px 52% 2px;
        border-radius: 6px;
        background: linear-gradient(180deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0) 100%);
        pointer-events: none;}.clubes-root .track-tile svg{position: relative;
        z-index: 2;
        width: 74%;
        height: 74%;
        max-width: 44px;
        max-height: 44px;
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.65));}.clubes-root .track-head{background: linear-gradient(180deg, #fef08a 0%, #f59e0b 52%, #b45309 100%) !important;
        border-color: #ffffff !important;
        box-shadow: 0 4px 0 #78350f, 0 0 22px rgba(250, 204, 21, 0.96), inset 0 1px 2px rgba(255, 255, 255, 0.92) !important;
        transform: translateY(-2px) scale(1.07);
        z-index: 15;}.clubes-root .track-tail-1{background: linear-gradient(180deg, rgba(253, 224, 71, 0.65) 0%, rgba(217, 119, 6, 0.58) 100%) !important;
        border-color: rgba(254, 240, 138, 0.85) !important;
        box-shadow: 0 3px 0 rgba(120, 53, 15, 0.8), 0 0 14px rgba(250, 204, 21, 0.55) !important;
        z-index: 10;}.clubes-root .track-tail-2{background: linear-gradient(180deg, rgba(250, 204, 21, 0.34) 0%, rgba(180, 83, 9, 0.3) 100%) !important;
        border-color: rgba(253, 224, 71, 0.48) !important;
        box-shadow: 0 0 8px rgba(250, 204, 21, 0.28) !important;}.clubes-root .win-cell-glow{z-index: 14;
        border-color: #fef08a !important;
        animation: winCellGlow 0.65s ease-in-out infinite;}.clubes-root .pitch{position: relative;
        grid-column: 2 / 9;
        grid-row: 2 / 5;
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        grid-template-rows: repeat(2, minmax(0, 1fr));
        border-radius: 12px;
        overflow: hidden;
        background:
          repeating-linear-gradient(
            90deg,
            rgba(255, 255, 255, 0.04) 0px,
            rgba(255, 255, 255, 0.04) 24px,
            rgba(0, 0, 0, 0.03) 24px,
            rgba(0, 0, 0, 0.03) 48px
          ),
          radial-gradient(ellipse 88% 76% at 50% 48%, #22c55e 0%, #15803d 56%, #0d5c43 100%);
        box-shadow:
          inset 0 5px 14px rgba(0, 0, 0, 0.45),
          inset 0 0 0 1.5px rgba(187, 247, 208, 0.52),
          0 2px 0 rgba(255, 255, 255, 0.12);}.clubes-root .pitch-lines{pointer-events: none;
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        opacity: 0.25;}.clubes-root .bet-pocket{position: relative;
        z-index: 2;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        padding: 4px;
        border: 1px solid rgba(167, 243, 208, 0.26);
        background: rgba(2, 44, 34, 0.16);
        color: #fff;
        font-family: var(--font-sans);
        cursor: pointer;
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.22),
          inset 0 -3px 8px rgba(0, 0, 0, 0.26);
        transition: transform 0.1s ease, background-color 0.14s ease;}.clubes-root .bet-pocket.row-bot{background: rgba(2, 44, 34, 0.28);}.clubes-root .bet-pocket:hover:not(:disabled){background: rgba(255, 255, 255, 0.11);}.clubes-root .bet-pocket:active:not(:disabled){transform: scale(0.97);}.clubes-root .bet-pocket:disabled{cursor: default;}.clubes-root .pocket-head{width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 2px;
        padding: 0 2px;}.clubes-root .pocket-name{font-size: 9px;
        font-weight: 800;
        color: rgba(255, 255, 255, 0.88);
        text-shadow: 0 1px 2px rgba(0, 0, 0, 0.75);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;}.clubes-root .pocket-mult{padding: 1px 4px;
        border-radius: 4px;
        background: rgba(0, 0, 0, 0.36);
        font-family: var(--font-mono);
        font-size: 10px;
        font-weight: 900;
        color: #fde68a;
        font-variant-numeric: tabular-nums;}.clubes-root .pocket-crest{margin: auto 0;
        display: flex;
        align-items: center;
        justify-content: center;}.clubes-root .pocket-crest svg{width: 28px;
        height: 28px;
        filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.5));}.clubes-root .chip-slot{min-height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;}.clubes-root .chip-stack-wrap{pointer-events: none;
        display: inline-flex;
        align-items: center;
        gap: 3px;
        animation: chipDrop 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.clubes-root .chip-pile{position: relative;
        flex-shrink: 0;}.clubes-root .chip-pile-item{position: absolute;
        left: 0;
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.65));}.clubes-root .chip-amt{padding: 1px 4px;
        border-radius: 4px;
        background: rgba(0, 0, 0, 0.78);
        border: 1px solid rgba(252, 211, 77, 0.48);
        font-family: var(--font-mono);
        font-size: 10px;
        font-weight: 700;
        color: #fde68a;
        font-variant-numeric: tabular-nums;}.clubes-root .floodlights{pointer-events: none;
        position: absolute;
        inset: 0;
        z-index: 20;
        overflow: hidden;
        border-radius: 16px;
        animation: floodlightSweep 0.85s ease-in-out infinite;}.clubes-root .fl-tl,.clubes-root .fl-tr,.clubes-root .fl-bl,.clubes-root .fl-br{position: absolute;
        width: 50%;
        height: 50%;}.clubes-root .fl-tl{top: 0; left: 0; background: conic-gradient(from 115deg at 0% 0%, rgba(255,255,255,0) 0deg, rgba(224,242,254,0.52) 18deg, rgba(255,255,255,0) 42deg);}.clubes-root .fl-tr{top: 0; right: 0; background: conic-gradient(from 205deg at 100% 0%, rgba(255,255,255,0) 0deg, rgba(224,242,254,0.52) 18deg, rgba(255,255,255,0) 42deg);}.clubes-root .fl-bl{bottom: 0; left: 0; background: conic-gradient(from 25deg at 0% 100%, rgba(255,255,255,0) 0deg, rgba(224,242,254,0.46) 18deg, rgba(255,255,255,0) 42deg);}.clubes-root .fl-br{bottom: 0; right: 0; background: conic-gradient(from 295deg at 100% 100%, rgba(255,255,255,0) 0deg, rgba(224,242,254,0.46) 18deg, rgba(255,255,255,0) 42deg);}.clubes-root .stop-ribbon-wrap{pointer-events: none;
        position: absolute;
        inset: 0;
        z-index: 30;
        display: flex;
        align-items: center;
        justify-content: center;}.clubes-root .stop-ribbon{width: 100%;
        padding: 10px 0;
        text-align: center;
        border-top: 2px solid rgba(254, 240, 138, 0.9);
        border-bottom: 2px solid rgba(254, 240, 138, 0.9);
        background: linear-gradient(90deg, rgba(245,158,11,0) 0%, rgba(251,191,36,0.95) 50%, rgba(245,158,11,0) 100%);
        font-family: var(--font-display);
        font-size: 18px;
        font-weight: 900;
        letter-spacing: 0.08em;
        color: #581c04;
        text-transform: uppercase;
        text-shadow: 0 1px 0 rgba(255, 255, 255, 0.72);
        animation: stopRibbonIn 0.72s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.clubes-root .miss-banner{position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        z-index: 30;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 94%;
        padding: 10px 16px;
        border-radius: 16px;
        border: 2px solid rgba(252, 211, 77, 0.55);
        background: rgba(8, 16, 34, 0.96);
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.85);
        cursor: pointer;}.clubes-root .miss-icon-box{width: 44px;
        height: 44px;
        border-radius: 12px;
        border: 1px solid rgba(252, 211, 77, 0.6);
        background: rgba(0, 0, 0, 0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;}.clubes-root .overlay{position: fixed;
        inset: 0;
        z-index: 40;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 16px;
        background: rgba(0, 0, 0, 0.64);}.clubes-root .reveal-wrap{position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        animation: shieldZoom 0.46s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.clubes-root .victory-rays{pointer-events: none;
        position: absolute;
        top: 50%;
        left: 50%;
        width: 320px;
        height: 320px;
        transform: translate(-50%, -50%);
        border-radius: 999px;
        background: repeating-conic-gradient(
          from 0deg,
          rgba(254, 240, 138, 0.28) 0deg 14deg,
          rgba(254, 240, 138, 0) 14deg 30deg
        );
        animation: raysRotate 9s linear infinite;
        will-change: transform;}.clubes-root .impact-ring{pointer-events: none;
        position: absolute;
        top: 50%;
        left: 50%;
        width: 148px;
        height: 148px;
        margin-left: -74px;
        margin-top: -74px;
        border-radius: 999px;
        border: 4px solid rgba(254, 240, 138, 0.9);
        animation: impactRing 0.68s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.clubes-root .reveal-shield{position: relative;
        z-index: 5;
        width: 148px;
        height: 148px;
        border-radius: 28px;
        border: 3px solid #fef08a;
        background: linear-gradient(180deg, #1e3a8a 0%, #111e47 52%, #080f26 100%);
        display: flex;
        align-items: center;
        justify-content: center;}.clubes-root .reveal-plaque{position: relative;
        z-index: 5;
        margin-top: 16px;
        padding: 10px 24px;
        border-radius: 16px;
        border: 2px solid rgba(252, 211, 77, 0.82);
        background: linear-gradient(180deg, #1e1508 0%, #0a0c16 100%);
        text-align: center;
        box-shadow: 0 14px 38px rgba(0, 0, 0, 0.85);}.clubes-root .reveal-kicker{font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.22em;
        color: #fcd34d;
        text-transform: uppercase;}.clubes-root .reveal-name-row{margin-top: 2px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;}.clubes-root .reveal-name{font-family: var(--font-display);
        font-size: 26px;
        font-weight: 900;
        color: #fff;}.clubes-root .reveal-mult-badge{padding: 2px 10px;
        border-radius: 8px;
        background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%);
        font-family: var(--font-mono);
        font-size: 18px;
        font-weight: 900;
        color: #1f1302;}.clubes-root .win-stage{position: relative;
        width: 100%;
        max-width: 360px;
        display: flex;
        flex-direction: column;
        align-items: center;
        cursor: pointer;}.clubes-root .win-card{position: relative;
        z-index: 5;
        width: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        padding: 20px 22px;
        border-radius: 26px;
        border: 2px solid #fcd34d;
        animation: winTrophyPop 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.clubes-root.mode-oro .win-card{background: linear-gradient(180deg, #33230a 0%, #1a1207 52%, #0b0804 100%);
        box-shadow: 0 12px 0 #451a03, 0 26px 70px rgba(245, 158, 11, 0.45);}.clubes-root.mode-creditos .win-card{border-color: #7dd3fc;
        background: linear-gradient(180deg, #122c57 0%, #0b1a38 52%, #060d1f 100%);
        box-shadow: 0 12px 0 #172554, 0 26px 70px rgba(56, 189, 248, 0.45);}.clubes-root .win-medallion{width: 80px;
        height: 80px;
        border-radius: 18px;
        border: 2px solid rgba(254, 240, 138, 0.9);
        background: linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(0,0,0,0.5) 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 26px rgba(250, 204, 21, 0.55);}.clubes-root .win-club-row{margin-top: 12px;
        display: flex;
        align-items: center;
        gap: 8px;}.clubes-root .win-club-text{font-family: var(--font-display);
        font-size: 15px;
        font-weight: 900;
        letter-spacing: 0.04em;
        color: #fde68a;
        text-transform: uppercase;}.clubes-root .win-mult-pill{padding: 2px 6px;
        border-radius: 6px;
        background: #fbbf24;
        font-family: var(--font-mono);
        font-size: 12px;
        font-weight: 900;
        color: #1f1302;}.clubes-root .win-amount-row{margin-top: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        animation: centerFloat 2s ease-in-out infinite;}.clubes-root .win-amount-text{font-family: var(--font-display);
        font-size: 50px;
        font-weight: 900;
        line-height: 1;
        font-variant-numeric: tabular-nums;
        background: linear-gradient(180deg, #fef3c7 0%, #fcd34d 50%, #f59e0b 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;}.clubes-root.mode-creditos .win-amount-text{background: linear-gradient(180deg, #ffffff 0%, #bae6fd 50%, #38bdf8 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;}.clubes-root .win-breakdown{margin-top: 12px;
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-around;
        padding: 8px 12px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(0, 0, 0, 0.42);
        font-variant-numeric: tabular-nums;}.clubes-root .win-stat{display: flex;
        flex-direction: column;
        gap: 2px;}.clubes-root .win-stat-lbl{font-size: 10px;
        color: #94a3b8;}.clubes-root .win-stat-val{font-family: var(--font-mono);
        font-size: 13px;
        font-weight: 800;
        color: #fff;}.clubes-root .win-stat-val.net{color: #6ee7b7;}.clubes-root .win-div{width: 1px;
        height: 24px;
        background: rgba(255, 255, 255, 0.12);}.clubes-root .win-hint{margin-top: 10px;
        font-size: 11px;
        color: #94a3b8;}.clubes-root .dock{position: relative;
        z-index: 20;
        flex-shrink: 0;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(5, 10, 22, 0.94);
        padding: 7px 10px;}.clubes-root .dock-inner{margin: 0 auto;
        width: 100%;
        max-width: 980px;
        display: flex;
        flex-direction: column;
        gap: 6px;}.clubes-root .chips-row{display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;}.clubes-root .chips-tray{display: flex;
        align-items: center;
        gap: 6px;}.clubes-root .chip-btn{border: none;
        background: transparent;
        padding: 0;
        border-radius: 999px;
        cursor: pointer;
        opacity: 0.85;
        display: inline-flex;
        transition: transform 0.14s ease, opacity 0.14s ease;}.clubes-root .chip-btn.selected{opacity: 1;
        transform: translateY(-4px) scale(1.1);
        box-shadow: 0 0 0 2px #fcd34d, 0 0 16px rgba(251, 191, 36, 0.65);}.clubes-root .chip-btn.dimmed{opacity: 0.42;}.clubes-root .wager-box{display: flex;
        flex-direction: column;
        align-items: flex-end;}.clubes-root .wager-label{font-size: 10px;
        font-weight: 600;
        color: #94a3b8;}.clubes-root .wager-val{display: flex;
        align-items: center;
        gap: 4px;
        font-family: var(--font-mono);
        font-size: 14px;
        font-weight: 800;
        color: #fde68a;
        font-variant-numeric: tabular-nums;}.clubes-root .actions-row{display: flex;
        align-items: center;
        gap: 8px;}.clubes-root .sec-btn{height: 40px;
        padding: 0 12px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.07);
        color: #e2e8f0;
        font-family: var(--font-sans);
        font-size: 12px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 5px;
        cursor: pointer;
        box-shadow: 0 2px 0 rgba(0, 0, 0, 0.65);
        white-space: nowrap;}.clubes-root .sec-btn:disabled{opacity: 0.35;
        cursor: default;}.clubes-root .draw-btn{height: 40px;
        flex: 1;
        padding: 0 20px;
        border: none;
        border-radius: 12px;
        font-family: var(--font-display);
        font-size: 15px;
        font-weight: 900;
        letter-spacing: 0.04em;
        cursor: pointer;
        white-space: nowrap;}.clubes-root.mode-oro .draw-btn{background: linear-gradient(180deg, #fcd34d 0%, #fbbf24 50%, #f59e0b 100%);
        color: #1f1302;
        box-shadow: 0 4px 0 #92400e, 0 10px 24px rgba(245, 158, 11, 0.4);}.clubes-root.mode-creditos .draw-btn{background: linear-gradient(180deg, #7dd3fc 0%, #0ea5e9 50%, #2563eb 100%);
        color: #ffffff;
        box-shadow: 0 4px 0 #1e3a8a, 0 10px 24px rgba(56, 189, 248, 0.42);}.clubes-root .draw-btn:disabled{opacity: 0.45;
        cursor: default;}.clubes-root .modal-card{width: 100%;
        max-width: 440px;
        max-height: 90dvh;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        border-radius: 20px;
        border: 1px solid rgba(252, 211, 77, 0.34);
        background: #0d1222;
        box-shadow: 0 28px 80px rgba(0, 0, 0, 0.88);}.clubes-root .modal-card.wide{max-width: 660px;
        background: #120f19;}.clubes-root .modal-head{display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 12px 16px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(255, 255, 255, 0.03);}.clubes-root .modal-title{font-family: var(--font-display);
        font-size: 17px;
        font-weight: 800;
        color: #fde68a;}.clubes-root .modal-body{padding: 14px 16px;
        overflow-y: auto;
        display: flex;
        flex-direction: column;
        gap: 12px;
        font-size: 13px;
        color: #cbd5e1;}.clubes-root .rules-grid{display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 6px;}.clubes-root .rules-item{display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 6px 10px;
        border-radius: 10px;
        background: rgba(0, 0, 0, 0.36);
        border: 1px solid rgba(255, 255, 255, 0.06);}.clubes-root .trend-strip{display: flex;
        align-items: center;
        gap: 6px;
        overflow-x: auto;
        padding: 8px 10px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(0, 0, 0, 0.45);}.clubes-root .trend-matrix-wrap{overflow-x: auto;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: #0a0812;
        padding: 8px;}.clubes-root .trend-matrix{display: flex;
        min-width: 520px;}.clubes-root .trend-labels{width: 96px;
        flex-shrink: 0;
        border-right: 1px solid rgba(255, 255, 255, 0.1);
        padding-right: 8px;}.clubes-root .trend-lbl-row{height: 30px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 4px;
        font-size: 11px;
        font-weight: 700;
        color: #e2e8f0;}.clubes-root .trend-plot{position: relative;
        flex: 1;}.clubes-root .trend-grid-row{height: 30px;
        display: grid;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);}.clubes-root .trend-grid-row:last-child{border-bottom: none;}.clubes-root .trend-grid-cell{border-right: 1px solid rgba(255, 255, 255, 0.04);}.clubes-root .trend-dot{pointer-events: none;
        position: absolute;
        transform: translate(-50%, -50%);}.clubes-root .modal-ok{width: 100%;
        padding: 11px;
        border: none;
        border-radius: 12px;
        background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%);
        color: #1f1302;
        font-family: var(--font-display);
        font-size: 14px;
        font-weight: 800;
        cursor: pointer;}.clubes-root .toast{pointer-events: none;
        position: fixed;
        top: 56px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 60;
        padding: 8px 16px;
        border-radius: 12px;
        border: 1px solid rgba(252, 211, 77, 0.4);
        background: rgba(12, 19, 38, 0.96);
        color: #fef3c7;
        font-size: 13px;
        font-weight: 600;
        white-space: nowrap;}.clubes-root #burstCanvas{pointer-events: none;
        position: fixed;
        inset: 0;
        z-index: 50;}@keyframes chipDrop{
        0% { opacity: 0; transform: translateY(-10px) scale(1.2); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }@keyframes winCellGlow{
        0%, 100% { box-shadow: inset 0 0 18px rgba(253,224,71,0.52), 0 0 22px rgba(250,204,21,0.58), 0 0 0 2px #fef08a; filter: brightness(1.1); }
        50% { box-shadow: inset 0 0 32px rgba(254,249,195,0.78), 0 0 34px rgba(250,204,21,0.88), 0 0 0 3px #fff; filter: brightness(1.26); }
      }@keyframes raysRotate{
        from { transform: translate(-50%, -50%) rotate(0deg); }
        to { transform: translate(-50%, -50%) rotate(360deg); }
      }@keyframes impactRing{
        0% { opacity: 0.92; transform: scale(0.55); }
        100% { opacity: 0; transform: scale(2.05); }
      }@keyframes stopRibbonIn{
        0% { opacity: 0; transform: scaleX(0.35); }
        25% { opacity: 1; transform: scaleX(1.02); }
        80% { opacity: 1; transform: scaleX(1); }
        100% { opacity: 0; transform: scaleX(1.05); }
      }@keyframes shieldZoom{
        0% { opacity: 0; transform: scale(0.32) translateY(14px); }
        58% { opacity: 1; transform: scale(1.08) translateY(-3px); }
        100% { opacity: 1; transform: scale(1) translateY(0); }
      }@keyframes winTrophyPop{
        0% { opacity: 0; transform: scale(0.55) translateY(20px); }
        55% { opacity: 1; transform: scale(1.06) translateY(-4px); }
        100% { opacity: 1; transform: scale(1) translateY(0); }
      }@keyframes centerFloat{
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
      }@keyframes floodlightSweep{
        0%, 100% { opacity: 0.55; }
        50% { opacity: 0.92; }
      }@media (min-width: 640px){.clubes-root .topbar{padding: 8px 20px;}.clubes-root .brand-title{font-size: 18px;}.clubes-root .balance-val{font-size: 14px;}.clubes-root .stage{padding: 12px 20px;}.clubes-root .board-frame{padding: 12px; border-radius: 28px;}.clubes-root .clasp-top,.clubes-root .clasp-bot{width: 144px;}.clubes-root .hist-label{display: inline;}.clubes-root .trend-btn-label{display: inline;}.clubes-root .board-well{gap: 6px; padding: 8px;}.clubes-root .track-tile{border-radius: 12px;}.clubes-root .bet-pocket{padding: 8px;}.clubes-root .pocket-name{font-size: 12px;}.clubes-root .pocket-mult{font-size: 12px; padding: 2px 6px;}.clubes-root .pocket-crest svg{width: 46px; height: 46px;}.clubes-root .dock{padding: 9px 20px;}.clubes-root .dock-inner{flex-direction: row; align-items: center; justify-content: space-between;}.clubes-root .wager-box{align-items: flex-start; padding-left: 12px; border-left: 1px solid rgba(255,255,255,0.1);}.clubes-root .sec-btn,.clubes-root .draw-btn{height: 44px;}.clubes-root .draw-btn{flex: 0 0 auto; min-width: 172px; font-size: 16px;}.clubes-root .reveal-shield{width: 176px; height: 176px;}.clubes-root .victory-rays{width: 400px; height: 400px;}}
.clubes-root{position:relative;width:100%;height:100dvh;overflow:hidden;color:#f5f2eb;font-family:var(--font-sans);user-select:none;-webkit-user-select:none}
.clubes-root .app{height:100dvh}
.clubes-root .exit-btn{height:30px;padding:0 9px;border-radius:9px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#e2e8f0;font-family:var(--font-sans);font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;flex-shrink:0}
.clubes-root .exit-btn:hover{background:rgba(255,255,255,.14);color:#fff}
.clubes-root .caja-btn{height:30px;padding:0 9px;border-radius:9px;border:1px solid rgba(52,211,153,.45);background:rgba(16,185,129,.16);color:#6ee7b7;font-family:var(--font-mono);font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap}
.clubes-root .caja-btn:hover{background:rgba(16,185,129,.28)}
.clubes-root .brand{min-width:0}
@media (max-width:420px){.clubes-root .brand-title{font-size:14px}.clubes-root .exit-btn{padding:0 7px}}
`;

export const CLUBES_MARKUP = `
<canvas id="burstCanvas" aria-hidden="true"></canvas>
    <div class="app">
      <!-- TOP BAR -->
      <header class="topbar">
        <div class="brand">
          <button id="btnBack" type="button" class="exit-btn" aria-label="Salir del juego" title="Salir">Salir</button>
          <span id="brandIcon"></span>
          <span class="brand-title">Clubes VIP</span>
        </div>

        <div class="top-controls">
          <div class="currency-switch" role="tablist" aria-label="Seleccionar moneda">
            <button id="btnOro" type="button" class="curr-btn active-oro" role="tab"></button>
            <button id="btnCreditos" type="button" class="curr-btn" role="tab"></button>
          </div>

          <div class="balance-box">
            <span id="balanceIcon"></span>
            <span id="balanceVal" class="balance-val">5,000</span>
            <button id="btnCaja" type="button" class="caja-btn" title="Ir a la Caja"><span>Caja</span></button>
          </div>

          <button id="btnRules" type="button" class="icon-btn" aria-label="Cómo se juega" title="Cómo se juega">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
              <line x1="12" y1="17" x2="12.01" y2="17"></line>
            </svg>
          </button>

          <button id="btnMute" type="button" class="icon-btn" aria-label="Sonido" title="Sonido"></button>
        </div>
      </header>

      <!-- MAIN 3D STADIUM BOARD STAGE -->
      <main class="stage">
        <div class="board-frame">
          <div class="clasp-top"></div>
          <div class="clasp-bot"></div>

          <!-- History Ribbon + Trend Button -->
          <div class="hist-bar">
            <span class="hist-label">Historial</span>
            <div id="histList" class="hist-list"></div>
            <button id="btnTrend" type="button" class="trend-btn" title="Ver Gráfico de Tendencia">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                <polyline points="17 6 23 6 23 12"></polyline>
              </svg>
              <span class="trend-btn-label">Tendencia</span>
            </button>
          </div>

          <!-- Recessed 9x5 Stadium Well -->
          <div id="boardWell" class="board-well">
            <div id="floodlights" class="floodlights hidden">
              <div class="fl-tl"></div><div class="fl-tr"></div>
              <div class="fl-bl"></div><div class="fl-br"></div>
            </div>

            <!-- 24 Track Tiles injected here -->

            <!-- Inner 2x4 Football Pitch -->
            <div id="pitchGrid" class="pitch">
              <svg class="pitch-lines" viewBox="0 0 400 200" preserveAspectRatio="none" aria-hidden="true">
                <rect x="6" y="6" width="388" height="188" rx="6" fill="none" stroke="#ffffff" stroke-width="1.5" />
                <line x1="200" y1="6" x2="200" y2="194" stroke="#ffffff" stroke-width="1.5" />
                <circle cx="200" cy="100" r="34" fill="none" stroke="#ffffff" stroke-width="1.5" />
                <circle cx="200" cy="100" r="3" fill="#ffffff" />
                <rect x="6" y="54" width="36" height="92" fill="none" stroke="#ffffff" stroke-width="1.3" />
                <rect x="358" y="54" width="36" height="92" fill="none" stroke="#ffffff" stroke-width="1.3" />
              </svg>

              <!-- 8 Club Betting Pockets injected here -->

              <div id="stopRibbonWrap" class="stop-ribbon-wrap hidden">
                <div class="stop-ribbon">¡Apuestas Cerradas!</div>
              </div>

              <div id="missBanner" class="miss-banner hidden">
                <div id="missIconBox" class="miss-icon-box"></div>
                <div>
                  <div style="font-size:10px;font-weight:800;letter-spacing:0.12em;color:#fcd34d;text-transform:uppercase;">Club ganador</div>
                  <div id="missClubName" style="font-family:var(--font-display);font-size:15px;font-weight:900;color:#fff;"></div>
                  <div style="font-size:11px;color:#cbd5e1;">Toca para seguir o pulsa Repetir</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <!-- BOTTOM CHIP & ACTION DOCK -->
      <footer class="dock">
        <div class="dock-inner">
          <div class="chips-row">
            <div id="chipsTray" class="chips-tray" role="radiogroup" aria-label="Valor de ficha"></div>
            <div class="wager-box">
              <span class="wager-label">Apuesta</span>
              <div class="wager-val">
                <span id="wagerIcon"></span>
                <span id="wagerVal">0</span>
              </div>
            </div>
          </div>

          <div class="actions-row">
            <button id="btnClear" type="button" class="sec-btn" disabled>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
              </svg>
              <span>Limpiar</span>
            </button>
            <button id="btnRepeat" type="button" class="sec-btn" disabled>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="1 4 1 10 7 10"></polyline>
                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
              </svg>
              <span>Repetir</span>
            </button>
            <button id="btnSpin" type="button" class="draw-btn" disabled>¡GIRAR!</button>
          </div>
        </div>
      </footer>
    </div>

    <!-- OVERLAY B: GIANT WINNING CLUB SHIELD REVEAL -->
    <div id="revealOverlay" class="overlay hidden" style="pointer-events:none;">
      <div class="reveal-wrap">
        <div class="victory-rays"></div>
        <div id="revealImpact" class="impact-ring"></div>
        <div id="revealShield" class="reveal-shield"></div>
        <div class="reveal-plaque">
          <div class="reveal-kicker">Club Ganador</div>
          <div class="reveal-name-row">
            <span id="revealName" class="reveal-name"></span>
            <span id="revealMult" class="reveal-mult-badge"></span>
          </div>
        </div>
      </div>
    </div>

    <!-- OVERLAY C: UPGRADED 3D WIN CELEBRATION -->
    <div id="winOverlay" class="overlay hidden">
      <div class="win-stage">
        <div class="victory-rays"></div>
        <div class="win-card">
          <div id="winMedallion" class="win-medallion"></div>
          <div class="win-club-row">
            <span id="winClubText" class="win-club-text"></span>
            <span id="winMultPill" class="win-mult-pill"></span>
          </div>
          <div class="win-amount-row">
            <span id="winCurrIcon"></span>
            <span id="winAmountText" class="win-amount-text">+0</span>
          </div>
          <div class="win-breakdown">
            <div class="win-stat">
              <span class="win-stat-lbl">Apuesta</span>
              <span id="winBetVal" class="win-stat-val">0</span>
            </div>
            <div class="win-div"></div>
            <div class="win-stat">
              <span class="win-stat-lbl">Ganancia neta</span>
              <span id="winNetVal" class="win-stat-val net">+0</span>
            </div>
          </div>
          <span class="win-hint">Toca para continuar</span>
        </div>
      </div>
    </div>

    <!-- TREND CHART MODAL (20 ROUNDS) -->
    <div id="trendOverlay" class="overlay hidden" role="dialog" aria-modal="true">
      <div class="modal-card wide">
        <div class="modal-head">
          <div>
            <div class="modal-title">Gráfico de Tendencia</div>
            <div id="trendSubtitle" style="font-size:11px;color:#cbd5e1;">Registro de las últimas 20 rondas</div>
          </div>
          <button id="btnCloseTrend" type="button" class="icon-btn" aria-label="Cerrar">✕</button>
        </div>
        <div class="modal-body">
          <div id="trendStrip" class="trend-strip"></div>
          <div class="trend-matrix-wrap">
            <div class="trend-matrix">
              <div id="trendLabels" class="trend-labels"></div>
              <div id="trendPlot" class="trend-plot"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- RULES MODAL -->
    <div id="rulesOverlay" class="overlay hidden" role="dialog" aria-modal="true">
      <div class="modal-card">
        <div class="modal-head">
          <div class="modal-title">Cómo jugar Clubes VIP</div>
          <button id="btnCloseRules" type="button" class="icon-btn" aria-label="Cerrar">✕</button>
        </div>
        <div class="modal-body">
          <p>
            Selecciona una ficha abajo y toca uno o varios clubes en la cancha central. Pulsa <strong style="color:#fcd34d">¡Girar!</strong> y la luz dorada recorrerá las 24 casillas del estadio hasta detenerse en el club ganador.
          </p>
          <div id="rulesGrid" class="rules-grid"></div>
          <p style="font-size:12px;">
            Puedes alternar entre <strong style="color:#fde68a">Oro</strong> y <strong style="color:#bae6fd">Créditos</strong> y revisar el <strong style="color:#fff">Gráfico de Tendencia</strong> arriba.
          </p>
          <button id="btnRulesOk" type="button" class="modal-ok">Entendido</button>
        </div>
      </div>
    </div>

    <div id="toast" class="toast hidden"></div>
`;
