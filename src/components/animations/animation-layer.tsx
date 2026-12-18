"use client";
import { useEffect, useRef } from "react";
import { getAnimation } from "@/lib/data";
import { cn } from "@/lib/utils";

type Size = () => { w: number; h: number };
type Effect = (ctx: CanvasRenderingContext2D, size: Size) => (dt: number) => void;

const TAU = Math.PI * 2;
const FESTIVE = ["#f7e3a1", "#e6b422", "#e5484d", "#3fb27f", "#6ea8ff", "#ffffff"];
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

const snow: Effect = (ctx, size) => {
    const flakes = Array.from({ length: 80 }, () => ({ x: Math.random(), y: Math.random(), r: rnd(2, 5.5), v: rnd(0.05, 0.12), p: rnd(0, TAU) }));
    return (dt) => {
        const { w, h } = size();
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        for (const f of flakes) {
            f.y += (f.v * dt) / 1000;
            f.p += dt / 1200;
            f.x += (Math.sin(f.p) * dt) / 20000;
            if (f.y > 1.02) {
                f.y = -0.02;
                f.x = Math.random();
            }
            ctx.beginPath();
            ctx.arc(f.x * w, f.y * h, f.r, 0, TAU);
            ctx.fill();
        }
    };
};

const confetti: Effect = (ctx, size) => {
    const pieces = Array.from({ length: 80 }, () => ({
        x: Math.random(), y: Math.random(), w: rnd(8, 14), h: rnd(12, 20), v: rnd(0.12, 0.28),
        a: rnd(0, TAU), va: rnd(-4, 4), c: pick(FESTIVE), p: rnd(0, TAU),
    }));
    return (dt) => {
        const { w, h } = size();
        ctx.clearRect(0, 0, w, h);
        for (const p of pieces) {
            p.y += (p.v * dt) / 1000;
            p.a += (p.va * dt) / 1000;
            p.p += dt / 600;
            p.x += (Math.sin(p.p) * dt) / 30000;
            if (p.y > 1.05) {
                p.y = -0.05;
                p.x = Math.random();
            }
            ctx.save();
            ctx.translate(p.x * w, p.y * h);
            ctx.rotate(p.a);
            ctx.scale(1, Math.cos(p.p * 2));
            ctx.fillStyle = p.c;
            ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
            ctx.restore();
        }
    };
};

const fireworks: Effect = (ctx, size) => {
    type Spark = { x: number; y: number; px: number; py: number; vx: number; vy: number; life: number; c: string };
    type Rocket = { x: number; y: number; vy: number; ty: number; c: string };
    let sparks: Spark[] = [];
    let rockets: Rocket[] = [];
    let timer = 900;
    const launch = () => {
        const { w, h } = size();
        rockets.push({ x: rnd(0.15, 0.85) * w, y: h, vy: -rnd(0.7, 0.95) * h, ty: rnd(0.14, 0.45) * h, c: pick(FESTIVE) });
    };
    const explode = (r: Rocket, k: number) => {
        const n = 60;
        const ring = Math.random() > 0.5;
        for (let i = 0; i < n; i++) {
            const a = (i / n) * TAU + rnd(-0.04, 0.04);
            const s = (ring ? 110 : rnd(40, 140)) * k;
            sparks.push({ x: r.x, y: r.y, px: r.x, py: r.y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, c: r.c });
        }
    };
    return (dt) => {
        const { w, h } = size();
        const k = Math.max(0.8, Math.min(w, h) / 320);
        const s = dt / 1000;
        // fondu progressif : laisse des traînées lumineuses
        ctx.globalCompositeOperation = "destination-out";
        ctx.fillStyle = "rgba(0,0,0,0.22)";
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = "lighter";
        timer += dt;
        if (timer > 1300) {
            timer = 0;
            launch();
            if (Math.random() > 0.55) launch();
        }
        rockets = rockets.filter((r) => {
            const py = r.y;
            r.y += r.vy * s;
            ctx.strokeStyle = r.c;
            ctx.lineWidth = 2.5;
            ctx.beginPath();
            ctx.moveTo(r.x, py);
            ctx.lineTo(r.x, r.y);
            ctx.stroke();
            if (r.y <= r.ty) {
                explode(r, k);
                return false;
            }
            return true;
        });
        sparks = sparks.filter((p) => p.life > 0);
        for (const p of sparks) {
            p.px = p.x;
            p.py = p.y;
            p.vx *= 0.985;
            p.vy = p.vy * 0.985 + 70 * k * s;
            p.x += p.vx * s;
            p.y += p.vy * s;
            p.life -= s * 0.6;
            ctx.globalAlpha = Math.max(p.life, 0);
            ctx.strokeStyle = p.c;
            ctx.lineWidth = 2.6;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(p.px, p.py);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
    };
};

const sparkles: Effect = (ctx, size) => {
    const stars = Array.from({ length: 42 }, () => ({ x: Math.random(), y: Math.random(), r: rnd(2, 5), p: rnd(0, TAU), s: rnd(1, 3) }));
    return (dt) => {
        const { w, h } = size();
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "#f7e3a1";
        ctx.shadowColor = "#f2cf66";
        ctx.shadowBlur = 8;
        for (const s of stars) {
            s.p += (s.s * dt) / 1000;
            const a = (Math.sin(s.p) + 1) / 2;
            ctx.globalAlpha = a;
            const x = s.x * w, y = s.y * h, r = s.r * (1 + a);
            ctx.beginPath();
            ctx.moveTo(x, y - r * 2); ctx.lineTo(x + r * 0.5, y - r * 0.5); ctx.lineTo(x + r * 2, y); ctx.lineTo(x + r * 0.5, y + r * 0.5);
            ctx.lineTo(x, y + r * 2); ctx.lineTo(x - r * 0.5, y + r * 0.5); ctx.lineTo(x - r * 2, y); ctx.lineTo(x - r * 0.5, y - r * 0.5);
            ctx.closePath();
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
    };
};

const lights: Effect = (ctx, size) => {
    const colors = ["#e5484d", "#f2cf66", "#3fb27f", "#6ea8ff"];
    let t = 0;
    const curve = (u: number) => 10 + 14 * Math.abs(Math.sin(u * Math.PI * 3));
    return (dt) => {
        t += dt / 1000;
        const { w, h } = size();
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = "rgba(255,255,255,0.25)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
            const u = i / 80;
            if (i === 0) ctx.moveTo(0, curve(0));
            else ctx.lineTo(u * w, curve(u));
        }
        ctx.stroke();
        const n = Math.max(7, Math.round(w / 46));
        for (let i = 0; i < n; i++) {
            const u = (i + 0.5) / n;
            ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 3 + i);
            ctx.fillStyle = colors[i % colors.length];
            ctx.shadowColor = colors[i % colors.length];
            ctx.shadowBlur = 20;
            ctx.beginPath();
            ctx.arc(u * w, curve(u) + 8, 8, 0, TAU);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        void h;
    };
};

const effects: Record<string, Effect> = { "snow-fall": snow, confetti, fireworks, sparkles, lights };

function CanvasEffect({ id, className }: { id: string; className?: string }) {
    const ref = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = ref.current;
        const make = effects[id];
        if (!canvas || !make) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let w = 0, h = 0;
        const resize = () => {
            const r = canvas.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = r.width;
            h = r.height;
            canvas.width = Math.max(1, Math.round(w * dpr));
            canvas.height = Math.max(1, Math.round(h * dpr));
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(canvas);

        const step = make(ctx, () => ({ w, h }));
        let raf = 0;
        let last = performance.now();
        const loop = (now: number) => {
            const dt = Math.min(now - last, 50);
            last = now;
            if (document.visibilityState === "visible") step(dt);
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        return () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
        };
    }, [id]);

    return <canvas ref={ref} aria-hidden className={cn("pointer-events-none", className)} />;
}

export function AnimationLayer({ animationId, className }: { animationId: string; className?: string }) {
    const anim = getAnimation(animationId);
    if (!anim || anim.id === "none") return null;
    if (anim.kind === "gif" && anim.src)
        // eslint-disable-next-line @next/next/no-img-element
        return <img src={anim.src} alt="" aria-hidden className={cn("pointer-events-none object-cover opacity-70", className)} />;
    if (anim.kind === "video" && anim.src)
        return <video src={anim.src} autoPlay muted loop playsInline preload="none" aria-hidden className={cn("pointer-events-none object-cover opacity-70", className)} />;
    return <CanvasEffect id={anim.id} className={className} />;
}