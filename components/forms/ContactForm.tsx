"use client";

import { useState } from "react";
import { InputField, TextareaField } from "@/components/forms/Field";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticTarget } from "@/components/motion/MagneticTarget";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    
    // Simulate network request
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  if (status === "success") {
    return (
      <Reveal>
        <div className="flex flex-col gap-4 py-12">
          <p className="font-mono text-sm text-[#8FE8FF] uppercase tracking-widest">
            Message transmitted.
          </p>
          <p className="text-[#AEB6BE]">
            I will review the details and get back to you securely.
          </p>
          <MagneticTarget>
            <button 
              onClick={() => setStatus("idle")}
              className="mt-8 self-start inline-flex h-11 items-center rounded-full border border-white/15 bg-white/[0.04] px-6 font-mono text-xs uppercase tracking-widest text-[#F4F1E8] transition duration-300 ease-in-out hover:bg-white/[0.08] hover:border-white/30"
            >
              Send Another
            </button>
          </MagneticTarget>
        </div>
      </Reveal>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-10">
      <Reveal delay={0.1}>
        <InputField 
          id="name" 
          label="Identity / Alias" 
          type="text" 
          placeholder="John Doe" 
          required 
        />
      </Reveal>

      <Reveal delay={0.2}>
        <InputField 
          id="email" 
          label="Return Address" 
          type="email" 
          placeholder="john@example.com" 
          required 
        />
      </Reveal>

      <Reveal delay={0.3}>
        <TextareaField 
          id="message" 
          label="Transmission Details" 
          placeholder="Describe your inquiry, project, or objective..." 
          required 
        />
      </Reveal>

      <Reveal delay={0.4}>
        <MagneticTarget>
          <button 
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex h-12 mt-4 items-center justify-center w-full md:w-auto min-w-[200px] rounded-full border border-white/90 bg-white/90 px-8 font-mono text-sm uppercase tracking-widest text-[#030405] transition duration-300 ease-in-out hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {status === "submitting" ? "Encrypting..." : "Initialize Contact"}
          </button>
        </MagneticTarget>
      </Reveal>
    </form>
  );
}
