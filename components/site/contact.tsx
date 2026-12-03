"use client";

import { useState } from "react";
import { BlurFade } from "@/components/ui/blur-fade";
import { SolidButton } from "@/components/ui/solid-button";
import { EMAIL, GITHUB } from "@/lib/data";

export function Contact() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 pt-24 pb-16 text-center">
      <BlurFade inView>
        <div className="mb-3 font-mono text-xs tracking-[0.18em] text-sage uppercase">05 · Contact</div>
        <h2 className="font-serif text-5xl leading-[1.05] font-light tracking-tight sm:text-7xl">
          Interested in my work? <em className="text-sage">Get in touch.</em>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-muted-foreground">
          I&apos;m open to research positions, internships, and hard engineering problems. Email is the best way to
          reach me.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <SolidButton onClick={copy}>
            <span className="text-sm">{copied ? "Copied" : EMAIL}</span>
          </SolidButton>
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener"
            className="rounded-full border border-border bg-card px-6 py-3 text-sm transition hover:-translate-y-0.5"
          >
            GitHub
          </a>
        </div>
      </BlurFade>
    </section>
  );
}
