import { model } from "@/lib/modelData";

const statEntries = [
  { key: "height", label: "Height" },
  { key: "chest", label: "Chest" },
  { key: "waist", label: "Waist" },
  { key: "hips", label: "Hips" },
  { key: "shoe", label: "Shoe" },
  { key: "hair", label: "Hair" },
  { key: "eyes", label: "Eyes" },
  { key: "age", label: "Age" },
] as const;

export function StatsGrid() {
  return (
    <section className="page-section space-y-8">
      <header className="space-y-3">
        <p className="eyebrow text-muted">Stats & specifications</p>
        <h1 className="font-display text-2xl sm:text-3xl tracking-tight">
          Precision-first booking details.
        </h1>
        <p className="max-w-xl text-sm text-muted">
          All core measurements, kept current for editorial, runway, commercial,
          and beauty bookings.
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {statEntries.map(({ key, label }) => (
          <article
            key={key}
            className="glass-panel flex flex-col justify-between rounded-2xl bg-surface/60 px-4 py-4"
          >
            <p className="text-[0.7rem] uppercase tracking-[0.18em] text-muted">
              {label}
            </p>
            <p className="mt-2 text-sm font-medium text-foreground">
              {model.stats[key]}
            </p>
          </article>
        ))}
      </div>

      <p className="text-[0.78rem] text-muted">
        Detailed measurement sheet and digitals available upon request with
        bookings or casting enquiries.
      </p>
    </section>
  );
}

