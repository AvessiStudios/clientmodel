"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const bookingSchema = z.object({
  name: z.string().min(2, "Please enter a name."),
  email: z.string().email("Please enter a valid email."),
  brand: z.string().min(2, "Please add a brand or agency."),
  projectType: z.string().min(2, "Please select or describe the project type."),
  dateRange: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(10, "Please share a short project overview."),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

const PROJECT_TYPES = [
  "Editorial",
  "Runway",
  "Campaign",
  "Lookbook",
  "Commercial",
  "Other",
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.04, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
};

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: { projectType: "" },
  });

  const projectTypeValue = watch("projectType");

  const onSubmit = async (values: BookingFormValues) => {
    console.log("Booking enquiry", values);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmitted(true);
    reset();
  };

  return (
    <section
      id="booking"
      className="relative border-t border-white/10 py-16 sm:py-20 lg:py-24"
      aria-label="Booking"
    >
      {/* Subtle gradient background */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(155, 140, 255, 0.06), transparent 70%)",
        }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16 xl:gap-20"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={container}
        >
          {/* Headline block */}
          <div className="space-y-5">
            <motion.p
              className="eyebrow text-muted"
              variants={item}
            >
              Booking
            </motion.p>
            <motion.h2
              className="font-display text-2xl font-medium tracking-tight text-white sm:text-3xl lg:text-[2rem]"
              variants={item}
            >
              Share your project details.
            </motion.h2>
            <motion.p
              className="max-w-md text-sm leading-relaxed text-white/60"
              variants={item}
            >
              Use the form to make an enquiry for editorial, runway, campaign, or
              lookbook work. You&apos;ll receive a direct reply with availability
              and next steps.
            </motion.p>
            <motion.div
              className="hidden rounded-2xl border border-white/6 bg-black/30 p-6 lg:block"
              variants={item}
            >
              <p className="text-[0.7rem] uppercase tracking-[0.2em] text-white/40">
                Response time
              </p>
              <p className="mt-1 text-sm font-medium text-white/90">
                Usually within 24–48 hours
              </p>
            </motion.div>
          </div>

          {/* Form */}
          <motion.div variants={item} className="relative">
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-black/40 py-16 px-6 text-center shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10"
                  >
                    <svg
                      className="h-7 w-7 text-emerald-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </motion.div>
                  <p className="font-display text-lg font-medium text-white">
                    Enquiry received
                  </p>
                  <p className="mt-2 max-w-sm text-sm text-white/60">
                    Thank you — you&apos;ll hear back shortly with availability
                    and next steps.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-5 rounded-2xl border border-white/8 bg-black/50 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.7)] backdrop-blur-sm sm:p-8"
                  variants={container}
                  initial="hidden"
                  animate="show"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Name" error={errors.name?.message}>
                      <input
                        {...register("name")}
                        className="input-premium"
                        placeholder="Your full name"
                      />
                    </Field>
                    <Field label="Email" error={errors.email?.message}>
                      <input
                        {...register("email")}
                        type="email"
                        className="input-premium"
                        placeholder="you@brand.com"
                      />
                    </Field>
                  </div>

                  <Field label="Brand / Agency" error={errors.brand?.message}>
                    <input
                      {...register("brand")}
                      className="input-premium"
                      placeholder="Brand, agency, or production"
                    />
                  </Field>

                  <Field
                    label="Project type"
                    error={errors.projectType?.message}
                  >
                    <div className="flex flex-wrap gap-2">
                      {PROJECT_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() =>
                            setValue("projectType", type, {
                              shouldValidate: true,
                            })
                          }
                          className={`rounded-full border px-3.5 py-1.5 text-[0.78rem] font-medium transition ${
                            projectTypeValue === type
                              ? "border-accent bg-accent/15 text-white"
                              : "border-white/12 bg-white/5 text-white/80 hover:border-white/20 hover:bg-white/10"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                    <input
                      {...register("projectType")}
                      className="input-premium mt-2"
                      placeholder="Or type something else"
                    />
                  </Field>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Preferred dates" error={errors.dateRange?.message}>
                      <input
                        {...register("dateRange")}
                        className="input-premium"
                        placeholder="e.g. 3–5 May, 2026"
                      />
                    </Field>
                    <Field label="Budget range" error={errors.budget?.message}>
                      <input
                        {...register("budget")}
                        className="input-premium"
                        placeholder="Optional"
                      />
                    </Field>
                  </div>

                  <Field
                    label="Project overview"
                    error={errors.message?.message}
                  >
                    <textarea
                      {...register("message")}
                      rows={4}
                      className="input-premium min-h-[100px] resize-y"
                      placeholder="Share location, team size, references, usage, and any key details."
                    />
                  </Field>

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full border border-white/15 bg-white px-6 py-3 text-sm font-medium tracking-wide text-black transition hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-black disabled:pointer-events-none disabled:opacity-60"
                    >
                      {isSubmitting && (
                        <motion.span
                          className="absolute inset-0 bg-white/20"
                          initial={{ x: "-100%" }}
                          animate={{ x: "100%" }}
                          transition={{
                            repeat: Infinity,
                            duration: 1.2,
                            ease: "linear",
                          }}
                        />
                      )}
                      <span className="relative">
                        {isSubmitting ? "Sending..." : "Send enquiry"}
                      </span>
                      {!isSubmitting && (
                        <span className="relative text-lg transition group-hover:translate-x-0.5">
                          →
                        </span>
                      )}
                    </button>
                    <p className="text-[0.7rem] text-white/45 sm:max-w-[220px]">
                      You&apos;ll receive an email response. No automated
                      bookings are made.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

type FieldProps = {
  label: string;
  error?: string;
  children: React.ReactNode;
};

function Field({ label, error, children }: FieldProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="flex items-center justify-between text-[0.72rem] uppercase tracking-[0.18em] text-white/50">
        <span>{label}</span>
        {error && (
          <span className="text-rose-400/90" role="alert">
            {error}
          </span>
        )}
      </span>
      {children}
    </label>
  );
}
