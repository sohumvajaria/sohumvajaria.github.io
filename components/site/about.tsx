import { BlurFade } from "@/components/ui/blur-fade";
import { toolkit } from "@/lib/data";
import { SectionHead, Tag } from "./section";

const highlights = [
  { label: "SNCURS", text: "Presented my diamond heat spreader model." },
  { label: "Bowman-Brockman Endowment", text: "Funded to build a low-cost 3D ultrasound imager." },
  { label: "NCSSM R Comp", text: "Accepted to Research in Computational Science." },
];

export function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl px-6 py-20">
      <SectionHead n="01" label="About" title="I build instruments and test them against known values." />
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
        <BlurFade inView delay={0.05} className="space-y-5 text-[17px] leading-relaxed text-muted-foreground">
          <p>
            I&apos;m a junior at the <span className="text-foreground">North Carolina School of Science and Mathematics</span>,
            and I plan to study electrical engineering with a biomedical focus.
          </p>
          <p>
            I have two research projects going. For a self-directed study at Kara Labs, I wrote a finite difference
            model of diamond in copper heat spreaders and presented it at SNCURS. For my Bowman-Brockman grant, I am
            building a low-cost 3D ultrasound imager, and the head of a Duke ultrasound lab reviewed the design.
          </p>
          <p>
            Both follow one habit: I build the measurement setup first and check it against a known value before I trust
            its output. I did the same with my soldering gantry, which I validated over 30 end-to-end runs.
          </p>
          <p>Outside research, I build hardware and ship software, and all of it is listed below.</p>
        </BlurFade>
        <BlurFade inView delay={0.15} className="grid gap-4">
          {highlights.map((h) => (
            <div key={h.label} className="rounded-2xl border border-border bg-card p-5">
              <div className="font-serif text-xl">{h.label}</div>
              <div className="mt-1 text-sm text-muted-foreground">{h.text}</div>
            </div>
          ))}
        </BlurFade>
      </div>
      <BlurFade inView delay={0.1} className="mt-12 space-y-4 rounded-2xl border border-border bg-card p-6">
        {Object.entries(toolkit).map(([group, items]) => (
          <div key={group} className="flex flex-wrap items-baseline gap-3">
            <span className="w-20 font-mono text-xs tracking-wider text-sage uppercase">{group}</span>
            <div className="flex flex-wrap gap-2">
              {items.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </div>
        ))}
      </BlurFade>
    </section>
  );
}
