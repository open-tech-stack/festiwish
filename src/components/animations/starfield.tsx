export function Starfield() {
    const stars = Array.from({ length: 110 }, (_, i) => ({
        left: (i * 37) % 100,
        top: (i * 53) % 100,
        size: (i % 3) + 2,
        delay: (i % 7) * 0.6,
        duration: 2.5 + (i % 5) * 0.4,
        warm: i % 4 === 0,
    }));

    return (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
            {/* Voile radial pour la profondeur */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(26,42,99,0.35),transparent_55%)]" />

            {stars.map((s, i) => (
                <span
                    key={i}
                    className={`absolute rounded-full ${s.warm ? "bg-gold-300/80" : "bg-white/60"
                        }`}
                    style={{
                        left: `${s.left}%`,
                        top: `${s.top}%`,
                        width: s.size,
                        height: s.size,
                        boxShadow: s.warm ? "0 0 10px rgba(242,207,102,0.9)" : "0 0 4px rgba(255,255,255,0.4)",
                        animation: `twinkle ${s.duration}s ease-in-out ${s.delay}s infinite`,
                    }}
                />
            ))}

            {/* Étoiles filantes occasionnelles */}
            <span className="absolute left-[10%] top-[15%] h-0.5 w-28 -rotate-45 bg-linear-to-r from-transparent via-gold-300 to-transparent opacity-60 animate-shooting-star" />
            <span
                className="absolute left-[45%] top-[8%] h-px w-28 -rotate-45 bg-linear-to-r from-transparent via-gold-200 to-transparent opacity-50 animate-shooting-star"
                style={{ animationDelay: "6s" }}
            />
            <span
                className="absolute left-[70%] top-[40%] h-0.5 w-24 -rotate-45 bg-linear-to-r from-transparent via-white to-transparent opacity-40 animate-shooting-star"
                style={{ animationDelay: "3s" }}
            />
        </div>
    );
  }