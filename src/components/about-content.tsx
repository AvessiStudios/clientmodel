import { model } from "@/lib/modelData";

export function AboutContent() {
  return (
    <section className="page-section space-y-10">
      <header className="space-y-4">
        <p className="eyebrow text-muted">About</p>
        <h1 className="font-display text-2xl sm:text-3xl tracking-tight">
          {model.name}, in motion.
        </h1>
        <p className="max-w-xl text-sm text-muted">{model.bioShort}</p>
      </header>

      <div className="grid gap-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="space-y-4 text-sm leading-relaxed text-muted">
          {model.bioLong.map((paragraph) => (
            <p key={paragraph.slice(0, 20)}>{paragraph}</p>
          ))}
        </div>

        <aside className="space-y-4 rounded-2xl border border-white/8 bg-white/2 p-5 text-[0.8rem] text-muted">
          <p className="text-[0.7rem] uppercase tracking-[0.18em] text-muted">
            Booking notes
          </p>
          <ul className="space-y-2">
            <li>• Available for editorial, runway, campaign, and lookbooks.</li>
            <li>• Comfortable with motion, choreography, and live direction.</li>
            <li>
              • Happy to travel for multi-day shoots and fashion weeks across
              Europe.
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

