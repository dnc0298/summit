"use client";

import { useState } from "react";
import Link from "next/link";
import Turnstile from "@/components/Turnstile";
import { ArrowUpRight, CalendarDays, Mail, Paperclip, Phone } from "lucide-react";

const projectTypes = ["Website", "Identitate vizuală", "Logo", "Altele"];
const budgets = ["Sub 500 €", "500–1.000 €", "1.000–5.000 €", "Peste 5.000 €"];
const MAX_FILE_SIZE = 4 * 1024 * 1024;

export default function ContactForm({ turnstileSiteKey = "" }) {
  const [selectedTypes, setSelectedTypes] = useState(["Website"]);
  const [budget, setBudget] = useState("");
  const [brief, setBrief] = useState(null);
  const [fileError, setFileError] = useState("");
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);

  const toggleType = (type) => {
    setSelectedTypes((current) => current.includes(type)
      ? current.filter((item) => item !== type)
      : [...current, type]);
  };

  const handleBrief = (event) => {
    const file = event.target.files?.[0] || null;
    if (file && (file.type !== "application/pdf" || file.size > MAX_FILE_SIZE)) {
      setBrief(null);
      setFileError(file.type !== "application/pdf" ? "Alege un fișier PDF." : "Fișierul trebuie să aibă maximum 4 MB.");
      event.target.value = "";
      return;
    }
    setFileError("");
    setBrief(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;
    if (!turnstileToken) {
      setStatus("Finalizează verificarea antirobot înainte de trimitere.");
      return;
    }
    const formElement = event.currentTarget;
    const formData = new FormData(formElement);
    formData.set("projectTypes", selectedTypes.join(", "));
    formData.set("budget", budget);
    formData.set("cf-turnstile-response", turnstileToken);
    setIsSubmitting(true);
    setStatus("");

    try {
      const response = await fetch("/api/contact", { method: "POST", body: formData });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Solicitarea nu a putut fi trimisă.");
      setStatus("Mulțumesc! Solicitarea a fost trimisă.");
      formElement.reset();
      setSelectedTypes(["Website"]);
      setBudget("");
      setBrief(null);
      setFileError("");
    } catch (error) {
      setStatus(error.message || "A apărut o eroare. Încearcă din nou.");
    } finally {
      setTurnstileToken("");
      setTurnstileReset((version) => version + 1);
      setIsSubmitting(false);
    }
  };

  const inputClass = "min-h-12 border-0 border-b border-white/25 bg-transparent px-0 font-normal text-white outline-none transition-colors placeholder:text-white/40 focus:border-white focus:ring-0";
  const labelClass = "flex flex-col gap-3 font-hybi text-sm font-medium text-white/75 md:text-base";

  return (
    <main className="contact-main min-h-[100svh] bg-[#090909] px-[6.4vw] pb-[12svh] pt-[15svh] text-white md:pt-[16svh]">
      <div className="grid grid-cols-1 md:grid-cols-[30%_1fr] md:gap-x-[4.5vw]">
        <aside className="flex flex-col border-b border-white/20 pb-10 md:border-b-0 md:border-r md:pb-0 md:pr-[4vw]">
          <p className="font-hybi text-[0.8rem] font-semibold tracking-[0.08em] text-white/70 sm:text-sm md:text-base">[ CONTACT ]</p>
          <h1 className="mt-8 max-w-[31rem] font-hybi text-[clamp(2.4rem,4.6vw,4.8rem)] font-medium leading-[1.02] tracking-[-0.035em]">
            Hai să discutăm despre proiectul tău.
          </h1>
          <p className="mt-7 max-w-[29rem] font-hybi text-[clamp(1rem,1.35vw,1.35rem)] leading-[1.5] text-white/65">
            Povestește-mi pe scurt ce ai în minte. Îți voi răspunde pe e-mail.
          </p>
          <div className="mt-14 border-t border-white/20 pt-7 md:mt-auto md:pt-8">
            <p className="mb-5 font-hybi text-sm text-white/45 md:text-base">Preferi să vorbim direct?</p>
            <div className="flex flex-col items-start gap-5">
              <a href="mailto:daniel.cheta@yahoo.com" className="inline-flex items-center gap-3 font-hybi text-[clamp(1rem,1.25vw,1.25rem)] font-medium transition-colors hover:text-white/60">
                <Mail aria-hidden="true" size={20} strokeWidth={1.6} />
                <span>daniel.cheta@yahoo.com</span>
                <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.6} />
              </a>
              <a href="tel:+40761307143" className="inline-flex items-center gap-3 font-hybi text-[clamp(1rem,1.25vw,1.25rem)] font-medium transition-colors hover:text-white/60">
                <Phone aria-hidden="true" size={20} strokeWidth={1.6} />
                <span>0761 307 143</span>
                <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.6} />
              </a>
            </div>
            <div className="mt-8 flex items-center gap-3 font-hybi text-sm text-white/50 md:text-base">
              <CalendarDays aria-hidden="true" size={19} strokeWidth={1.6} />
              Pentru proiecte noi și colaborări
            </div>
          </div>
        </aside>

        <section className="pt-10 md:pt-0 md:pl-[1.2vw]">
          <h2 className="font-hybi text-[clamp(1.6rem,2.2vw,2.35rem)] font-medium leading-tight tracking-[-0.02em]">
            Spune-mi despre ce ai nevoie
          </h2>
          <p className="mt-3 max-w-[38rem] font-hybi text-base leading-relaxed text-white/50 md:text-lg">
            Câteva detalii sunt suficiente ca să începem conversația.
          </p>
          <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-y-10 md:mt-12 md:gap-y-12">
            <fieldset>
              <legend className="mb-5 font-hybi text-base font-medium text-white/75 md:text-lg">
                Ce tip de proiect ai în minte?
              </legend>
              <div className="flex flex-wrap gap-3">
                {projectTypes.map((type) => {
                  const selected = selectedTypes.includes(type);
                  return (
                    <button
                      key={type}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleType(type)}
                      className={`min-h-11 rounded-full border px-5 py-2.5 font-hybi text-sm transition-colors md:text-base ${selected ? "border-white bg-white text-black" : "border-white/25 bg-transparent text-white/75 hover:border-white/70 hover:text-white"}`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid grid-cols-1 gap-x-8 gap-y-9 md:grid-cols-2 md:gap-y-11">
              <label className={labelClass}>
                Nume
                <input required name="name" autoComplete="name" placeholder="Numele tău" className={inputClass} />
              </label>
              <label className={labelClass}>
                E-mail
                <input required name="email" type="email" autoComplete="email" placeholder="adresa@exemplu.com" className={inputClass} />
              </label>
              <label className={labelClass}>
                Telefon <span className="text-white/40">(opțional)</span>
                <input name="phone" type="tel" autoComplete="tel" placeholder="07xx xxx xxx" className={inputClass} />
              </label>
              <label className={labelClass}>
                Website existent <span className="text-white/40">(opțional)</span>
                <input name="website" type="url" placeholder="https://website-ul-tau.ro" className={inputClass} />
              </label>
            </div>

            <label className={labelClass}>
              Descrierea proiectului
              <textarea required name="description" rows={4} placeholder="Ce vrei să construim împreună?" className={`${inputClass} min-h-32 resize-y border-b py-3 leading-relaxed`} />
            </label>

            <fieldset>
              <legend className="mb-5 font-hybi text-sm font-medium text-white/75 md:text-base">
                Buget estimativ <span className="ml-1 font-normal text-white/40">(opțional)</span>
              </legend>
              <div className="flex flex-wrap gap-3">
                {budgets.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={budget === option}
                    onClick={() => setBudget((current) => current === option ? "" : option)}
                    className={`min-h-10 rounded-full border px-4 py-2 font-hybi text-sm transition-colors ${budget === option ? "border-white bg-white text-black" : "border-white/25 text-white/70 hover:border-white/70 hover:text-white"}`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </fieldset>

            <div>
              <label htmlFor="brief" className="mb-4 block font-hybi text-sm font-medium text-white/75 md:text-base">
                Brief sau document <span className="ml-1 font-normal text-white/40">(opțional, PDF max. 4 MB)</span>
              </label>
              <div className="flex flex-col gap-4 border-y border-white/20 py-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <Paperclip aria-hidden="true" size={22} strokeWidth={1.6} />
                  <div className="font-hybi">
                    <p className="font-medium">{brief ? brief.name : "Adaugă un brief"}</p>
                    <p className="mt-1 text-sm text-white/45">{brief ? `${(brief.size / 1024 / 1024).toFixed(2)} MB` : "Doar fișiere PDF, până la 4 MB"}</p>
                  </div>
                </div>
                <input id="brief" name="brief" type="file" accept="application/pdf,.pdf" onChange={handleBrief} className="block w-full max-w-[17rem] font-hybi text-sm text-white/75 file:mr-3 file:min-h-10 file:rounded-full file:border file:border-white/30 file:bg-transparent file:px-4 file:text-white file:font-medium" />
              </div>
              {fileError && <p className="mt-2 font-hybi text-sm text-red-300" role="alert">{fileError}</p>}
              <p className="mt-3 max-w-[42rem] font-hybi text-xs leading-relaxed text-white/40 md:text-sm">
                Te rog să nu atașezi informații personale sensibile care nu sunt necesare pentru evaluarea proiectului.
              </p>
            </div>

            <label aria-hidden="true" className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden">
              Lasă acest câmp necompletat
              <input name="companyWebsite" type="text" tabIndex={-1} autoComplete="off" />
            </label>

            <Turnstile siteKey={turnstileSiteKey} onToken={setTurnstileToken} resetVersion={turnstileReset} />

            <div className="flex flex-col gap-5 border-t border-white/20 pt-7 lg:flex-row lg:items-center lg:gap-8">
              <button type="submit" disabled={isSubmitting || !turnstileToken} className="inline-flex min-h-14 shrink-0 cursor-pointer items-center justify-center gap-5 bg-white px-7 font-hybi font-semibold text-black transition-colors hover:bg-white/80 disabled:cursor-not-allowed disabled:opacity-60">
                {isSubmitting ? "Se trimite..." : "Trimite solicitarea"}
                <ArrowUpRight aria-hidden="true" size={20} strokeWidth={1.8} />
              </button>
              <p className="max-w-[35rem] font-hybi text-sm leading-relaxed text-white/50 md:text-base">
                Prin trimiterea formularului confirmi că ai luat la cunoștință{" "}
                <Link href="/politica-de-confidentialitate" className="text-white/75 underline underline-offset-4 transition-colors hover:text-white">
                  Politica de confidențialitate
                </Link>.
              </p>
            </div>
            {status && <p role="status" className="font-hybi text-sm text-white/70">{status}</p>}
          </form>
        </section>
      </div>
    </main>
  );
}




