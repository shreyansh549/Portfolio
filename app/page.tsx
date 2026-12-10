import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

const h2 = "font-display text-3xl font-bold tracking-tight md:text-4xl";

export default function Home() {
  const socials = [
    { label: "GitHub", href: profile.github },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "Resume", href: profile.resume },
  ].filter((s) => s.href);

  return (
    <>
      {/* Hero: a signage board, a nod to the hoarding module and civic work */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-12 md:pt-20">
        <div className="relative rounded-sm bg-sign p-8 text-sign-ink md:p-14">
          {["left-3 top-3", "right-3 top-3", "bottom-3 left-3", "bottom-3 right-3"].map((p) => (
            <span key={p} aria-hidden className={`absolute size-2 rounded-full bg-sign-ink/70 ${p}`} />
          ))}
          <h1 className="max-w-3xl font-display text-4xl font-bold leading-[1.02] tracking-tight md:text-7xl">
            I build the software that cities run on.
          </h1>
          <p className="mt-6 max-w-xl text-lg">
            I'm {profile.name}, a {profile.role.toLowerCase()} at {profile.company}. I ship e-governance platforms for
            municipal corporations and state governments with React, Node.js and PostgreSQL.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="rounded-sm bg-sign-ink px-5 py-3 font-medium text-sign">See my work</a>
            <a href="#contact" className="rounded-sm border-2 border-sign-ink px-5 py-3 font-medium">Get in touch</a>
          </div>
        </div>
        <div aria-hidden className="mx-12 flex justify-between">
          <span className="h-8 w-3 bg-line" /><span className="h-8 w-3 bg-line" />
        </div>

        <dl className="mt-10 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
          {projects.map((p) => (
            <div key={p.slug}>
              <dt className="font-display font-semibold">{p.client.split(",")[0]}</dt>
              <dd className="text-sm text-muted">{p.role}, {p.period}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="work" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className={h2}>Work I've shipped</h2>
        <p className="mt-2 max-w-xl text-muted">Three live government platforms, built with client teams, backend engineers and QA.</p>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {projects.map((p) => (
            <article key={p.slug} className="grid gap-4 py-8 md:grid-cols-[220px_1fr] md:gap-10">
              <div className="text-sm">
                <p className="font-medium">{p.client}</p>
                <p className="text-muted">{p.period}</p>
                <p className="text-muted">{p.role}</p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 max-w-2xl text-muted">{p.summary}</p>
                <ul className="mt-4 max-w-2xl list-disc space-y-1.5 pl-5">
                  {p.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-sm border border-line bg-surface px-2.5 py-1 text-sm">{s}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className={h2}>Skills</h2>
        <dl className="mt-10 divide-y divide-line border-y border-line">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-2 py-5 md:grid-cols-[220px_1fr] md:gap-10">
              <dt className="font-display font-semibold">{s.group}</dt>
              <dd className="text-muted">{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="about" className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_320px]">
        <div>
          <h2 className={h2}>About</h2>
          <div className="mt-6 max-w-prose space-y-4 text-lg leading-relaxed">
            {profile.bio.map((b) => <p key={b}>{b}</p>)}
          </div>
        </div>
        <div className="space-y-5 self-start rounded-sm border border-line bg-surface p-6 text-sm">
          <div>
            <p className="font-display font-semibold">{profile.company}, Software Engineer – Associate</p>
            <p className="text-muted">July 2023 – present, Kolkata</p>
          </div>
          <div>
            <p className="font-display font-semibold">Vellore Institute of Technology</p>
            <p className="text-muted">B.Tech, Electronics and Communication Engineering. CGPA 9/10. 2019 – 2023</p>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-5 pb-24 pt-16">
        <h2 className={h2}>Let's talk</h2>
        <p className="mt-2 max-w-xl text-muted">Open to full stack and frontend roles, and to interesting projects.</p>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <a href={`mailto:${profile.email}`} className="rounded-sm bg-ink px-5 py-3 font-medium text-bg">Email {profile.email}</a>
          {socials.map((s) => (
            <a key={s.label} href={s.href} className="underline underline-offset-4 hover:text-muted">{s.label}</a>
          ))}
        </div>
      </section>
    </>
  );
}
