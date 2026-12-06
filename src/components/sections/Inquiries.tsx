"use client";

import { useState, useActionState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { submitInquiryAction, type ActionState } from "@/app/actions/inquire";
import { RESIDENCE_OPTIONS } from "@/lib/listings";
import { SITE } from "@/lib/site";

const initialState: ActionState = {
  success: false,
};

const inputClass =
  "bg-transparent border-b border-[#D8D3CA] py-2 text-sm text-[#222326] placeholder-[#6E6D6B]/70 focus:outline-none focus:border-[#222326] focus-visible:outline-none transition-colors rounded-none aria-[invalid=true]:border-red-600";

const labelClass = "text-[11px] uppercase tracking-widest text-[#6E6D6B]";

export default function Inquiries() {
  // Changing the key remounts the form, which resets its fields and action state
  const [formKey, setFormKey] = useState(0);

  return (
    <section id="inquiries" className="py-28 px-6 md:px-12 lg:px-16 max-w-7xl mx-auto border-t border-[#D8D3CA]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Context & Direct Details */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#6E6D6B] mb-3 block">
              04 / Representation
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl uppercase tracking-wider text-[#222326] leading-tight mb-6">
              Arrange a Private Viewing
            </h2>
            <p className="text-xs sm:text-sm text-[#6E6D6B] leading-relaxed max-w-md uppercase tracking-wider mb-12">
              All viewings are strictly confidential, guided by our architectural directors via private ground transport or coastal launch.
            </p>
          </div>

          <dl className="space-y-6 pt-8 border-t border-[#D8D3CA]/60">
            <div>
              <dt className="text-[11px] uppercase tracking-widest text-[#6E6D6B] mb-1">Direct Desk</dt>
              <dd className="text-sm tracking-wider uppercase text-[#222326] font-medium">
                <a href={SITE.phoneHref} className="hover:text-[#6E6D6B] transition-colors">
                  {SITE.phoneDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-widest text-[#6E6D6B] mb-1">Advisory Bureau</dt>
              <dd className="text-sm tracking-wider uppercase text-[#222326] font-medium">
                {SITE.studios[0]}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-widest text-[#6E6D6B] mb-1">Hours</dt>
              <dd className="text-xs tracking-wider uppercase text-[#6E6D6B]">{SITE.hours}</dd>
            </div>
          </dl>
        </div>

        {/* Right Column: Architectural Form */}
        <div className="lg:col-span-7 bg-[#EFECE6]/50 p-8 sm:p-12 rounded-2xl border border-[#D8D3CA]/80 shadow-xs">
          <InquiryForm key={formKey} onReset={() => setFormKey((k) => k + 1)} />
        </div>
      </div>
    </section>
  );
}

function FieldError({ id, errors }: { id: string; errors?: string[] }) {
  if (!errors?.length) return null;
  return (
    <p id={id} className="text-[11px] text-red-700">
      {errors[0]}
    </p>
  );
}

function InquiryForm({ onReset }: { onReset: () => void }) {
  const [selectedResidence, setSelectedResidence] = useState<string>(RESIDENCE_OPTIONS[0]);
  const [state, formAction, isPending] = useActionState(submitInquiryAction, initialState);
  const errors = state.fieldErrors;
  const values = state.values;

  return (
    <AnimatePresence mode="wait">
      {state.success ? (
        <motion.div
          key="confirmation"
          role="status"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="py-16 text-center flex flex-col items-center justify-center"
        >
          <div className="w-12 h-12 rounded-full bg-[#222326] text-[#F7F6F2] flex items-center justify-center mb-6">
            <CheckCircle2 size={24} strokeWidth={1.5} aria-hidden="true" />
          </div>
          <h3 className="font-serif text-3xl uppercase tracking-wider text-[#222326] mb-3">
            {state.delivered === false ? "Inquiry Received" : "Inquiry Transmitted"}
          </h3>
          <p className="text-xs sm:text-sm text-[#6E6D6B] max-w-sm leading-relaxed uppercase tracking-wider mb-8">
            {state.delivered === false
              ? "Thank you. This is a concept site, so your details were not sent or stored."
              : "Your request has been delivered to the partners. A confirmation copy is on its way to your inbox."}
          </p>
          <button
            type="button"
            onClick={onReset}
            className="text-xs uppercase tracking-widest text-[#222326] underline underline-offset-4 hover:text-[#6E6D6B] transition-colors cursor-pointer"
          >
            Submit another viewing request
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          action={formAction}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col gap-8"
        >
          {/* Global Error Banner */}
          {state.message && (
            <div
              role="alert"
              className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-3"
            >
              <AlertCircle size={16} className="shrink-0" aria-hidden="true" />
              <span>{state.message}</span>
            </div>
          )}

          {/* Honeypot spam trap: off-screen and skipped by keyboard and screen readers */}
          <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
            <label htmlFor="company_verification">Leave this field empty</label>
            <input
              id="company_verification"
              type="text"
              name="company_verification"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {/* Hidden input to pass selected residence to FormData */}
          <input type="hidden" name="residence" value={selectedResidence} />

          {/* Residence Pill Selector */}
          <fieldset aria-describedby={errors?.residence ? "residence-error" : undefined}>
            <legend className={`${labelClass} mb-3`}>Portfolio Estate of Interest</legend>
            <div className="flex flex-wrap gap-2">
              {RESIDENCE_OPTIONS.map((residence) => {
                const isSelected = selectedResidence === residence;
                return (
                  <button
                    key={residence}
                    type="button"
                    onClick={() => setSelectedResidence(residence)}
                    aria-pressed={isSelected}
                    className={`text-xs uppercase tracking-wider px-3.5 py-2 rounded-full transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-[#222326] text-[#F7F6F2]"
                        : "bg-[#F7F6F2] text-[#6E6D6B] border border-[#D8D3CA] hover:text-[#222326]"
                    }`}
                  >
                    {residence}
                  </button>
                );
              })}
            </div>
            <FieldError id="residence-error" errors={errors?.residence} />
          </fieldset>

          {/* Input Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="inquiry-name" className={labelClass}>
                Full Name <span aria-hidden="true">*</span>
              </label>
              <input
                id="inquiry-name"
                required
                name="name"
                defaultValue={values?.name}
                type="text"
                autoComplete="name"
                placeholder="e.g. Henrik Lindqvist"
                aria-invalid={Boolean(errors?.name)}
                aria-describedby={errors?.name ? "name-error" : undefined}
                className={inputClass}
              />
              <FieldError id="name-error" errors={errors?.name} />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="inquiry-email" className={labelClass}>
                Email Address <span aria-hidden="true">*</span>
              </label>
              <input
                id="inquiry-email"
                required
                name="email"
                defaultValue={values?.email}
                type="email"
                autoComplete="email"
                placeholder="e.g. henrik@example.se"
                aria-invalid={Boolean(errors?.email)}
                aria-describedby={errors?.email ? "email-error" : undefined}
                className={inputClass}
              />
              <FieldError id="email-error" errors={errors?.email} />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="inquiry-phone" className={labelClass}>
              Direct Telephone
            </label>
            <input
              id="inquiry-phone"
              name="phone"
              defaultValue={values?.phone}
              type="tel"
              autoComplete="tel"
              placeholder="+46 (0) ..."
              aria-invalid={Boolean(errors?.phone)}
              aria-describedby={errors?.phone ? "phone-error" : undefined}
              className={inputClass}
            />
            <FieldError id="phone-error" errors={errors?.phone} />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="inquiry-message" className={labelClass}>
              Special Architectural or Timing Requirements
            </label>
            <textarea
              id="inquiry-message"
              name="message"
              defaultValue={values?.message}
              rows={3}
              maxLength={1000}
              placeholder="Provide preferred viewing windows or specific acquisition criteria..."
              aria-invalid={Boolean(errors?.message)}
              aria-describedby={errors?.message ? "message-error" : undefined}
              className={`${inputClass} resize-none`}
            />
            <FieldError id="message-error" errors={errors?.message} />
          </div>

          {/* Submit Bar */}
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-[11px] uppercase tracking-wider text-[#6E6D6B] max-w-xs">
              Your details are handled under our{" "}
              <a href="/privacy" className="underline underline-offset-2 hover:text-[#222326]">
                privacy policy
              </a>
              .
            </span>

            <button
              type="submit"
              disabled={isPending}
              className="group inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-[#222326] text-[#F7F6F2] text-xs uppercase tracking-widest hover:bg-[#6E6D6B] disabled:opacity-50 transition-all duration-300 cursor-pointer"
            >
              {isPending ? (
                <>
                  <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                  <span>Transmitting...</span>
                </>
              ) : (
                <>
                  <span>Request Dossier</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </>
              )}
            </button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
