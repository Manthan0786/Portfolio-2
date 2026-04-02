import { motion, useReducedMotion } from "framer-motion";
import { FullBleedSection } from "./components/FullBleedSection";
import { HeroName } from "./components/HeroName";
import { Reveal } from "./components/Reveal";
import { SectionTitle } from "./components/SectionTitle";
import {
  heroContainerFor,
  heroItemFor,
  staggerContainerFor,
  staggerItemFor,
} from "./motion/variants";
import { education, jobs, projects, stackGroups } from "./content";

const brutal =
  "border-[3px] border-ink bg-card shadow-[6px_6px_0_0_var(--color-ink)]" as const;
const chipBase =
  "inline-flex items-center border-[3px] border-ink font-display text-xs uppercase tracking-[0.12em] shadow-[3px_3px_0_0_var(--color-ink)]" as const;

function HeroFloatingName() {
  const reduced = useReducedMotion() === true;
  const hoverPrimary = reduced ? undefined : { y: -3, x: -3, boxShadow: "8px 8px 0 0 #0d0d0d" };
  const hoverGhost = reduced ? undefined : { y: -3, x: -3, boxShadow: "6px 6px 0 0 #0d0d0d" };
  const tapBtn = reduced ? {} : { scale: 0.98 };

  return (
    <motion.div
      className="space-y-4"
      variants={heroContainerFor(reduced)}
      initial="hidden"
      animate="visible"
    >
      <motion.div
        variants={heroItemFor(reduced)}
        className="flex flex-wrap items-center gap-2"
      >
        <span className={`${chipBase} bg-ink px-4 py-2 text-lime`}>Software&nbsp;Developer</span>
        <span className={`${chipBase} bg-sky px-3 py-2 text-ink`}>Kitchener · ON</span>
      </motion.div>

      <motion.div variants={heroItemFor(reduced)} className="min-h-[1.2em]">
        <HeroName baseDelay={reduced ? 0 : 0.38} />
      </motion.div>

      <motion.div variants={heroItemFor(reduced)} className="mt-2 flex max-w-[640px] flex-col gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { t: "React · TypeScript", bg: "bg-mint" },
            { t: "Go · Node", bg: "bg-pink" },
            { t: "APIs · Product", bg: "bg-sky" },
          ].map(({ t, bg }) => (
            <motion.span
              key={t}
              className={`${chipBase} ${bg} px-3 py-2 text-[0.7rem] text-ink md:text-xs`}
              whileHover={reduced ? undefined : { y: -2, x: -2 }}
              whileTap={tapBtn}
            >
              {t}
            </motion.span>
          ))}
        </div>
        <div className="border-[3px] border-ink bg-card p-4 shadow-[6px_6px_0_0_var(--color-ink)]">
          <p className="m-0 font-display text-[0.7rem] uppercase leading-relaxed tracking-[0.2em] text-ink md:text-xs">
            Ship&nbsp;systems people rely on
            <span className="mx-2 text-accent">·</span>
            Tests &amp; pipelines included
            <span className="mx-2 text-violet-deep">·</span>
            Calm in prod
          </p>
        </div>
      </motion.div>

      <motion.div
        variants={heroItemFor(reduced)}
        className="flex flex-wrap gap-3 pt-2"
      >
        <motion.a
          href="#experience"
          className="inline-flex border-[3px] border-ink bg-accent px-5 py-3 font-bold text-white no-underline shadow-[6px_6px_0_0_var(--color-ink)]"
          whileHover={hoverPrimary}
          whileTap={tapBtn}
        >
          View experience
        </motion.a>
        <motion.a
          href="#contact"
          className="inline-flex border-[3px] border-ink bg-violet px-5 py-3 font-bold text-ink no-underline shadow-[4px_4px_0_0_var(--color-ink)] transition-colors hover:bg-violet-deep hover:text-card"
          whileHover={hoverGhost}
          whileTap={tapBtn}
        >
          Get in touch
        </motion.a>
      </motion.div>

      <motion.div variants={heroItemFor(reduced)} className="flex flex-wrap gap-2 pt-4">
        {[
          { label: "⚡ EdTech", color: "bg-lime" },
          { label: "🧪 Quality", color: "bg-pink" },
          { label: "🚀 Azure · CI", color: "bg-sky" },
        ].map(({ label, color }) => (
          <motion.span
            key={label}
            className={`border-[3px] border-ink ${color} px-3 py-2 text-xs font-bold uppercase tracking-wide text-ink shadow-[3px_3px_0_0_var(--color-ink)]`}
            whileHover={reduced ? undefined : { y: -2, x: -1, rotate: 0.8 }}
            whileTap={tapBtn}
          >
            {label}
          </motion.span>
        ))}
      </motion.div>

      <motion.div variants={heroItemFor(reduced)} className="pt-10 text-center md:text-left">
        <motion.span
          className="inline-flex flex-col items-center gap-1 font-display text-[0.65rem] uppercase tracking-[0.35em] text-ink opacity-80"
          animate={reduced ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        >
          <span>Scroll</span>
          <span className="text-lg leading-none">↓</span>
        </motion.span>
      </motion.div>
    </motion.div>
  );
}

function HeroBackdrop() {
  const reduced = useReducedMotion() === true;
  const loop = { repeat: Infinity, ease: "easeInOut" as const };

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <motion.div
        className="hero-mesh absolute inset-0"
        animate={reduced ? undefined : { opacity: [0.92, 1, 0.92] }}
        transition={{ duration: 14, ...loop }}
      />
      <div className="hero-grid absolute inset-0" />
      <motion.div
        className="hero-stripes absolute inset-0 opacity-70"
        animate={reduced ? undefined : { x: [0, 18, 0], y: [0, -10, 0] }}
        transition={{ duration: 22, ...loop }}
      />
      <motion.div
        className="absolute -left-[8%] top-[12%] h-40 w-40 rotate-12 border-[3px] border-ink bg-lime shadow-[6px_6px_0_0_var(--color-ink)] md:h-52 md:w-52"
        animate={
          reduced
            ? undefined
            : {
                y: [0, -18, 6, 0],
                x: [0, 10, -6, 0],
                rotate: [12, 18, 8, 12],
                scale: [1, 1.04, 0.98, 1],
              }
        }
        transition={{ duration: 7, ...loop }}
      />
      <motion.div
        className="absolute -right-[5%] top-[8%] h-28 w-48 -rotate-6 border-[3px] border-ink bg-pink shadow-[5px_5px_0_0_var(--color-ink)] md:h-36 md:w-64"
        animate={
          reduced
            ? undefined
            : {
                y: [0, 16, -10, 0],
                x: [0, -14, 12, 0],
                rotate: [-6, -11, -2, -6],
              }
        }
        transition={{ duration: 6.2, ...loop, delay: 0.2 }}
      />
      <motion.div
        className="absolute bottom-[18%] right-[12%] h-32 w-32 rotate-[22deg] border-[3px] border-ink bg-sky shadow-[5px_5px_0_0_var(--color-ink)] md:right-[18%]"
        animate={
          reduced
            ? undefined
            : {
                rotate: [22, 32, 16, 22],
                x: [0, -12, 14, 0],
                y: [0, 14, -8, 0],
                scale: [1, 1.07, 0.95, 1],
              }
        }
        transition={{ duration: 8.5, ...loop, delay: 0.4 }}
      />
      <motion.div
        className="absolute bottom-[10%] left-[8%] hidden h-24 w-56 -rotate-3 border-[3px] border-ink bg-violet md:block"
        style={{ boxShadow: "4px 4px 0 0 var(--color-ink)" }}
        animate={
          reduced
            ? undefined
            : {
                y: [0, -14, 12, 0],
                rotate: [-3, 2, -7, -3],
                x: [0, 8, -6, 0],
              }
        }
        transition={{ duration: 7.5, ...loop, delay: 0.35 }}
      />
      <motion.div
        className="absolute right-[6%] top-[38%] size-4 border-[3px] border-ink bg-amber md:size-5"
        animate={
          reduced
            ? undefined
            : {
                scale: [1, 1.22, 0.92, 1],
                rotate: [0, -25, 12, 0],
                y: [0, -20, 10, 0],
              }
        }
        transition={{ duration: 4.5, ...loop }}
      />
      <motion.div
        className="absolute left-[22%] top-[48%] size-3 border-2 border-ink bg-mint md:size-4"
        animate={
          reduced
            ? undefined
            : {
                scale: [1, 1.2, 1],
                y: [0, -14, 8, 0],
                x: [0, 12, -8, 0],
              }
        }
        transition={{ duration: 5, ...loop, delay: 0.45 }}
      />
      <motion.div
        className="absolute left-[12%] top-[28%] hidden size-6 border-[3px] border-ink bg-card shadow-[3px_3px_0_0_var(--color-ink)] sm:block"
        animate={
          reduced ? undefined : { y: [0, 20, -14, 0], x: [0, 16, -10, 0], rotate: [0, 15, -8, 0] }
        }
        transition={{ duration: 9, ...loop, delay: 0.6 }}
      />
      <motion.div
        className="absolute right-[20%] top-[52%] size-5 border-[3px] border-ink bg-accent opacity-90"
        animate={
          reduced
            ? undefined
            : {
                scale: [1, 1.12, 0.95, 1],
                rotate: [0, -18, 14, 0],
                y: [0, -12, 10, 0],
              }
        }
        transition={{ duration: 6.8, ...loop, delay: 0.2 }}
      />
    </div>
  );
}

function Grain() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100] mix-blend-multiply opacity-[0.07]"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23)'/%3E%3C/svg%3E")`,
      }}
      aria-hidden
    />
  );
}

const sectionShell = "mx-auto max-w-[1100px] px-4 md:px-7" as const;

const pillAccentPairs = [
  ["bg-lime", "text-ink"],
  ["bg-pink", "text-ink"],
  ["bg-sky", "text-ink"],
  ["bg-violet", "text-ink"],
  ["bg-mint", "text-ink"],
  ["bg-amber", "text-ink"],
] as const;

function pillClass(i: number) {
  const [bg, text] = pillAccentPairs[i % pillAccentPairs.length];
  return `${bg} ${text} border-2 border-ink shadow-[2px_2px_0_0_var(--color-ink)]`;
}

export default function App() {
  const reduced = useReducedMotion() === true;

  return (
    <>
      <Grain />
      <main className="overflow-x-hidden">
        {/* Hero — full bleed, layered background, styled type only */}
        <section className="relative min-h-[88vh] overflow-hidden border-b-[3px] border-ink">
          <HeroBackdrop />
          <div className={`relative z-10 ${sectionShell} flex min-h-[88vh] items-center pb-20 pt-16 md:pb-24 md:pt-20`}>
            <HeroFloatingName />
          </div>
        </section>

        {/* About */}
        <FullBleedSection
          id="about"
          className="bg-[linear-gradient(180deg,var(--color-bg)_0%,rgb(255_183_213/0.12)_45%,var(--color-bg)_100%)] py-12 md:py-16"
        >
          <SectionTitle accent="pink">ABOUT_ME</SectionTitle>
          <Reveal spring>
            <motion.article
              className={`${brutal} max-w-3xl border-l-[10px] border-l-violet-deep p-6`}
              initial="rest"
              whileHover={reduced ? undefined : "hover"}
              whileTap={reduced ? undefined : "tap"}
              variants={{
                rest: { x: 0, y: 0, boxShadow: "6px 6px 0 0 #0d0d0d" },
                hover: {
                  x: -3,
                  y: -3,
                  boxShadow: "9px 9px 0 0 #0d0d0d",
                  transition: { type: "spring", stiffness: 400, damping: 26 },
                },
                tap: { scale: 0.996 },
              }}
            >
              <h3 className="mb-3 font-display text-sm uppercase tracking-wider">
                <span className="mr-1">📋</span> Profile
              </h3>
              <p className="m-0 text-lg leading-relaxed">
                Software Developer with experience in cross-functional teams, translating business needs
                into technical design and reliable APIs. I care about unit testing, CI/CD, and keeping
                production healthy.
              </p>
            </motion.article>
          </Reveal>
        </FullBleedSection>

        {/* Work I'm proud of */}
        <FullBleedSection
          id="proud"
          className="bg-[linear-gradient(135deg,rgb(200_255_0/0.15)_0%,var(--color-bg)_40%,rgb(125_211_252/0.12)_100%)] py-12 md:py-16"
        >
          <SectionTitle accent="lime">WORK_I'M_PROUD_OF</SectionTitle>
          <Reveal>
            <div className={`${brutal} mb-6 border-t-[8px] border-t-accent p-6`}>
              <p className="mb-6 max-w-[70ch] text-lg">
                I&apos;m a builder who thrives in early-stage, ambiguous environments. I like owning problems
                end-to-end—going from a vague idea to something real that people actually use. Speed,
                judgment, and quality all matter.
              </p>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="border-[3px] border-ink bg-sky/40 p-4 shadow-[3px_3px_0_0_var(--color-ink)]">
                  <h4 className="mb-2 font-display text-sm uppercase">
                    <span className="mr-1">💡</span> Core Principle
                  </h4>
                  <blockquote className="m-0 text-base italic">
                    &quot;With AI, we can not just get work done, but also make it{" "}
                    <strong>testable and observable</strong>. That combination is magical.&quot;
                  </blockquote>
                </div>
                <div className="border-[3px] border-ink bg-pink/35 p-4 shadow-[3px_3px_0_0_var(--color-ink)]">
                  <h4 className="mb-2 font-display text-sm uppercase">
                    <span className="mr-1">🎯</span> What Drives Me
                  </h4>
                  <p className="m-0 text-base">
                    End-to-end ownership • Early-stage ambiguity • Tools that enable ecosystems •{" "}
                    <strong>Developer experience</strong> over hype
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
          <motion.div
            className="grid gap-6 sm:grid-cols-2"
            variants={staggerContainerFor(reduced)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.08, margin: "0px 0px -60px 0px" }}
          >
            {projects.map((p, i) => (
              <motion.article
                key={p.title}
                variants={staggerItemFor(reduced)}
                className={`grid grid-cols-[auto_1fr] gap-3 border-[3px] border-ink bg-card p-6 shadow-[4px_4px_0_0_var(--color-ink)] ${
                  i % 2 === 0 ? "border-t-[8px] border-t-mint-deep" : "border-t-[8px] border-t-pink-deep"
                }`}
                whileHover={
                  reduced
                    ? undefined
                    : { y: -3, x: -3, boxShadow: "8px 8px 0 0 #0d0d0d", transition: { type: "spring", stiffness: 400, damping: 26 } }
                }
                whileTap={reduced ? undefined : { scale: 0.995 }}
              >
                <div
                  className={`flex size-14 items-center justify-center border-[3px] border-ink text-2xl shadow-[4px_4px_0_0_var(--color-ink)] ${
                    i % 3 === 0 ? "bg-lime" : i % 3 === 1 ? "bg-amber" : "bg-sky"
                  }`}
                  aria-hidden
                >
                  {p.icon}
                </div>
                <div className="min-w-0">
                  <h3 className="mb-0.5 font-display text-sm uppercase leading-tight tracking-wide">{p.title}</h3>
                  <p className="mb-2 text-sm font-semibold text-accent">{p.meta}</p>
                  <p className="mb-2 text-sm">{p.desc}</p>
                  <ul className="flex flex-wrap gap-1.5 p-0">
                    {p.tags.map((t, ti) => (
                      <li
                        key={t}
                        className={`list-none px-2 py-0.5 text-[0.72rem] font-bold uppercase tracking-wider ${pillClass(ti)}`}
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </FullBleedSection>

        {/* Experience */}
        <FullBleedSection
          id="experience"
          className="bg-[linear-gradient(180deg,rgb(167_139_250/0.12)_0%,var(--color-bg)_50%)] py-12 md:py-16"
        >
          <SectionTitle accent="violet">WORK_EXPERIENCE</SectionTitle>
          <motion.div
            className="flex flex-col gap-6"
            variants={staggerContainerFor(reduced)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.06, margin: "0px 0px -40px 0px" }}
          >
            {jobs.map((job, i) => (
              <motion.article
                key={job.company}
                variants={staggerItemFor(reduced)}
                className={`${brutal} p-6 ${
                  i % 2 === 0 ? "border-l-[10px] border-l-amber-deep" : "border-l-[10px] border-l-sky-deep"
                }`}
                whileHover={
                  reduced
                    ? undefined
                    : { y: -3, x: -3, boxShadow: "9px 9px 0 0 #0d0d0d", transition: { type: "spring", stiffness: 400, damping: 26 } }
                }
                whileTap={reduced ? undefined : { scale: 0.996 }}
              >
                  <header className="mb-4 border-b-[3px] border-ink pb-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                      <div className="min-w-0">
                        <h3 className="m-0 font-display text-xl uppercase leading-tight">
                          {job.company}
                        </h3>
                        <p className="mb-0 mt-1.5 font-bold leading-snug">{job.role}</p>
                      </div>
                      <div className="mt-0.5 flex shrink-0 flex-col gap-0.5 self-end text-right text-sm sm:mt-0 sm:items-end">
                        <p className="m-0 font-semibold tabular-nums tracking-tight text-ink">
                          {job.period}
                        </p>
                        <p className="m-0 font-medium text-ink/85">{job.location}</p>
                      </div>
                    </div>
                  </header>
                  <ul className="m-0 list-disc pl-5 marker:text-violet-deep">
                    {job.bullets.map((b, bi) => (
                      <li key={`${job.company}-${bi}`} className="mb-2 pl-1">
                        {b}
                      </li>
                    ))}
                  </ul>
              </motion.article>
            ))}
          </motion.div>
        </FullBleedSection>

        {/* Stack */}
        <FullBleedSection
          id="stack"
          className="bg-[linear-gradient(90deg,var(--color-bg)_0%,rgb(110_231_183/0.14)_50%,var(--color-bg)_100%)] py-12 md:py-16"
        >
          <SectionTitle accent="sky">TECH_STACK</SectionTitle>
          <Reveal>
            <div className={`${brutal} grid gap-6 border-b-[6px] border-b-pink p-6 sm:grid-cols-2`}>
              {stackGroups.map((g, gi) => (
                <div key={g.heading}>
                  <h3 className="mb-2 font-display text-sm uppercase tracking-wider">{g.heading}</h3>
                  <ul className="flex flex-wrap gap-1.5 p-0">
                    {g.items.map((item, ii) => (
                      <li
                        key={item}
                        className={`list-none px-2.5 py-1.5 text-sm font-semibold ${pillClass(gi + ii + 1)}`}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </FullBleedSection>

        {/* Education — end of page journey */}
        <FullBleedSection
          id="education"
          className="bg-[linear-gradient(180deg,rgb(252_211_77/0.14)_0%,var(--color-bg)_55%)] py-12 md:py-16"
        >
          <SectionTitle accent="amber">EDUCATION</SectionTitle>
          <Reveal>
            <article className={`${brutal} border-l-[10px] border-l-amber-deep p-6`}>
              <ul className="list-none p-0">
                {education.map((e) => (
                  <li
                    key={e.title}
                    className="border-b-2 border-dashed border-ink py-4 last:border-b-0"
                  >
                    <strong className="block text-base">{e.title}</strong>
                    <span className="text-sm opacity-90">{e.meta}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </FullBleedSection>

        {/* Open to — after visitors have seen the rest of the site */}
        <FullBleedSection
          id="open-to"
          className="bg-[linear-gradient(135deg,rgb(110_231_183/0.16)_0%,var(--color-bg)_55%,rgb(200_255_0/0.12)_100%)] py-12 md:py-16"
        >
          <SectionTitle accent="mint">WHAT_I'M_OPEN_TO</SectionTitle>
          <Reveal>
            <div
              className={`${brutal} border-t-[8px] border-t-mint-deep p-6 md:p-8`}
            >
              <p className="mb-5 max-w-[62ch] text-base font-medium leading-relaxed md:text-lg">
                If you&apos;ve skimmed the work above — here&apos;s how I&apos;d like to collaborate next.
                I&apos;m actively looking for teams that ship thoughtfully and treat tests, observability,
                and developer experience as part of the product.
              </p>
              <ul className="mb-6 flex list-none flex-wrap gap-2 p-0">
                {[
                  "Full-time software roles",
                  "React · TypeScript · Go stacks",
                  "Product-minded eng culture",
                ].map((t, i) => (
                  <li
                    key={t}
                    className={`border-[3px] border-ink px-3 py-2 text-xs font-display uppercase tracking-wider ${pillClass(i)}`}
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <p className="m-0 flex flex-wrap items-center gap-3 text-sm font-semibold">
                <span className="font-display uppercase tracking-wider text-ink opacity-80">
                  ✨ Open to opportunities
                </span>
                <span className="hidden text-ink opacity-40 sm:inline">·</span>
                <span>📍 Kitchener, ON</span>
              </p>
              <a
                href="#contact"
                className="mt-6 inline-flex border-[3px] border-ink bg-ink px-5 py-3 font-bold text-lime no-underline shadow-[5px_5px_0_0_var(--color-ink)] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-violet-deep hover:text-card"
              >
                Say hello →
              </a>
            </div>
          </Reveal>
        </FullBleedSection>

        {/* Contact */}
        <FullBleedSection
          id="contact"
          className="bg-[linear-gradient(180deg,var(--color-bg)_0%,rgb(252_211_77/0.18)_100%)] pb-16 pt-12 md:pb-24 md:pt-16"
          borderBottom={false}
        >
          <SectionTitle accent="accent">GET_IN_TOUCH</SectionTitle>
          <div className="grid gap-6 md:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <div className={`${brutal} border-b-[8px] border-b-sky-deep p-6`}>
                <p className="mb-4 font-display text-lg uppercase tracking-wide">
                  Let&apos;s build something reliable and fast.
                </p>
                <ul className="list-none space-y-2.5 p-0">
                  <li>
                    <a href="mailto:manthanbhardwaj4337@gmail.com" className="font-semibold break-all">
                      manthanbhardwaj4337@gmail.com
                    </a>
                  </li>
                  <li>
                    <a href="tel:+18253430786" className="font-semibold">
                      +1 (825) 343-0786
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.linkedin.com/in/manthan-bhardwaj"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold"
                    >
                      LinkedIn → manthan-bhardwaj
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://github.com/Manthan0786"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold"
                    >
                      GitHub → Manthan0786
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <footer
                className="flex flex-col justify-center gap-3 border-[3px] border-ink bg-gradient-to-br from-ink via-violet-deep to-pink-deep p-6 text-card shadow-[6px_6px_0_0_var(--color-ink)]"
              >
                <p className="m-0">© 2026 Manthan Bhardwaj · Kitchener, ON</p>
                <p className="m-0 text-sm opacity-90">
                  Neo-brutalist craft inspired by{" "}
                  <a
                    href="https://singhinusa.dev"
                    className="text-lime no-underline hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    singhinusa.dev
                  </a>
                  . React, Vite, Tailwind CSS &amp; Framer Motion.
                </p>
              </footer>
            </Reveal>
          </div>
        </FullBleedSection>
      </main>
    </>
  );
}
