// Tómbola VIP: diseño de referencia integrado en Home Cash.
// CSS y marcado generados desde el código de referencia; todos los selectores
// están bajo .tombola-root para no afectar al resto de la app.
export const TOMBOLA_CSS = `.tombola-root{--font-display: "Outfit", system-ui, -apple-system, sans-serif;
        --font-sans: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
        --font-mono: "JetBrains Mono", ui-monospace, monospace;}.tombola-root *{box-sizing: border-box;
        margin: 0;
        padding: 0;
        -webkit-tap-highlight-color: transparent;}.tombola-root.mode-oro{background:
          radial-gradient(ellipse 72% 48% at 50% 8%, rgba(234, 179, 8, 0.22) 0%, transparent 60%),
          radial-gradient(ellipse 56% 46% at 86% 84%, rgba(124, 58, 237, 0.16) 0%, transparent 60%),
          radial-gradient(ellipse 50% 42% at 14% 78%, rgba(29, 78, 216, 0.18) 0%, transparent 62%),
          linear-gradient(180deg, #0b1024 0%, #070b18 56%, #04060e 100%);}.tombola-root.mode-creditos{background:
          radial-gradient(ellipse 72% 48% at 50% 8%, rgba(56, 189, 248, 0.24) 0%, transparent 60%),
          radial-gradient(ellipse 56% 46% at 86% 84%, rgba(99, 102, 241, 0.19) 0%, transparent 60%),
          radial-gradient(ellipse 50% 42% at 14% 78%, rgba(14, 165, 233, 0.16) 0%, transparent 62%),
          linear-gradient(180deg, #081229 0%, #050c1d 56%, #030610 100%);}.tombola-root .app{position: relative;
        display: flex;
        flex-direction: column;
        width: 100%;
        height: 100dvh;
        overflow: hidden;}.tombola-root .topbar{position: relative;
        z-index: 20;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding: 8px 12px;
        background: rgba(0, 0, 0, 0.36);
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(12px);}.tombola-root .brand{display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;}.tombola-root .brand-title{font-family: var(--font-display);
        font-size: 16px;
        font-weight: 800;
        letter-spacing: -0.02em;
        color: #fff;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;}.tombola-root .top-controls{display: flex;
        align-items: center;
        gap: 6px;
        flex-shrink: 0;}.tombola-root .currency-switch{display: flex;
        align-items: center;
        padding: 2px;
        border-radius: 9px;
        background: rgba(0, 0, 0, 0.45);
        border: 1px solid rgba(255, 255, 255, 0.12);}.tombola-root .curr-btn{display: inline-flex;
        align-items: center;
        gap: 4px;
        border: none;
        background: transparent;
        color: #cbd5e1;
        font-family: var(--font-sans);
        font-size: 12px;
        font-weight: 700;
        padding: 5px 8px;
        border-radius: 7px;
        cursor: pointer;
        transition: all 0.15s ease;
        white-space: nowrap;}.tombola-root .curr-btn:hover:not(:disabled){color: #fff;}.tombola-root .curr-btn.active-oro{background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%);
        color: #1f1302;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);}.tombola-root .curr-btn.active-creditos{background: linear-gradient(180deg, #7dd3fc 0%, #2563eb 100%);
        color: #ffffff;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.35);}.tombola-root .balance-box{display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 4px 8px;
        border-radius: 9px;
        background: rgba(0, 0, 0, 0.45);
        border: 1px solid rgba(255, 255, 255, 0.12);}.tombola-root .balance-val{font-family: var(--font-mono);
        font-size: 13px;
        font-weight: 700;
        font-variant-numeric: tabular-nums;
        color: #fff;}.tombola-root .reload-btn{display: inline-flex;
        align-items: center;
        gap: 2px;
        height: 22px;
        padding: 0 6px;
        border: none;
        border-radius: 5px;
        font-family: var(--font-sans);
        font-size: 11px;
        font-weight: 800;
        cursor: pointer;
        transition: filter 0.15s ease;}.tombola-root.mode-oro .reload-btn{background: rgba(251, 191, 36, 0.22);
        color: #fde68a;}.tombola-root.mode-creditos .reload-btn{background: rgba(56, 189, 248, 0.22);
        color: #bae6fd;}.tombola-root .reload-btn:hover{filter: brightness(1.2);}.tombola-root .icon-btn{width: 32px;
        height: 32px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 9px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.05);
        color: #e2e8f0;
        cursor: pointer;
        transition: background 0.15s ease, color 0.15s ease;}.tombola-root .icon-btn:hover{background: rgba(255, 255, 255, 0.14);
        color: #fff;}.tombola-root .stage{position: relative;
        flex: 1 1 0%;
        min-height: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 8px 10px;}.tombola-root .table-rail{position: relative;
        display: flex;
        flex-direction: column;
        width: 100%;
        max-width: 900px;
        height: 100%;
        border-radius: 22px;
        padding: 8px;}.tombola-root.mode-oro .table-rail{background: linear-gradient(180deg, #2a2114 0%, #16110b 52%, #0e0a07 100%);
        box-shadow:
          0 24px 66px rgba(0, 0, 0, 0.84),
          0 0 0 1.5px rgba(245, 196, 81, 0.52),
          inset 0 2px 0 rgba(254, 240, 184, 0.32),
          inset 0 -3px 12px rgba(0, 0, 0, 0.72);}.tombola-root.mode-creditos .table-rail{background: linear-gradient(180deg, #132242 0%, #0c152b 52%, #070d1c 100%);
        box-shadow:
          0 24px 66px rgba(0, 0, 0, 0.86),
          0 0 0 1.5px rgba(96, 174, 252, 0.54),
          inset 0 2px 0 rgba(196, 226, 255, 0.3),
          inset 0 -3px 12px rgba(0, 0, 0, 0.74);}.tombola-root .bead-road{flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 8px;
        padding: 6px 10px;
        border-radius: 12px;
        background: rgba(0, 0, 0, 0.45);
        border: 1px solid rgba(255, 255, 255, 0.1);}.tombola-root .bead-label{display: none;
        font-size: 11px;
        font-weight: 600;
        color: #94a3b8;
        flex-shrink: 0;}.tombola-root .bead-list{flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 5px;
        overflow: hidden;}.tombola-root .bead-divider{flex-shrink: 0;
        padding-left: 8px;
        border-left: 1px solid rgba(255, 255, 255, 0.1);
        display: flex;
        align-items: center;}.tombola-root .felt{position: relative;
        flex: 1 1 0%;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 8px;
        border-radius: 16px;
        background:
          radial-gradient(ellipse 84% 68% at 50% 44%, rgba(30, 114, 178, 0.48) 0%, rgba(15, 68, 122, 0.62) 55%, rgba(8, 38, 76, 0.88) 100%),
          linear-gradient(180deg, #0f4c85 0%, #0a3460 100%);
        box-shadow:
          inset 0 0 0 1.5px rgba(125, 211, 252, 0.28),
          inset 0 12px 34px rgba(0, 0, 0, 0.42);}.tombola-root .color-grid{flex: 1.05 1 0%;
        min-height: 0;
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;}.tombola-root .color-cell{position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        padding: 8px;
        border-radius: 14px;
        border: 1px solid transparent;
        cursor: pointer;
        overflow: hidden;
        transition: transform 0.12s ease, filter 0.15s ease;
        color: #fff;
        font-family: var(--font-sans);}.tombola-root .color-cell:active:not(:disabled){transform: scale(0.975);}.tombola-root .color-cell:hover:not(:disabled){filter: brightness(1.08);}.tombola-root .color-cell:disabled{cursor: default;}.tombola-root .color-cell.verde{background: linear-gradient(180deg, rgba(16, 185, 129, 0.86) 0%, rgba(5, 150, 105, 0.86) 52%, rgba(6, 95, 70, 0.92) 100%);
        border-color: rgba(110, 231, 183, 0.42);}.tombola-root .color-cell.morado{background: linear-gradient(180deg, rgba(139, 92, 246, 0.86) 0%, rgba(124, 58, 237, 0.86) 52%, rgba(76, 29, 149, 0.92) 100%);
        border-color: rgba(196, 181, 253, 0.42);}.tombola-root .color-cell.rojo{background: linear-gradient(180deg, rgba(225, 29, 72, 0.86) 0%, rgba(185, 28, 28, 0.86) 52%, rgba(127, 29, 29, 0.92) 100%);
        border-color: rgba(253, 164, 175, 0.42);}.tombola-root .cell-head{width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 4px;
        font-size: 11px;
        font-weight: 700;}.tombola-root .cell-mult{font-family: var(--font-mono);
        font-weight: 800;
        color: #fde68a;
        font-variant-numeric: tabular-nums;}.tombola-root .color-digits{font-family: var(--font-display);
        font-size: clamp(22px, 5vw, 38px);
        font-weight: 900;
        letter-spacing: 0.05em;
        line-height: 1;
        color: rgba(0, 0, 0, 0.42);}.tombola-root .color-sub{font-size: 10px;
        font-weight: 600;
        color: rgba(255, 255, 255, 0.78);
        margin-top: 2px;}.tombola-root .num-grid{flex: 1.55 1 0%;
        min-height: 0;
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        grid-template-rows: repeat(2, 1fr);
        gap: 6px;}.tombola-root .num-cell{position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
        padding: 6px;
        border-radius: 12px;
        border: 1px solid rgba(186, 230, 253, 0.22);
        background: linear-gradient(180deg, rgba(56, 189, 248, 0.15) 0%, rgba(2, 132, 199, 0.12) 55%, rgba(2, 6, 23, 0.36) 100%);
        color: #fff;
        cursor: pointer;
        overflow: hidden;
        transition: transform 0.12s ease, background 0.15s ease, border-color 0.15s ease;
        font-family: var(--font-sans);}.tombola-root .num-cell:hover:not(:disabled){border-color: rgba(186, 230, 253, 0.48);
        background: rgba(56, 189, 248, 0.22);}.tombola-root .num-cell:active:not(:disabled){transform: scale(0.96);}.tombola-root .num-cell:disabled{cursor: default;}.tombola-root .num-bar{display: inline-block;
        width: 16px;
        height: 5px;
        border-radius: 99px;}.tombola-root .num-bar.verde{background: #34d399;}.tombola-root .num-bar.morado{background: #a78bfa;}.tombola-root .num-bar.rojo{background: #fb7185;}.tombola-root .num-mult{font-family: var(--font-mono);
        font-size: 10px;
        font-weight: 700;
        color: rgba(224, 242, 254, 0.78);
        font-variant-numeric: tabular-nums;}.tombola-root .num-digit{font-family: var(--font-display);
        font-size: clamp(22px, 5vw, 38px);
        font-weight: 900;
        line-height: 1;
        color: rgba(255, 255, 255, 0.94);
        text-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);}.tombola-root .num-color-hint{font-size: 9px;
        font-weight: 600;
        color: rgba(224, 242, 254, 0.45);}.tombola-root .chip-slot{min-height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;}.tombola-root .chip-stack-wrap{pointer-events: none;
        display: inline-flex;
        align-items: center;
        gap: 4px;
        animation: chipDrop 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.tombola-root .chip-pile{position: relative;
        flex-shrink: 0;}.tombola-root .chip-pile-item{position: absolute;
        left: 0;
        filter: drop-shadow(0 3px 4px rgba(0, 0, 0, 0.6));}.tombola-root .chip-amt{padding: 1px 5px;
        border-radius: 5px;
        background: rgba(0, 0, 0, 0.76);
        border: 1px solid rgba(252, 211, 77, 0.45);
        font-family: var(--font-mono);
        font-size: 11px;
        font-weight: 700;
        color: #fde68a;
        font-variant-numeric: tabular-nums;}.tombola-root .win-cell-glow{z-index: 10;
        border-color: #fef08a !important;
        animation: winCellGlow 0.65s ease-in-out infinite;}.tombola-root .dock{position: relative;
        z-index: 20;
        flex-shrink: 0;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(0, 0, 0, 0.46);
        backdrop-filter: blur(12px);
        padding: 8px 10px;}.tombola-root .dock-inner{margin: 0 auto;
        width: 100%;
        max-width: 900px;
        display: flex;
        flex-direction: column;
        gap: 8px;}.tombola-root .chips-row{display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;}.tombola-root .chips-tray{display: flex;
        align-items: center;
        gap: 6px;}.tombola-root .chip-btn{border: none;
        background: transparent;
        padding: 0;
        border-radius: 999px;
        cursor: pointer;
        opacity: 0.85;
        transition: transform 0.15s ease, opacity 0.15s ease, box-shadow 0.15s ease;
        display: inline-flex;}.tombola-root .chip-btn:hover:not(:disabled){opacity: 1;
        transform: translateY(-2px);}.tombola-root .chip-btn.selected{opacity: 1;
        transform: translateY(-4px) scale(1.1);
        box-shadow: 0 0 0 2px #fcd34d, 0 0 16px rgba(251, 191, 36, 0.65);}.tombola-root .chip-btn.dimmed{opacity: 0.42;}.tombola-root .wager-box{display: flex;
        flex-direction: column;
        align-items: flex-end;}.tombola-root .wager-label{font-size: 10px;
        font-weight: 600;
        color: #94a3b8;}.tombola-root .wager-val{display: flex;
        align-items: center;
        gap: 4px;
        font-family: var(--font-mono);
        font-size: 14px;
        font-weight: 800;
        color: #fde68a;
        font-variant-numeric: tabular-nums;}.tombola-root .actions-row{display: flex;
        align-items: center;
        gap: 8px;}.tombola-root .sec-btn{height: 44px;
        padding: 0 12px;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.06);
        color: #e2e8f0;
        font-family: var(--font-sans);
        font-size: 12px;
        font-weight: 700;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        cursor: pointer;
        transition: background 0.15s ease, color 0.15s ease;
        white-space: nowrap;}.tombola-root .sec-btn:hover:not(:disabled){background: rgba(255, 255, 255, 0.14);
        color: #fff;}.tombola-root .sec-btn:disabled{opacity: 0.35;
        cursor: default;}.tombola-root .draw-btn{height: 44px;
        flex: 1;
        padding: 0 20px;
        border: none;
        border-radius: 12px;
        font-family: var(--font-display);
        font-size: 15px;
        font-weight: 900;
        letter-spacing: 0.04em;
        cursor: pointer;
        transition: transform 0.08s ease, filter 0.15s ease;
        white-space: nowrap;}.tombola-root.mode-oro .draw-btn{background: linear-gradient(180deg, #fcd34d 0%, #fbbf24 50%, #f59e0b 100%);
        color: #1f1302;
        box-shadow: 0 4px 0 #92400e, 0 10px 24px rgba(245, 158, 11, 0.38);}.tombola-root.mode-creditos .draw-btn{background: linear-gradient(180deg, #7dd3fc 0%, #0ea5e9 50%, #2563eb 100%);
        color: #ffffff;
        box-shadow: 0 4px 0 #1e3a8a, 0 10px 24px rgba(56, 189, 248, 0.42);}.tombola-root .draw-btn:hover:not(:disabled){filter: brightness(1.07);}.tombola-root .draw-btn:active:not(:disabled){transform: translateY(2px);}.tombola-root .draw-btn:disabled{opacity: 0.45;
        cursor: default;}.tombola-root .overlay{position: fixed;
        inset: 0;
        z-index: 40;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 16px;
        background: rgba(0, 0, 0, 0.56);
        backdrop-filter: blur(3px);}.tombola-root .hidden{display: none !important;}.tombola-root .dome-wrap{width: min(86vw, 390px);
        display: flex;
        flex-direction: column;
        align-items: center;
        animation: domeZoomIn 0.36s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.tombola-root .dome-canvas-box{width: 100%;
        aspect-ratio: 460 / 440;}.tombola-root #domeCanvas{width: 100%;
        height: 100%;
        display: block;}.tombola-root .dome-caption{margin-top: 8px;
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 16px;
        border-radius: 12px;
        border: 1px solid rgba(252, 211, 77, 0.35);
        background: rgba(10, 16, 34, 0.92);
        font-family: var(--font-display);
        font-size: 15px;
        font-weight: 800;
        color: #fef3c7;
        box-shadow: 0 16px 36px rgba(0, 0, 0, 0.65);}.tombola-root .win-card{width: 100%;
        max-width: 360px;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        padding: 22px 24px;
        border-radius: 24px;
        border: 2px solid rgba(252, 211, 77, 0.8);
        box-shadow: 0 24px 80px rgba(0, 0, 0, 0.86);
        animation: centerWinIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        cursor: pointer;}.tombola-root.mode-oro .win-card{background: linear-gradient(180deg, rgba(43, 30, 8, 0.96) 0%, rgba(23, 17, 7, 0.96) 55%, rgba(12, 9, 5, 0.96) 100%);}.tombola-root.mode-creditos .win-card{border-color: rgba(125, 211, 252, 0.82);
        background: linear-gradient(180deg, rgba(15, 37, 74, 0.96) 0%, rgba(10, 23, 51, 0.96) 55%, rgba(6, 13, 31, 0.96) 100%);}.tombola-root .win-kicker{margin-top: 10px;
        font-family: var(--font-display);
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 0.12em;
        text-transform: uppercase;
        color: #fde68a;}.tombola-root .win-amount-row{margin-top: 6px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        animation: centerFloat 2s ease-in-out infinite;}.tombola-root .win-amount-text{font-family: var(--font-display);
        font-size: 44px;
        font-weight: 900;
        line-height: 1;
        font-variant-numeric: tabular-nums;
        background: linear-gradient(180deg, #fef3c7 0%, #fcd34d 50%, #f59e0b 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;}.tombola-root.mode-creditos .win-amount-text{background: linear-gradient(180deg, #ffffff 0%, #bae6fd 50%, #38bdf8 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;}.tombola-root .win-meta{margin-top: 8px;
        font-size: 12px;
        color: #cbd5e1;
        font-variant-numeric: tabular-nums;}.tombola-root .win-meta strong{color: #6ee7b7;}.tombola-root .miss-banner{position: absolute;
        left: 50%;
        top: 50%;
        transform: translate(-50%, -50%);
        z-index: 30;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 92%;
        padding: 10px 16px;
        border-radius: 16px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        background: rgba(11, 19, 40, 0.94);
        backdrop-filter: blur(12px);
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.72);
        cursor: pointer;
        animation: toastIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;}.tombola-root .miss-title{font-family: var(--font-display);
        font-size: 14px;
        font-weight: 800;
        color: #fff;}.tombola-root .miss-sub{font-size: 11px;
        color: #cbd5e1;}.tombola-root .toast{pointer-events: none;
        position: fixed;
        top: 60px;
        left: 50%;
        transform: translateX(-50%);
        z-index: 60;
        padding: 8px 16px;
        border-radius: 12px;
        border: 1px solid rgba(252, 211, 77, 0.38);
        background: rgba(12, 19, 38, 0.96);
        color: #fef3c7;
        font-size: 13px;
        font-weight: 600;
        box-shadow: 0 18px 40px rgba(0, 0, 0, 0.7);
        white-space: nowrap;}.tombola-root .modal-card{width: 100%;
        max-width: 420px;
        padding: 20px;
        border-radius: 20px;
        border: 1px solid rgba(252, 211, 77, 0.28);
        background: #0c1326;
        box-shadow: 0 28px 70px rgba(0, 0, 0, 0.85);}.tombola-root .modal-head{display: flex;
        align-items: center;
        justify-content: space-between;
        padding-bottom: 12px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);}.tombola-root .modal-title-wrap{display: flex;
        align-items: center;
        gap: 8px;}.tombola-root .modal-title{font-family: var(--font-display);
        font-size: 18px;
        font-weight: 800;
        color: #fff;}.tombola-root .modal-body{margin-top: 14px;
        display: flex;
        flex-direction: column;
        gap: 12px;
        font-size: 13px;
        color: #cbd5e1;
        line-height: 1.5;}.tombola-root .payout-list{border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.1);
        background: rgba(255, 255, 255, 0.03);
        padding: 10px 12px;
        display: flex;
        flex-direction: column;
        gap: 8px;}.tombola-root .payout-row{display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        padding-bottom: 8px;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);}.tombola-root .payout-row:last-child{padding-bottom: 0;
        border-bottom: none;}.tombola-root .payout-left{display: flex;
        align-items: center;
        gap: 8px;}.tombola-root .payout-balls{display: flex;
        align-items: center;
        gap: 3px;}.tombola-root .payout-name{font-size: 12px;
        font-weight: 700;
        color: #fff;}.tombola-root .payout-mult{font-family: var(--font-mono);
        font-size: 12px;
        font-weight: 800;
        color: #fcd34d;
        font-variant-numeric: tabular-nums;}.tombola-root .modal-ok{margin-top: 16px;
        width: 100%;
        padding: 11px;
        border: none;
        border-radius: 12px;
        background: linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%);
        color: #1f1302;
        font-family: var(--font-display);
        font-size: 14px;
        font-weight: 800;
        cursor: pointer;}.tombola-root #burstCanvas{pointer-events: none;
        position: fixed;
        inset: 0;
        z-index: 50;}@keyframes chipDrop{
        0% { opacity: 0; transform: translateY(-10px) scale(1.22); }
        65% { opacity: 1; transform: translateY(1px) scale(0.95); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }@keyframes winCellGlow{
        0%, 100% {
          box-shadow: inset 0 0 22px rgba(253, 224, 71, 0.52), 0 0 24px rgba(250, 204, 21, 0.58), 0 0 0 2px rgba(254, 240, 138, 0.95);
          filter: brightness(1.12);
        }
        50% {
          box-shadow: inset 0 0 36px rgba(254, 249, 195, 0.78), 0 0 38px rgba(250, 204, 21, 0.88), 0 0 0 3px rgba(255, 255, 255, 0.98);
          filter: brightness(1.3);
        }
      }@keyframes domeZoomIn{
        0% { opacity: 0; transform: scale(0.75) translateY(18px); }
        70% { opacity: 1; transform: scale(1.02) translateY(-2px); }
        100% { opacity: 1; transform: scale(1) translateY(0); }
      }@keyframes centerWinIn{
        0% { opacity: 0; transform: scale(0.6) translateY(16px); }
        60% { opacity: 1; transform: scale(1.06) translateY(-4px); }
        100% { opacity: 1; transform: scale(1) translateY(0); }
      }@keyframes centerFloat{
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-5px); }
      }@keyframes toastIn{
        0% { opacity: 0; transform: translate(-50%, -42%) scale(0.95); }
        100% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      }@keyframes beadPop{
        0% { opacity: 0; transform: scale(0.45) translateX(8px); }
        70% { opacity: 1; transform: scale(1.14) translateX(0); }
        100% { opacity: 1; transform: scale(1) translateX(0); }
      }.tombola-root .bead-pop{animation: beadPop 0.36s cubic-bezier(0.16, 1, 0.3, 1) forwards;}@media (min-width: 640px){.tombola-root .topbar{padding: 10px 20px;}.tombola-root .brand-title{font-size: 18px;}.tombola-root .top-controls{gap: 10px;}.tombola-root .stage{padding: 12px 20px;}.tombola-root .table-rail{padding: 12px; border-radius: 28px;}.tombola-root .bead-label{display: inline;}.tombola-root .felt{padding: 12px; gap: 10px;}.tombola-root .color-grid{gap: 10px;}.tombola-root .color-cell{padding: 12px; border-radius: 16px;}.tombola-root .cell-head{font-size: 13px;}.tombola-root .color-sub{font-size: 12px;}.tombola-root .num-grid{gap: 8px;}.tombola-root .num-cell{padding: 8px;}.tombola-root .num-mult{font-size: 11px;}.tombola-root .num-color-hint{font-size: 10px;}.tombola-root .dock{padding: 10px 20px;}.tombola-root .dock-inner{flex-direction: row; align-items: center; justify-content: space-between;}.tombola-root .wager-box{align-items: flex-start; padding-left: 12px; border-left: 1px solid rgba(255, 255, 255, 0.1);}.tombola-root .draw-btn{flex: 0 0 auto; min-width: 172px; font-size: 16px;}}
.tombola-root{position:relative;width:100%;height:100dvh;overflow:hidden;color:#f5f2eb;font-family:var(--font-sans);user-select:none;-webkit-user-select:none}
.tombola-root .app{height:100dvh}
.tombola-root .exit-btn{height:30px;padding:0 9px;border-radius:9px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:#e2e8f0;font-family:var(--font-sans);font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;flex-shrink:0}
.tombola-root .exit-btn:hover{background:rgba(255,255,255,.14);color:#fff}
.tombola-root .caja-btn{height:30px;padding:0 9px;border-radius:9px;border:1px solid rgba(52,211,153,.45);background:rgba(16,185,129,.16);color:#6ee7b7;font-family:var(--font-mono);font-size:11px;font-weight:800;cursor:pointer;white-space:nowrap}
.tombola-root .caja-btn:hover{background:rgba(16,185,129,.28)}
.tombola-root .brand{min-width:0}
@media (max-width:420px){.tombola-root .brand-title{font-size:14px}.tombola-root .exit-btn{padding:0 7px}}
`;

export const TOMBOLA_MARKUP = `
<canvas id="burstCanvas" aria-hidden="true"></canvas>
    <div class="app">
      <!-- TOP BAR -->
      <header class="topbar">
        <div class="brand">
          <button id="btnBack" type="button" class="exit-btn" aria-label="Salir del juego" title="Salir">Salir</button>
          <div id="brandLogo"></div>
          <span class="brand-title">Tómbola VIP</span>
        </div>

        <div class="top-controls">
          <div class="currency-switch" role="tablist" aria-label="Seleccionar moneda">
            <button id="btnOro" type="button" class="curr-btn active-oro" role="tab" aria-selected="true"></button>
            <button id="btnCreditos" type="button" class="curr-btn" role="tab" aria-selected="false"></button>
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

      <!-- MAIN TABLE STAGE -->
      <main class="stage">
        <div class="table-rail">
          <!-- History Bead Road -->
          <div class="bead-road">
            <span class="bead-label">Últimas</span>
            <div id="beadList" class="bead-list"></div>
            <div id="beadEmblem" class="bead-divider"></div>
          </div>

          <!-- Sapphire Betting Felt -->
          <div class="felt">
            <div id="colorGrid" class="color-grid"></div>
            <div id="numGrid" class="num-grid"></div>

            <div id="missBanner" class="miss-banner hidden">
              <div id="missBallSlot"></div>
              <div>
                <div id="missTitle" class="miss-title"></div>
                <div class="miss-sub">Coloca tus fichas o pulsa Repetir para la siguiente ronda</div>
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

            <button id="btnDraw" type="button" class="draw-btn" disabled>¡SORTEAR!</button>
          </div>
        </div>
      </footer>
    </div>

    <!-- OVERLAY 1: 60 FPS GOLDEN GLASS TÓMBOLA -->
    <div id="domeOverlay" class="overlay hidden">
      <div class="dome-wrap">
        <div class="dome-canvas-box">
          <canvas id="domeCanvas" aria-label="Tómbola dorada girando las bolas del 0 al 9"></canvas>
        </div>
        <div id="domeCaption" class="dome-caption">Mezclando las 10 bolas...</div>
      </div>
    </div>

    <!-- OVERLAY 2: CENTER WIN CELEBRATION -->
    <div id="winOverlay" class="overlay hidden">
      <div id="winCard" class="win-card">
        <div id="winBallSlot"></div>
        <div id="winKicker" class="win-kicker"></div>
        <div class="win-amount-row">
          <span id="winCurrIcon"></span>
          <span id="winAmountText" class="win-amount-text"></span>
        </div>
        <div id="winMeta" class="win-meta"></div>
      </div>
    </div>

    <!-- RULES MODAL -->
    <div id="rulesOverlay" class="overlay hidden" role="dialog" aria-modal="true" aria-labelledby="rulesTitle">
      <div id="rulesCard" class="modal-card">
        <div class="modal-head">
          <div class="modal-title-wrap">
            <span id="rulesBrandIcon"></span>
            <h2 id="rulesTitle" class="modal-title">Cómo jugar Tómbola VIP</h2>
          </div>
          <button id="btnCloseRules" type="button" class="icon-btn" aria-label="Cerrar guía">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        <div class="modal-body">
          <p>
            Elige una ficha abajo y toca uno o varios colores y números del <strong style="color:#fff">0 al 9</strong> en la mesa. Luego presiona <strong style="color:#fcd34d">¡Sortear!</strong> para girar la tómbola dorada.
          </p>
          <div id="rulesPayoutList" class="payout-list"></div>
          <p style="font-size:12px;">
            Puedes alternar entre <strong style="color:#fde68a">Oro</strong> y <strong style="color:#bae6fd">Créditos</strong> cuando quieras, y combinar apuestas de color + número exacto en la misma ronda.
          </p>
        </div>
        <button id="btnRulesOk" type="button" class="modal-ok">Entendido</button>
      </div>
    </div>

    <!-- QUICK TOAST -->
    <div id="toast" class="toast hidden"></div>
`;
