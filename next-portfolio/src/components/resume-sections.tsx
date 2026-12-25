import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Check, ChevronLeft, ChevronRight, Copy, Download, ExternalLink, Mail, MapPin, Phone, X } from "lucide-react";
import { coursework, education, internships, leadership, profile, projects, skills, type Project } from "@/content/resume";
import { ProjectPreview, projectColors } from "./project-preview";

const panel = "min-w-0 border border-slate-700/80 bg-[#0a101b] p-4 sm:p-5 shadow-[3px_3px_0_#000]";
const label = "font-retro text-[9px] leading-5 uppercase tracking-wide";
const title = "text-lg sm:text-xl font-bold leading-snug text-white";

function ResumeDownload() {
  return (
    <a href={profile.resume} download className="inline-flex items-center gap-2 bg-yellow-400 px-3 py-2.5 font-retro text-[9px] uppercase text-black shadow-[3px_3px_0_#000] hover:bg-yellow-300">
      <Download size={16} aria-hidden /> Download résumé
    </a>
  );
}

function ContactLinks() {
  const [copied, setCopied] = useState("");
  const fields = [
    { name: "Email", value: profile.email, href: "mailto:" + profile.email, Icon: Mail },
    { name: "Phone", value: profile.phone, href: "tel:+6" + profile.phone, Icon: Phone },
    { name: "GitHub", value: profile.github.replace("https://", ""), href: profile.github, Icon: ExternalLink },
    { name: "LinkedIn", value: profile.linkedin.replace("https://www.", ""), href: profile.linkedin, Icon: ExternalLink },
  ];

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      // Allow manual copying in browsers that restrict clipboard access.
      window.prompt("Copy this contact detail", value);
    }
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {fields.map(({ name, value, href, Icon }) => (
        <div key={name} className="flex items-center gap-2 border border-slate-700 bg-slate-950/70 px-3 py-2.5 hover:border-sky-400">
          <a className="min-w-0 flex-1 text-slate-100 hover:text-sky-300" href={href}
            target={href.startsWith("https:") ? "_blank" : undefined} rel="noreferrer">
            <span className={label + " flex items-center gap-2 text-sky-300"}><Icon size={14} aria-hidden /> {name}</span>
            <span className="text-sm [overflow-wrap:anywhere]">{value}</span>
          </a>
          {!href.startsWith("https:") && (
            <button type="button" onClick={() => copy(value)} aria-label={copied === value ? "Copied" : "Copy " + name}
              className="shrink-0 p-1.5 text-slate-400 hover:text-white">
              {copied === value ? <Check size={17} className="text-emerald-400" /> : <Copy size={17} />}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

function About() {
  return (
    <>
      <div className={panel + " flex flex-col items-center gap-5 sm:flex-row"}>
        <Image src="/amirul-fariz.jpg" width={240} height={320} alt={profile.name}
          className="w-28 shrink-0 border-2 border-red-400 shadow-[4px_4px_0_#7f1d1d]" />
        <div className="space-y-2 text-center sm:text-left">
          <p className={label + " text-red-400"}>Player 01 · Jackal</p>
          <h4 className="text-2xl font-bold leading-tight text-white sm:text-3xl">{profile.name}</h4>
          <p className="text-sky-300">{profile.title}</p>
          <p className="flex items-center justify-center gap-1.5 text-sm sm:justify-start"><MapPin size={15} /> {profile.location}</p>
          <ResumeDownload />
        </div>
      </div>
      {profile.summary.map(text => <p key={text}>{text}</p>)}
      <ContactLinks />
    </>
  );
}

function Education({ onCourse }: { onCourse: () => void }) {
  return (
    <>
      <div>
        <h4 className={title}>Universiti Teknologi MARA (UiTM)</h4>
        <p className="text-blue-300">Tapah, Perak</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {education.map(({ degree, period, cgpa }) => (
          <article key={degree} className={panel + " flex flex-col gap-3 border-t-2 border-t-blue-400"}>
            <p className={label + " text-blue-300"}>{period}</p>
            <h5 className="flex-1 text-lg font-semibold leading-snug text-white">{degree}</h5>
            <p className={label + " text-yellow-300"}>CGPA {cgpa}</p>
          </article>
        ))}
      </div>
      <h4 className={label + " text-blue-300"}>Relevant coursework</h4>
      <div className="flex flex-wrap gap-2">
        {coursework.map(subject => (
          <motion.button key={subject} type="button" whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}
            onClick={onCourse} className="border border-sky-800 bg-sky-950/50 px-3 py-1.5 text-left text-sm text-sky-100 hover:border-sky-400">
            {subject}
          </motion.button>
        ))}
      </div>
    </>
  );
}

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 list-[square] space-y-2 pl-4 marker:text-slate-500">
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}

function Experience() {
  return (
    <>
      {internships.map(job => (
        <article key={job.organization} className={panel + " border-l-[3px] border-l-emerald-400"}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h4 className={title}>{job.organization}</h4>
            <p className={label + " text-emerald-300"}>{job.period}</p>
          </div>
          <p className="font-medium text-emerald-200">Software Developer Intern · {job.location}</p>
          <Highlights items={job.highlights} />
        </article>
      ))}
      <h4 className={label + " text-yellow-300"}>Leadership activities</h4>
      <article className={panel + " border-l-[3px] border-l-yellow-400"}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h5 className={title}>{leadership.name}</h5>
          <p className={label + " text-yellow-300"}>{leadership.period}</p>
        </div>
        <p className="font-medium text-yellow-100">{leadership.role} · {leadership.location}</p>
        <Highlights items={leadership.highlights} />
      </article>
    </>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map(item => (
        <li key={item} className="border border-slate-700 bg-slate-900 px-2 py-1 text-[13px] font-medium leading-5 text-sky-100">{item}</li>
      ))}
    </ul>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { url: project.href, text: project.linkLabel ?? "Live demo" },
    { url: project.github, text: "GitHub" },
  ];
  return links.map(({ url, text }) => url && (
    <a key={url} href={url} target="_blank" rel="noreferrer" aria-label={text + " · " + project.title}
      className="relative z-10 inline-flex items-center gap-1 rounded border border-current bg-[#090e19] px-2 py-1 text-xs font-semibold hover:text-white">
      {text} <ExternalLink size={12} aria-hidden />
    </a>
  ));
}

function ProjectDetails({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [imageIndex, setImageIndex] = useState(0);
  const count = project.screenshots.length;

  useEffect(() => {
    dialog.current?.showModal();
  }, []);

  return (
    <dialog ref={dialog} onClose={onClose} aria-labelledby="project-title"
      onClick={event => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto max-h-[90dvh] w-[min(42rem,92vw)] max-w-none overflow-y-auto overscroll-contain rounded-lg border-2 border-current bg-[#0a101b] p-0 backdrop:bg-black/75 backdrop:backdrop-blur-sm"
      style={{ color: projectColors[project.id] }}>
      <div className="space-y-4 p-4 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h4 id="project-title" className={title}>{project.title}</h4>
            <p className="mt-1 text-sm font-medium">{project.subtitle}</p>
          </div>
          <button type="button" aria-label="Close project details" onClick={() => dialog.current?.close()}
            className="shrink-0 rounded border border-slate-600 p-2 hover:border-current">
            <X size={18} />
          </button>
        </div>
        <ProjectPreview project={project} index={imageIndex} expanded />
        {count > 1 && (
          <div className="flex items-center justify-center gap-4">
            <button type="button" aria-label="Previous screenshot" className="p-2"
              onClick={() => setImageIndex((imageIndex + count - 1) % count)}><ChevronLeft /></button>
            <span className={label} aria-live="polite">{imageIndex + 1} / {count}</span>
            <button type="button" aria-label="Next screenshot" className="p-2"
              onClick={() => setImageIndex((imageIndex + 1) % count)}><ChevronRight /></button>
          </div>
        )}
        <div className="text-slate-200"><Highlights items={project.highlights} /></div>
        <Tags items={project.stack} />
        <div className="flex flex-wrap gap-2 empty:hidden"><ProjectLinks project={project} /></div>
      </div>
    </dialog>
  );
}

function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  return (
    <div>
      <div className="grid gap-3 p-1 md:grid-cols-2">
        {projects.map((project, index) => (
          <article key={project.id} className="project-card" style={{ color: projectColors[project.id] }}>
            <div className="flex h-full flex-col overflow-hidden rounded-md bg-[#0d1320]">
              <ProjectPreview project={project} />
              <span className="absolute left-3 top-3 bg-black/75 px-2 py-1 font-retro text-[8px] leading-4">STAGE 0{index + 1}</span>
              <div className="flex flex-1 flex-col px-3 py-2.5">
                <h4 className="text-lg font-bold leading-6 text-white">{project.shortTitle ?? project.title}</h4>
                <p className="mb-2 flex-1 text-[13px] leading-5 text-slate-300">{project.subtitle}</p>
                <div className="project-actions">
                  <div className="flex flex-wrap gap-1">
                    {project.stack.slice(0, 2).map(tech => (
                      <span key={tech} className="rounded-sm border border-slate-700 bg-slate-900 px-1.5 py-0.5 text-[11px] text-slate-200">{tech}</span>
                    ))}
                  </div>
                  <button type="button" aria-haspopup="dialog" aria-label={"View details for " + project.title}
                    onClick={() => setSelected(project)} className="project-open">
                    View details <ChevronRight size={14} strokeWidth={3} aria-hidden />
                  </button>
                  <div className="project-links flex flex-wrap gap-1 empty:hidden"><ProjectLinks project={project} /></div>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      {selected && <ProjectDetails project={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}

function Skills() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {skills.map(({ group, items }) => (
        <article key={group} className={panel + " last:sm:col-span-2"}>
          <h4 className={label + " mb-2.5 text-purple-300"}>{group}</h4>
          <Tags items={items} />
        </article>
      ))}
    </div>
  );
}

function Contact() {
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className={title}>{profile.name}</h4>
        <ResumeDownload />
      </div>
      <ContactLinks />
      <address className="flex items-start gap-2 text-sm not-italic"><MapPin className="mt-0.5 shrink-0 text-pink-300" size={16} />{profile.location}</address>
      <form className="space-y-3 border-2 border-black bg-[#fdf6e2] p-4 text-slate-900 sm:p-5"
        onSubmit={event => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const subject = encodeURIComponent("Portfolio message from " + data.get("name"));
          const body = encodeURIComponent(data.get("message") + "\n\n" + data.get("name") + "\n" + data.get("email"));
          window.location.href = "mailto:" + profile.email + "?subject=" + subject + "&body=" + body;
        }}>
        <h4 className={label + " text-pink-800"}>Write a letter</h4>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block text-sm font-semibold">Your name
            <input className="mt-1 block w-full border-2 border-black bg-white p-2 text-base font-normal" name="name" autoComplete="name" required />
          </label>
          <label className="block text-sm font-semibold">Your email
            <input className="mt-1 block w-full border-2 border-black bg-white p-2 text-base font-normal" name="email" type="email" autoComplete="email" required />
          </label>
        </div>
        <label className="block text-sm font-semibold">Message
          <textarea className="mt-1 block w-full border-2 border-black bg-white p-2 text-base font-normal" name="message" rows={3} required />
        </label>
        <div className="flex flex-wrap items-center gap-3">
          <button className="bg-pink-800 px-4 py-3 font-retro text-[9px] uppercase text-white hover:bg-pink-700" type="submit">Open email draft</button>
          <p className="text-sm">Review and send in your email app.</p>
        </div>
      </form>
    </>
  );
}

export function ResumeSection({ section, onCourse }: { section: string; onCourse: () => void }) {
  return (
    <div className="select-text space-y-4 pb-1 pr-1 font-sans text-[15px] leading-relaxed text-slate-300 [overflow-wrap:anywhere]">
      {section === "profile" && <About />}
      {section === "education" && <Education onCourse={onCourse} />}
      {section === "experience" && <Experience />}
      {section === "projects" && <Projects />}
      {section === "skills" && <Skills />}
      {section === "contact" && <Contact />}
    </div>
  );
}
