// Monedas, destellos y cometas. Solo dibuja mientras hay algo en pantalla (cuida la batería).
interface P { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; color: string; kind: 'coin' | 'shard' | 'comet'; rot: number; vr: number }

export class DiamondFx {
  private parts: P[] = [];
  private raf = 0;
  private last = 0;
  private w = 0;
  private h = 0;
  constructor(private canvas: HTMLCanvasElement) {}

  private begin() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { this.parts = []; return; }
    const r = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (!this.raf) {
      this.w = r.width;
      this.h = r.height;
      this.canvas.width = r.width * dpr;
      this.canvas.height = r.height * dpr;
      this.canvas.getContext('2d')?.setTransform(dpr, 0, 0, dpr, 0, 0);
      this.last = performance.now();
      this.raf = requestAnimationFrame(this.tick);
    }
  }

  coins(n: number, gold: boolean, force = 1) {
    this.begin();
    const colors = gold ? ['#fde047', '#f59e0b', '#fef08a'] : ['#7dd3fc', '#38bdf8', '#e0f2fe'];
    for (let i = 0; i < n; i++) {
      this.parts.push({
        x: this.w / 2 + (Math.random() - 0.5) * 120, y: this.h * 0.7,
        vx: (Math.random() - 0.5) * 9 * force, vy: -(8 + Math.random() * 6) * force,
        life: 0, max: 70 + Math.random() * 40, size: 6 + Math.random() * 5,
        color: colors[i % 3], kind: 'coin', rot: Math.random() * 6, vr: 0.12 + Math.random() * 0.2,
      });
    }
  }
  burst(n: number) {
    this.begin();
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = 3 + Math.random() * 7;
      this.parts.push({ x: this.w / 2, y: this.h * 0.35, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 0, max: 40 + Math.random() * 25, size: 5 + Math.random() * 4, color: ['#ffffff', '#7dd3fc', '#fde047'][i % 3], kind: 'shard', rot: a, vr: 0.16 });
    }
  }
  /** Cometas desde cada diamante hasta su espacio en la bóveda. */
  comets(from: DOMRect[], to: DOMRect) {
    this.begin();
    const c = this.canvas.getBoundingClientRect();
    from.forEach((r, k) => {
      for (let i = 0; i < 5; i++) {
        const steps = 30 + k * 3 + i * 3;
        const x = r.left + r.width / 2 - c.left;
        const y = r.top + r.height / 2 - c.top;
        this.parts.push({ x, y, vx: (to.left + to.width / 2 - c.left - x) / steps, vy: (to.top + to.height / 2 - c.top - y) / steps, life: 0, max: steps, size: 7 - i, color: i % 2 ? '#ffffff' : '#7dd3fc', kind: 'comet', rot: 0, vr: 0 });
      }
    });
  }

  private tick = (now: number) => {
    const ctx = this.canvas.getContext('2d');
    if (!ctx) return;
    const dt = Math.min(3, (now - this.last) / 16.67);
    this.last = now;
    ctx.clearRect(0, 0, this.w, this.h);
    this.parts = this.parts.filter((p) => (p.life += dt) < p.max);
    for (const p of this.parts) {
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      if (p.kind === 'coin') p.vy += 0.3 * dt;
      if (p.kind === 'shard') { p.vx *= 0.96; p.vy *= 0.96; }
      ctx.save();
      ctx.globalAlpha = p.kind === 'comet' ? 1 : Math.min(1, (1 - p.life / p.max) * 2.5);
      ctx.translate(p.x, p.y);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      if (p.kind === 'coin') {
        ctx.scale(Math.max(0.2, Math.abs(Math.cos(p.rot))), 1);
        ctx.arc(0, 0, p.size, 0, 7);
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#fff';
        ctx.stroke();
      } else if (p.kind === 'shard') {
        ctx.rotate(p.rot);
        ctx.moveTo(0, -p.size * 1.4); ctx.lineTo(p.size, 0); ctx.lineTo(0, p.size * 1.4); ctx.lineTo(-p.size, 0);
        ctx.fill();
      } else {
        ctx.arc(0, 0, p.size * 0.7, 0, 7);
        ctx.fill();
        ctx.globalAlpha = 0.3;
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 1.6, 0, 7);
        ctx.fill();
      }
      ctx.restore();
    }
    this.raf = this.parts.length ? requestAnimationFrame(this.tick) : 0;
  };

  stop() { cancelAnimationFrame(this.raf); this.raf = 0; this.parts = []; }
}
