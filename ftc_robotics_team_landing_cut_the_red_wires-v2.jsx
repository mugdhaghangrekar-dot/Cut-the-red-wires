import React, { useState } from "react";

export default function CutTheRedWiresLanding() {
  const [isContactOpen, setContactOpen] = useState(false);
  const [isAboutOpen, setAboutOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-800">
      {/* Header / Nav */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          {/* Logo + Team Name */}
          <a href="/" className="flex items-center gap-3 group" aria-label="Cut the Red Wires home">
            {/* Placeholder Logo */}
            <span className="inline-flex items-center justify-center h-10 w-10 rounded-xl bg-red-600 text-white shadow-sm ring-1 ring-red-700/30">
              <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                <path d="M4 7c0-1.657 1.343-3 3-3s3 1.343 3 3-1.343 3-3 3S4 8.657 4 7Zm0 10c0-1.657 1.343-3 3-3s3 1.343 3 3-1.343 3-3 3-3-1.343-3-3Zm16-5H9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                <path d="M14 4l-5 6m5 10l-5-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            </span>
            <div className="leading-tight">
              <div className="font-bold text-lg tracking-tight">Cut the Red Wires</div>
              <div className="text-xs text-slate-500">FTC Robotics Team</div>
            </div>
          </a>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="/stem" className="text-sm font-medium text-slate-700 hover:text-slate-900">Learn</a>
            <button onClick={() => setContactOpen(true)} className="text-sm font-medium text-slate-700 hover:text-slate-900">Contact</button>
            <button onClick={() => setAboutOpen(true)} className="text-sm font-medium text-slate-700 hover:text-slate-900">About Us</button>
            <a href="#donate" className="inline-flex items-center text-sm font-semibold px-3 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 shadow">Donate</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative isolate">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Building, Coding, <span className="text-red-600">Competing</span>.
            </h1>
            <p className="mt-4 text-slate-600 text-lg">
              We are <span className="font-semibold">Cut the Red Wires</span>, an FTC (FIRST Tech Challenge) team. We design, build, and program competitive robots while growing as engineers, leaders, and change‑makers.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#learn" className="px-5 py-3 rounded-xl bg-slate-900 text-white font-semibold hover:bg-slate-800">Explore the robot</a>
              <a href="#donate" className="px-5 py-3 rounded-xl border border-slate-300 font-semibold hover:bg-slate-100">Support our season</a>
              <a
                href="https://www.firstinspires.org/robotics/ftc"
                target="_blank"
                rel="noreferrer noopener"
                className="px-5 py-3 rounded-xl border border-red-200 text-red-700 font-semibold hover:bg-red-50"
              >
                What is FTC?
              </a>
            </div>
          </div>

          {/* Hero Visual Placeholder */}
          <div className="relative">
            <div className="aspect-[4/3] w-full rounded-2xl border border-slate-200 bg-white shadow-sm grid place-items-center p-6">
              <div className="text-center">
                <div className="text-sm uppercase tracking-widest text-slate-400">Robot Render / Photo</div>
                <div className="mt-2 text-slate-500">Replace this box with an awesome photo of your robot or a short highlight reel.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Learn Section */}
      <section id="learn" className="mx-auto max-w-6xl px-4 py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Robot Design",
              body: "From CAD to chassis: see how we prototype, iterate, and balance speed with stability.",
              href: "/team#robot-design"
            },
            {
              title: "Software & Autonomy",
              body: "Java, Road Runner, AprilTags, vision pipelines — our code powers precision.",
              href: "/team#software"
            },
            {
              title: "Outreach & Impact",
              body: "STEM workshops, demos, and mentoring — how we share robotics with our community.",
              href: "/team#impact"
            }
          ].map((card) => (
            <a key={card.title} href={card.href} className="group block rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold text-slate-900">{card.title}</h3>
                <span className="text-slate-300 group-hover:text-red-500 transition-colors">→</span>
              </div>
              <p className="mt-2 text-slate-600">{card.body}</p>
              <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-red-700">Learn more <span>→</span></div>
            </a>
          ))}
        </div>
      </section>

      {/* Donate Section */}
      <section id="donate" className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900">Fuel our next breakthrough</h2>
            <p className="mt-3 text-slate-600">Donations help us purchase parts, travel to competitions, and host STEM outreach events. Every contribution powers learning and innovation.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="/donate" className="px-5 py-3 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700">Donate now</a>
              <a href="/sponsor" className="px-5 py-3 rounded-xl border border-slate-300 font-semibold hover:bg-slate-100">Sponsorships</a>
            </div>
          </div>
          <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-red-50 to-slate-50 border border-slate-200 grid place-items-center">
            <div className="text-center p-6">
              <div className="text-sm uppercase tracking-widest text-slate-400">Sponsor Logos</div>
              <div className="mt-2 text-slate-500">Showcase sponsor logos or thank‑you reel here.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} Cut the Red Wires — FTC Robotics Team</p>
          <div className="flex items-center gap-4 text-sm">
            <a href="https://16461.org/" target="_blank" rel="noreferrer noopener" className="text-slate-600 hover:text-slate-900">Inspiration: Team 16461</a>
            <a href="https://www.firstinspires.org/robotics/ftc" target="_blank" rel="noreferrer noopener" className="text-slate-600 hover:text-slate-900">FTC</a>
          </div>
        </div>
      </footer>

      {/* CONTACT MODAL */}
      {isContactOpen && (
        <Modal onClose={() => setContactOpen(false)} title="Contact Us">
          <form className="grid gap-3" onSubmit={(e) => e.preventDefault()}>
            <label className="grid gap-1">
              <span className="text-sm font-medium">Your name</span>
              <input type="text" className="rounded-lg border border-slate-300 px-3 py-2" placeholder="Alex Robotics" required/>
            </label>
            <label className="grid gap-1">
              <span className="text-sm font-medium">Email</span>
              <input type="email" className="rounded-lg border border-slate-300 px-3 py-2" placeholder="you@example.com" required/>
            </label>
            <label className="grid gap-1">
              <span className="text-sm font-medium">Message</span>
              <textarea className="rounded-lg border border-slate-300 px-3 py-2" rows={4} placeholder="We'd love to learn more about your robot!" required/>
            </label>
            <button type="submit" className="mt-2 inline-flex justify-center rounded-xl bg-slate-900 px-4 py-2 text-white font-semibold hover:bg-slate-800">Send</button>
          </form>
        </Modal>
      )}

      {/* ABOUT MODAL */}
      {isAboutOpen && (
        <Modal onClose={() => setAboutOpen(false)} title="About Us">
          <div className="grid gap-2">
            <a href="/team" className="inline-flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 hover:bg-slate-50">
              <span className="font-semibold">Our Team</span><span className="text-slate-400">→</span>
            </a>
            <a href="/team/impact" className="inline-flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 hover:bg-slate-50">
              <span className="font-semibold">Our Impact</span><span className="text-slate-400">→</span>
            </a>
            <a href="/team/story" className="inline-flex items-center justify-between rounded-lg border border-slate-200 px-4 py-3 hover:bg-slate-50">
              <span className="font-semibold">Our Story</span><span className="text-slate-400">→</span>
            </a>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Modal({ onClose, title, children }) {
  return (
    <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-xl ring-1 ring-slate-200">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <h3 className="text-lg font-bold">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="rounded-lg p-2 hover:bg-slate-100">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-slate-700"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

// --- Stub Pages ---
export function TeamPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold">Our Team</h1>
      <p className="mt-4 text-slate-600">Meet the brilliant minds behind Cut the Red Wires. This page will highlight team members, roles, and achievements.</p>
    </div>
  );
}

export function ImpactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold">Our Impact</h1>
      <p className="mt-4 text-slate-600">Discover how our team contributes to the community, inspires STEM learning, and shares robotics with others.</p>
    </div>
  );
}

export function StoryPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold">Our Story</h1>
      <p className="mt-4 text-slate-600">Learn about the origin of our team, the journey through FTC seasons, and the story behind the name Cut the Red Wires.</p>
    </div>
  );
}

// --- Stub Pages -----------------------------------------------------------
// You can import these into your router (e.g., React Router) or map them in Next.js
// as pages under /team, /team/impact, and /team/story.

export function TeamPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      <HeaderSimple />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Our Team</h1>
        <p className="mt-3 text-slate-600 max-w-2xl">Meet the students, mentors, and supporters who make <span className="font-semibold">Cut the Red Wires</span> possible. Replace the placeholders below with real bios and photos.</p>

        {/* Roster Grid */}
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="aspect-[4/3] rounded-xl bg-slate-100 grid place-items-center">Photo</div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">Student Name {i}</h3>
              <p className="text-sm text-slate-500">Role / Subteam (e.g., Mechanical, Software, Outreach)</p>
              <p className="mt-2 text-slate-600 text-sm">Short bio goes here. Interests, responsibilities, and favorite robot subsystem.</p>
            </div>
          ))}
        </div>

        {/* Mentors */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">Mentors</h2>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3].map((i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="aspect-[4/3] rounded-xl bg-slate-100 grid place-items-center">Photo</div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">Mentor Name {i}</h3>
                <p className="text-sm text-slate-500">Discipline / Focus</p>
                <p className="mt-2 text-slate-600 text-sm">Brief mentor background and how they support the team.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FooterSimple />
    </main>
  );
}

export function ImpactPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      <HeaderSimple />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Our Impact</h1>
        <p className="mt-3 text-slate-600 max-w-2xl">How we advance STEM in our community: workshops, demos, mentoring, and partnerships.</p>

        {/* Metrics / Highlights */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {[
            { kpi: "250+", label: "Students Reached" },
            { kpi: "15", label: "Events Hosted" },
            { kpi: "100%", label: "Team Graduation Rate" }
          ].map((m) => (
            <div key={m.label} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm text-center">
              <div className="text-4xl font-extrabold text-red-600">{m.kpi}</div>
              <div className="mt-1 text-sm uppercase tracking-widest text-slate-500">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Stories / Case Studies */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {[1,2,3,4].map((i) => (
            <article key={i} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">Outreach Story {i}</h3>
              <p className="mt-2 text-slate-600">Describe an event or initiative and its results. Add photos, quotes, and links to media coverage.</p>
              <a href="#" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-red-700">Read more <span>→</span></a>
            </article>
          ))}
        </div>
      </section>
      <FooterSimple />
    </main>
  );
}

export function StoryPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      <HeaderSimple />
      <section className="mx-auto max-w-3xl px-4 py-12">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Our Story</h1>
        <p className="mt-3 text-slate-600">How <span className="font-semibold">Cut the Red Wires</span> began, what the name means, and the milestones along the way.</p>

        <div className="mt-8 space-y-8">
          {/* Timeline items */}
          {[{
            year: "2022",
            title: "Team Founded",
            text: "A small group of friends decided to compete in FTC and started building in a garage."
          },{
            year: "2023",
            title: "First Competition Season",
            text: "We learned fast, iterated faster, and discovered our passion for outreach."
          },{
            year: "2024",
            title: "Community Expansion",
            text: "Hosted workshops and partnered with local schools to introduce robotics to more students."
          }].map((item) => (
            <div key={item.year} className="relative pl-8">
              <div className="absolute left-0 top-1 h-3 w-3 rounded-full bg-red-600" />
              <div className="text-sm uppercase tracking-widest text-slate-500">{item.year}</div>
              <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-slate-600">{item.text}</p>
            </div>
          ))}
        </div>
      </section>
      <FooterSimple />
    </main>
  );
}

// --- Shared lightweight header/footer for stub pages ---
function HeaderSimple() {
  return (
    <header className="bg-white/80 backdrop-blur border-b border-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3" aria-label="Home">
          <span className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-red-600 text-white">
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true"><path d="M4 7a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm0 10a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm16-5H9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><path d="M14 4l-5 6m5 10l-5-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/></svg>
          </span>
          <span className="font-bold">Cut the Red Wires</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="/stem" className="hover:text-slate-900">STEM</a>
          <a href="/team" className="hover:text-slate-900">Team</a>
          <a href="/team/impact" className="hover:text-slate-900">Impact</a>
          <a href="/team/story" className="hover:text-slate-900">Story</a>
          <a href="https://www.firstinspires.org/robotics/ftc" target="_blank" rel="noreferrer noopener" className="text-red-700 hover:text-red-800">FTC</a>
        </nav>
      </div>
    </header>
  );
}

function FooterSimple() {
  return (
    <footer className="border-t border-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-500">© {new Date().getFullYear()} Cut the Red Wires</p>
        <div className="flex items-center gap-4 text-sm">
          <a href="/" className="text-slate-600 hover:text-slate-900">Home</a>
          <a href="/sponsor" className="text-slate-600 hover:text-slate-900">Sponsor</a>
          <a href="https://16461.org/" target="_blank" rel="noreferrer noopener" className="text-slate-600 hover:text-slate-900">Team 16461</a>
        </div>
      </div>
    </footer>
  );
}


export function STEMEducationPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100">
      <HeaderSimple />
      <section className="mx-auto max-w-6xl px-4 py-12 md:py-16 grid md:grid-cols-2 gap-10 items-start">
        {/* Left column: Heading + bullets */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">STEM Education</h1>
          <ul className="mt-8 space-y-4 text-lg">
            {[
              "Hands‑On Robotics Design Experience",
              "Mentorship Opportunities for Students",
              "Community Outreach Programs Available",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-600/20 text-emerald-300">→</span>
                <span className="text-slate-200/90">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <a href="/team/impact" className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-500">
              View All
            </a>
          </div>
        </div>

        {/* Right column: Feature cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* FTC Robotics */}
          <a
            href="https://www.firstinspires.org/robotics/ftc"
            target="_blank"
            rel="noreferrer noopener"
            className="block rounded-3xl bg-emerald-900/30 border border-emerald-700/20 p-6 hover:shadow-md hover:bg-emerald-900/40 transition-shadow"
          >
            <div className="flex items-start gap-4">
              <div className="shrink-0 rounded-2xl bg-emerald-700/30 p-3">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-emerald-300" aria-hidden="true">
                  <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M19.4 15a7.97 7.97 0 0 0 .3-2 7.97 7.97 0 0 0-.3-2l2.1-1.6a.7.7 0 0 0 .2-.9l-2-3.5a.7.7 0 0 0-.9-.3l-2.5 1a8 8 0 0 0-3.4-2l-.4-2.7a.7.7 0 0 0-.7-.6H11a.7.7 0 0 0-.7.6l-.4 2.7a8 8 0 0 0-3.4 2l-2.5-1a.7.7 0 0 0-.9.3l-2 3.5a.7.7 0 0 0 .2.9L3.4 11a7.97 7.97 0 0 0-.3 2c0 .7.1 1.3.3 2l-2.1 1.6a.7.7 0 0 0-.2.9l2 3.5c.2.3.5.4.9.3l2.5-1a8 8 0 0 0 3.4 2l.4 2.7c0 .3.3.6.7.6h4a.7.7 0 0 0 .7-.6l.4-2.7c1.3-.4 2.4-1 3.4-2l2.5 1c.3.1.7 0 .9-.3l2-3.5a.7.7 0 0 0-.2-.9L19.4 15Z" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold">FTC Robotics</h3>
                <p className="mt-2 text-slate-300/90">We offer comprehensive STEM education, fostering innovation and problem‑solving skills for future technology leaders.</p>
              </div>
            </div>
          </a>

          {/* Team Building */}
          <div className="rounded-3xl bg-yellow-900/20 border border-yellow-700/20 p-6">
            <div className="flex items-start gap-4">
              <div className="shrink-0 rounded-2xl bg-yellow-700/20 p-3">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-yellow-300" aria-hidden="true">
                  <path d="M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM6 22v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M2 22v-2a4 4 0 0 1 4-4h.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold">Team Building</h3>
                <p className="mt-2 text-slate-300/90">Engage in interactive workshops, exploring robotics concepts and practical applications. Join STEM Workshops now!</p>
              </div>
            </div>
          </div>

          {/* STEM Workshops */}
          <div className="rounded-3xl bg-slate-900 border border-slate-700 p-6">
            <div className="flex items-start gap-4">
              <div className="shrink-0 rounded-2xl bg-slate-700/40 p-3">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-sky-300" aria-hidden="true">
                  <path d="M12 3v6l4 2-4 2v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold">STEM Workshops</h3>
                <p className="mt-2 text-slate-300/90">Participate in build and code sessions, showcasing your robot's capabilities and strategic thinking.</p>
              </div>
            </div>
          </div>

          {/* Outreach Events */}
          <div className="rounded-3xl bg-rose-900/20 border border-rose-700/20 p-6">
            <div className="flex items-start gap-4">
              <div className="shrink-0 rounded-2xl bg-rose-700/30 p-3">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6 text-rose-300" aria-hidden="true">
                  <path d="M12 2l3 7h7l-5.5 4 2 7-6.5-4.5L5.5 20l2-7L2 9h7l3-7Z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-semibold">Outreach Events</h3>
                <p className="mt-2 text-slate-300/90">Showcase capabilities at community events and inspire future engineers to join FTC Robotics today!</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <FooterSimple />
    </main>
  );
}

