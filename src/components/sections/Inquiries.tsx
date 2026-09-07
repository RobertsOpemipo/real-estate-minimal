"use client";

import { useState, useActionState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { submitInquiryAction, type ActionState } from "@/app/actions/inquire";

const residenceOptions = [
  "Villa Solhem",
  "The Glass Pavilion",
  "Strandvägen Penthouse",
  "Archipelago Retreat",
  "General Consultation",
];

const initialState: ActionState = {
  success: false,
};

export default function Inquiries() {
  const [selectedResidence, setSelectedResidence] = useState("Villa Solhem");
  const [state, formAction, isPending] = useActionState(submitInquiryAction, initialState);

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

          <div className="space-y-6 pt-8 border-t border-[#D8D3CA]/60">
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#6E6D6B] mb-1">
                Direct Desk
              </span>
              <p className="text-sm tracking-wider uppercase text-[#222326] font-medium">
                +46 (0) 8 410 920 00
              </p>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#6E6D6B] mb-1">
                Advisory Bureau
              </span>
              <p className="text-sm tracking-wider uppercase text-[#222326] font-medium">
                Stureplan 4, 114 35 Stockholm
              </p>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-[#6E6D6B] mb-1">
                Hours
              </span>
              <p className="text-xs tracking-wider uppercase text-[#6E6D6B]">
                Monday – Friday / 09:00 – 19:00 CET
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Architectural Form */}
        <div className="lg:col-span-7 bg-[#EFECE6]/50 p-8 sm:p-12 rounded-2xl border border-[#D8D3CA]/80 shadow-xs">
          <AnimatePresence mode="wait">
            {state.success ? (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="py-16 text-center flex flex-col items-center justify-center"
              >
                <div className="w-12 h-12 rounded-full bg-[#222326] text-[#F7F6F2] flex items-center justify-center mb-6">
                  <CheckCircle2 size={24} strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-3xl uppercase tracking-wider text-[#222326] mb-3">
                  Inquiry Transmitted
                </h3>
                <p className="text-xs sm:text-sm text-[#6E6D6B] max-w-sm leading-relaxed uppercase tracking-wider mb-8">
                  Your request has been delivered to the partners. A confirmation copy has been routed to your inbox.
                </p>
                <button
                  type="button"
                  onClick={() => window.location.reload()}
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
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-3">
                    <AlertCircle size={16} className="shrink-0" />
                    <span>{state.message}</span>
                  </div>
                )}

                {/* Honeypot Spam Trap (Visually Hidden) */}
                <input
                  type="text"
                  name="company_verification"
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                {/* Hidden input to pass selected residence to FormData */}
                <input type="hidden" name="residence" value={selectedResidence} />

                {/* Residence Pill Selector */}
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-[#6E6D6B] mb-3">
                    Portfolio Estate of Interest
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {residenceOptions.map((residence) => {
                      const isSelected = selectedResidence === residence;
                      return (
                        <button
                          key={residence}
                          type="button"
                          onClick={() => setSelectedResidence(residence)}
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
                  {state.fieldErrors?.residence && (
                    <p className="text-[11px] text-red-600 mt-1">{state.fieldErrors.residence[0]}</p>
                  )}
                </div>

                {/* Input Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-widest text-[#6E6D6B]">
                      Full Name *
                    </label>
                    <input
                      required
                      name="name"
                      type="text"
                      placeholder="e.g. Henrik Lindqvist"
                      className="bg-transparent border-b border-[#D8D3CA] py-2 text-sm text-[#222326] placeholder-[#6E6D6B]/50 focus:outline-none focus:border-[#222326] transition-colors rounded-none"
                    />
                    {state.fieldErrors?.name && (
                      <p className="text-[11px] text-red-600">{state.fieldErrors.name[0]}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] uppercase tracking-widest text-[#6E6D6B]">
                      Email Address *
                    </label>
                    <input
                      required
                      name="email"
                      type="email"
                      placeholder="e.g. henrik@lindqvist.se"
                      className="bg-transparent border-b border-[#D8D3CA] py-2 text-sm text-[#222326] placeholder-[#6E6D6B]/50 focus:outline-none focus:border-[#222326] transition-colors rounded-none"
                    />
                    {state.fieldErrors?.email && (
                      <p className="text-[11px] text-red-600">{state.fieldErrors.email[0]}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#6E6D6B]">
                    Direct Telephone
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    placeholder="+46 (0) ..."
                    className="bg-transparent border-b border-[#D8D3CA] py-2 text-sm text-[#222326] placeholder-[#6E6D6B]/50 focus:outline-none focus:border-[#222326] transition-colors rounded-none"
                  />
                  {state.fieldErrors?.phone && (
                    <p className="text-[11px] text-red-600">{state.fieldErrors.phone[0]}</p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#6E6D6B]">
                    Special Architectural or Timing Requirements
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    placeholder="Provide preferred viewing windows or specific acquisition criteria..."
                    className="bg-transparent border-b border-[#D8D3CA] py-2 text-sm text-[#222326] placeholder-[#6E6D6B]/50 focus:outline-none focus:border-[#222326] transition-colors resize-none rounded-none"
                  />
                  {state.fieldErrors?.message && (
                    <p className="text-[11px] text-red-600">{state.fieldErrors.message[0]}</p>
                  )}
                </div>

                {/* Submit Bar */}
                <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <span className="text-[10px] uppercase tracking-wider text-[#6E6D6B]/80 max-w-xs">
                    Protected by non-disclosure agreements.
                  </span>

                  <button
                    type="submit"
                    disabled={isPending}
                    className="group inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-full bg-[#222326] text-[#F7F6F2] text-xs uppercase tracking-widest hover:bg-[#6E6D6B] disabled:opacity-50 transition-all duration-300 cursor-pointer"
                  >
                    {isPending ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        <span>Transmitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Request Dossier</span>
                        <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}