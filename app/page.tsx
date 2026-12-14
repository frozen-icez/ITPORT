"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, CheckCircle2,
  Cloud, Code2, Download, ExternalLink, Github, Globe2, Layers3, Linkedin,
  Mail, Menu, Network, Server, ShieldCheck, Workflow, X, Database,
  MonitorCog, Building2, Cable, Headset, Laptop, MapPin, Send, Wrench
} from "lucide-react";

const nav = [
  ["About", "#about"], ["Expertise", "#expertise"], ["Projects", "#projects"],
  ["Leadership", "#leadership"], ["Learning", "#learning"], ["Contact", "#contact"]
];

const skillGroups = [
  { icon: Server, title: "Servers & Systems", desc: "Managing the core platforms that keep business services available.", items: ["Dell Servers", "VMware ESXi", "Windows Server", "Active Directory", "DNS & DHCP", "Microsoft 365"] },
  { icon: Network, title: "Network Engineering", desc: "Connecting users, sites and services through secure, structured networks.", items: ["MikroTik", "Aruba Switching & Wi-Fi", "Routing & Switching", "Layer 2 / Layer 3", "VLAN & Multi-VLAN", "Structured Cabling", "EnGenius Cloud"] },
  { icon: ShieldCheck, title: "Security & Protection", desc: "Applying network and endpoint controls to protect business environments.", items: ["FortiGate Firewall", "Sophos Endpoint", "Firewall Policies", "Network Segmentation", "Secure Remote Access"] },
  { icon: Database, title: "Storage, Backup & Monitoring", desc: "Supporting data protection, centralized storage and infrastructure visibility.", items: ["Synology NAS", "Veeam Backup", "Grafana", "Prometheus", "Centralized Storage", "Infrastructure Monitoring"] },
  { icon: Cloud, title: "Cloud & Hybrid Infrastructure", desc: "Building on an on-premises foundation while developing cloud capability.", items: ["AWS S3 Fundamentals", "Microsoft Azure — Learning", "Hybrid IT Concepts", "Cloud-Managed Wi-Fi"] },
  { icon: Building2, title: "Enterprise & Business Systems", desc: "Integrating technology platforms that support day-to-day operations.", items: ["OPERA PMS", "POS Systems", "IPTV / MATV / CATV", "PABX / IPBX", "Keycard Access", "CCTV & Surveillance", "Parking Barrier Systems"] },
  { icon: Workflow, title: "IT Service & Project Delivery", desc: "Coordinating people, suppliers and delivery from planning to handover.", items: ["IT Ticketing", "Microsoft Planner", "Microsoft Project", "Vendor Coordination", "Project Coordination", "End-User Support"] },
  { icon: Code2, title: "Digital Solutions", desc: "Understanding and developing web-based tools for business workflows.", items: ["Website Development", "Online Booking", "Card Payment Integration", "Microsoft Forms", "Meeting Room Booking"] }
];

const projects = [
  { no: "01", title: "Enterprise Network Infrastructure", category: "NETWORK ENGINEERING", image: "/projects/network.svg", summary: "Structured and managed network environments connecting users, departments and business services.", role: "Infrastructure planning, network implementation and vendor coordination.", tech: ["MikroTik", "Aruba", "FortiGate", "VLAN", "EnGenius Cloud"] },
  { no: "02", title: "Server Virtualization & Systems", category: "SYSTEMS & VIRTUALIZATION", image: "/projects/servers.svg", summary: "Server platforms supporting business applications, identity services, backup and operational continuity.", role: "Server infrastructure coordination, systems administration and deployment oversight.", tech: ["Dell", "VMware ESXi", "Windows Server", "Active Directory", "Veeam"] },
  { no: "03", title: "Centralized Monitoring", category: "MONITORING & OPERATIONS", image: "/projects/monitoring.svg", summary: "Central visibility into network and infrastructure health through monitoring dashboards.", role: "Monitoring platform setup, metric integration and dashboard configuration.", tech: ["Prometheus", "Grafana", "MikroTik"] },
  { no: "04", title: "Multi-Branch Connectivity & Storage", category: "HYBRID CONNECTIVITY", image: "/projects/branch.svg", summary: "Connecting branch environments to centrally managed resources and shared storage.", role: "Network coordination, access integration and centralized administration planning.", tech: ["VPN", "Synology NAS", "Active Directory", "Routing"] },
  { no: "05", title: "Physical Security & ELV Systems", category: "INTEGRATED SYSTEMS", image: "/projects/security.svg", summary: "Coordinating connected security and building technology systems across business premises.", role: "System integration coordination, contractor management and infrastructure readiness.", tech: ["CCTV", "NVR", "Access Control", "PoE", "Structured Cabling"] },
  { no: "06", title: "Digital Business & Booking Solutions", category: "DIGITAL TRANSFORMATION", image: "/projects/digital.svg", summary: "Web-based business tools and online booking workflows designed to improve customer and staff experience.", role: "Solution planning, website development and system integration.", tech: ["Web Development", "Online Booking", "Payment Integration", "Microsoft Forms"] }
];

const leadership = [
  ["Project planning & coordination", "Organizing infrastructure activities, timelines, priorities and delivery requirements."],
  ["Technical team coordination", "Aligning internal IT teams and technical resources around project objectives."],
  ["Vendor & contractor management", "Coordinating external suppliers, contractors, installation activities and technical handovers."],
  ["Implementation oversight", "Following deployments through testing, issue resolution, documentation and operational handover."],
  ["Business-focused communication", "Translating technical requirements into clear updates and practical outcomes for stakeholders."]
];

function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <div className="mb-11"><div className="section-kicker">{eyebrow}</div><h2 className="section-title">{title}</h2><p className="section-lead">{text}</p></div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<number | null>(null);

  return (
    <main className="overflow-hidden">
      <header className="fixed top-0 z-50 w-full border-b border-white/[.07] bg-[#09111f]/85 backdrop-blur-xl">
        <div className="container flex h-[72px] items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-blue-400/30 bg-blue-500/10 text-blue-300"><Network size={19}/></div>
            <div><div className="text-sm font-bold tracking-wide text-white">IT INFRASTRUCTURE</div><div className="text-[10px] tracking-[.2em] text-slate-500">ENGINEER PORTFOLIO</div></div>
          </a>
          <nav className="desktop-nav flex items-center gap-7">{nav.map(([label, href]) => <a className="nav-link" href={href} key={label}>{label}</a>)}</nav>
          <a href="#contact" className="hidden rounded-lg border border-blue-400/35 px-4 py-2 text-xs font-semibold text-blue-200 transition hover:bg-blue-500/10 sm:inline-flex">Let&apos;s connect <ArrowUpRight size={14}/></a>
          <button aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)} className="rounded-lg border border-white/10 p-2 text-slate-200 md:hidden">{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
        </div>
        {menuOpen && <nav className="border-t border-white/10 bg-[#0b1729] px-5 py-4 md:hidden">{nav.map(([label, href]) => <a onClick={() => setMenuOpen(false)} className="block py-3 text-sm text-slate-300" href={href} key={label}>{label}</a>)}</nav>}
      </header>

      <section id="home" className="relative grid-bg flex min-h-[760px] items-center pb-20 pt-32 md:min-h-[820px]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,rgba(46,104,210,.19),transparent_42%),radial-gradient(ellipse_at_15%_80%,rgba(34,211,238,.07),transparent_35%)]"/>
        <div className="container relative grid items-center gap-14 lg:grid-cols-[1.15fr_.85fr]">
          <motion.div initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.65}}>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[.07] px-3 py-2 text-xs text-blue-200"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_#55d6e8]"/> IT INFRASTRUCTURE & SYSTEMS ENGINEER</div>
            <h1 className="max-w-3xl text-[42px] font-bold leading-[1.08] tracking-[-.055em] text-white sm:text-6xl lg:text-[68px]">Building, connecting & managing <span className="text-gradient">enterprise IT infrastructure.</span></h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400">I work across enterprise networks, server systems, security and business technology — leading infrastructure projects and coordinating teams, contractors and vendors to deliver reliable IT environments.</p>
            <div className="mt-9 flex flex-wrap gap-3"><a className="btn-primary" href="#projects">Explore projects <ArrowUpRight size={16}/></a><a className="btn-secondary" href="#about">About my work <ArrowDown size={15}/></a></div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs text-slate-500"><span className="flex items-center gap-2"><BriefcaseBusiness size={14} className="text-blue-300"/> Project leadership</span><span className="flex items-center gap-2"><Network size={14} className="text-blue-300"/> Enterprise networking</span><span className="flex items-center gap-2"><Cloud size={14} className="text-blue-300"/> Hybrid cloud direction</span></div>
          </motion.div>
          <motion.div initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.15}} className="relative mx-auto w-full max-w-[470px]">
            <div className="absolute -inset-8 rounded-full bg-blue-500/10 blur-3xl"/>
            <div className="glass relative rounded-2xl p-5 shadow-2xl shadow-black/30">
              <div className="mb-5 flex items-center justify-between"><div className="flex items-center gap-2 text-xs text-slate-300"><span className="h-2 w-2 rounded-full bg-emerald-400"/> INFRASTRUCTURE OVERVIEW</div><span className="text-[10px] tracking-widest text-slate-500">SYSTEM MAP / 01</span></div>
              <div className="rounded-xl border border-white/10 bg-[#0a1424] p-4">
                <div className="mx-auto flex max-w-[190px] flex-col items-center rounded-lg border border-blue-400/30 bg-blue-500/10 p-3"><Globe2 className="mb-2 text-blue-300" size={22}/><span className="text-xs font-semibold text-white">Business Services</span><span className="mt-1 text-[10px] text-slate-500">Users · Applications · Data</span></div>
                <div className="mx-auto h-7 w-px bg-gradient-to-b from-blue-400 to-cyan-300"/>
                <div className="mx-auto flex max-w-[220px] items-center justify-center gap-2 rounded-lg border border-cyan-300/25 bg-cyan-300/[.07] p-3"><ShieldCheck className="text-cyan-300" size={18}/><span className="text-xs font-semibold text-slate-200">Secure Network Core</span></div>
                <div className="mx-auto h-7 w-px bg-slate-600"/>
                <div className="grid grid-cols-3 gap-2">
                  {[{I:Network,t:"Network"},{I:Server,t:"Servers"},{I:Cloud,t:"Cloud"}].map(({I,t})=><div key={t} className="flex flex-col items-center rounded-lg border border-white/10 bg-white/[.025] p-3"><I size={19} className="mb-2 text-blue-300"/><span className="text-[11px] text-slate-300">{t}</span></div>)}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="rounded-lg border border-white/10 p-3"><div className="mb-1 text-[10px] text-slate-500">OPERATIONS</div><div className="text-xs text-slate-200">Monitor & protect</div></div>
                  <div className="rounded-lg border border-white/10 p-3"><div className="mb-1 text-[10px] text-slate-500">CONTINUITY</div><div className="text-xs text-slate-200">Backup & recover</div></div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">{[["01","Connect"],["02","Secure"],["03","Operate"]].map(([n,t])=><div className="rounded-lg bg-white/[.035] p-3" key={n}><div className="text-lg font-semibold text-blue-300">{n}</div><div className="mt-1 text-[10px] uppercase tracking-wider text-slate-500">{t}</div></div>)}</div>
            </div>
            <div className="absolute -right-3 top-20 hidden rounded-xl border border-cyan-300/20 bg-[#10243a] px-4 py-3 shadow-xl sm:block"><div className="text-[10px] text-slate-500">APPROACH</div><div className="mt-1 text-xs font-semibold text-cyan-200">Business-first IT</div></div>
            <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-blue-300/20 bg-[#10243a] px-4 py-3 shadow-xl sm:block"><div className="text-[10px] text-slate-500">FOCUS</div><div className="mt-1 text-xs font-semibold text-blue-200">Reliable infrastructure</div></div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-blue-400/30 to-transparent"/>
      </section>

      <section id="about" className="section">
        <div className="container grid gap-14 lg:grid-cols-[.85fr_1.15fr]">
          <div><SectionHeading eyebrow="About me" title="Technology that works for the business." text="A broad infrastructure perspective, supported by hands-on technical understanding and project delivery experience."/><div className="glass rounded-xl p-5"><div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white"><MapPin size={16} className="text-blue-300"/> Professional focus</div><p className="text-sm leading-7 text-slate-400">Corporate and enterprise IT environments, where dependable systems, secure connectivity and coordinated delivery matter.</p></div></div>
          <div className="space-y-5 pt-1 text-[15px] leading-8 text-slate-400"><p>I am an <strong className="font-semibold text-slate-100">IT Infrastructure & Systems Engineer</strong> with broad exposure to enterprise networking, server infrastructure, virtualization, security, storage, Microsoft technologies and integrated business systems.</p><p>My work spans the infrastructure behind business operations: connecting locations, supporting users and applications, managing core systems, and coordinating the technology services that organizations rely on.</p><p>Alongside technical responsibilities, I lead IT infrastructure projects and coordinate internal teams, contractors and vendors. I focus on clear requirements, practical implementation, service continuity and effective handover.</p><p>I am also developing my cloud knowledge, building on an on-premises foundation with the goal of working confidently across <strong className="font-semibold text-slate-100">hybrid infrastructure environments</strong>.</p><div className="grid grid-cols-2 gap-3 pt-3"><div className="rounded-xl border border-white/10 bg-white/[.025] p-4"><Layers3 className="mb-3 text-blue-300" size={20}/><div className="text-sm font-semibold text-white">Broad systems view</div><div className="mt-1 text-xs leading-5 text-slate-500">Infrastructure, applications and operations</div></div><div className="rounded-xl border border-white/10 bg-white/[.025] p-4"><Workflow className="mb-3 text-cyan-300" size={20}/><div className="text-sm font-semibold text-white">Project leadership</div><div className="mt-1 text-xs leading-5 text-slate-500">Teams, contractors and vendors</div></div></div></div>
        </div>
      </section>

      <section id="expertise" className="section border-y border-white/[.05] bg-[#0c1728]">
        <div className="container"><SectionHeading eyebrow="Technical expertise" title="A connected view of enterprise IT." text="Capabilities grouped by the outcomes they support, so technical and non-technical readers can quickly understand the scope."/>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{skillGroups.map((g,i)=><motion.div key={g.title} initial={{opacity:0,y:15}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.04}} className="glass card-hover rounded-xl p-5"><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-300"><g.icon size={20}/></div><h3 className="text-[15px] font-semibold text-white">{g.title}</h3><p className="mt-2 min-h-[66px] text-xs leading-6 text-slate-500">{g.desc}</p><div className="mt-4 flex flex-wrap gap-2">{g.items.map(item=><span key={item} className="skill-pill">{item}</span>)}</div></motion.div>)}</div>
        </div>
      </section>

      <section id="projects" className="section">
        <div className="container"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><SectionHeading eyebrow="Selected work" title="Projects & infrastructure solutions." text="A selection of project areas that demonstrate infrastructure breadth, system integration and delivery coordination."/></div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{projects.map((p,i)=><motion.button type="button" onClick={()=>setActiveProject(i)} key={p.no} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.05}} className="glass card-hover group overflow-hidden rounded-xl text-left"><div className="project-visual aspect-[16/10]"><Image src={p.image} alt={p.title+" project illustration"} fill className="object-cover transition duration-500 group-hover:scale-[1.035]"/></div><div className="p-5"><div className="flex items-center justify-between"><span className="text-[10px] font-bold tracking-[.15em] text-blue-300">{p.category}</span><span className="text-xs text-slate-600">{p.no}</span></div><h3 className="mt-3 text-lg font-semibold text-white">{p.title}</h3><p className="mt-2 min-h-[72px] text-sm leading-6 text-slate-400">{p.summary}</p><div className="mt-4 flex flex-wrap gap-2">{p.tech.slice(0,3).map(t=><span key={t} className="rounded-md bg-white/[.05] px-2 py-1 text-[10px] text-slate-400">{t}</span>)}</div><div className="mt-5 flex items-center gap-2 text-xs font-semibold text-blue-300">View project overview <ArrowUpRight size={14}/></div></div></motion.button>)}</div>
          <p className="mt-6 text-xs leading-6 text-slate-600">Project summaries are editable examples based on the areas of experience described. Add project-specific dates, scope, photographs and verified outcomes before publishing.</p>
        </div>
      </section>

      <section id="leadership" className="section border-y border-white/[.05] bg-[#0c1728]">
        <div className="container grid gap-12 lg:grid-cols-[.9fr_1.1fr]">
          <div><SectionHeading eyebrow="Project leadership" title="Coordinating people, technology and delivery." text="Infrastructure projects need more than technical configuration. They need planning, communication and coordinated execution."/><div className="rounded-xl border border-blue-400/20 bg-blue-500/[.06] p-5"><BriefcaseBusiness className="mb-3 text-blue-300" size={22}/><div className="text-sm font-semibold text-white">Project delivery approach</div><p className="mt-2 text-sm leading-7 text-slate-400">Understand the business requirement, align the technical resources, coordinate implementation, validate the result and support a clear handover.</p></div></div>
          <div className="space-y-0">{leadership.map(([title,desc],i)=><div className="relative flex gap-5 pb-8" key={title}><div className="relative flex w-4 shrink-0 justify-center"><span className="z-10 mt-1.5 h-3 w-3 rounded-full border-2 border-blue-300 bg-[#0c1728]"/>{i!==leadership.length-1&&<span className="timeline-line"/>}</div><div><h3 className="text-sm font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-7 text-slate-400">{desc}</p></div></div>)}</div>
        </div>
      </section>

      <section id="learning" className="section">
        <div className="container"><SectionHeading eyebrow="Continuous development" title="Building toward hybrid infrastructure." text="Strengthening cloud and networking knowledge while continuing to build on enterprise systems and on-premises infrastructure experience."/>
          <div className="grid gap-4 md:grid-cols-3"><div className="glass rounded-xl p-6"><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-300"><Cloud size={21}/></div><div className="text-xs font-bold tracking-wider text-blue-300">CLOUD PLATFORM</div><h3 className="mt-2 text-lg font-semibold text-white">Microsoft Azure</h3><p className="mt-2 text-sm leading-6 text-slate-400">Currently developing Azure knowledge, with an interest in cloud administration, identity, networking and hybrid services.</p><span className="mt-5 inline-flex rounded-full border border-amber-300/20 bg-amber-300/[.07] px-3 py-1 text-[11px] text-amber-200">Currently learning</span></div>
            <div className="glass rounded-xl p-6"><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-300"><Network size={21}/></div><div className="text-xs font-bold tracking-wider text-cyan-300">NETWORKING</div><h3 className="mt-2 text-lg font-semibold text-white">Cisco Networking</h3><p className="mt-2 text-sm leading-6 text-slate-400">Developing networking knowledge and preparing toward professional certification.</p><span className="mt-5 inline-flex rounded-full border border-amber-300/20 bg-amber-300/[.07] px-3 py-1 text-[11px] text-amber-200">In progress</span></div>
            <div className="glass rounded-xl p-6"><div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/10 text-violet-300"><Layers3 size={21}/></div><div className="text-xs font-bold tracking-wider text-violet-300">CAREER DIRECTION</div><h3 className="mt-2 text-lg font-semibold text-white">Hybrid Infrastructure</h3><p className="mt-2 text-sm leading-6 text-slate-400">Bringing on-premises servers, enterprise networking, security and cloud services together.</p><span className="mt-5 inline-flex rounded-full border border-blue-300/20 bg-blue-300/[.07] px-3 py-1 text-[11px] text-blue-200">Professional focus</span></div></div>
        </div>
      </section>

      <section id="contact" className="section border-t border-white/[.05] bg-[#0c1728]">
        <div className="container"><div className="glass relative overflow-hidden rounded-2xl p-8 md:p-12"><div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl"/><div className="relative max-w-2xl"><div className="section-kicker">Contact</div><h2 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-5xl">Let&apos;s connect and build better IT environments.</h2><p className="mt-5 text-sm leading-7 text-slate-400">Open to professional connections, infrastructure discussions and opportunities related to enterprise systems, networking and hybrid infrastructure.</p><div className="mt-8 flex flex-wrap gap-3"><a href="mailto:your.email@example.com" className="btn-primary"><Mail size={16}/> Email me <ArrowUpRight size={15}/></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" className="btn-secondary"><Linkedin size={16}/> LinkedIn</a></div><p className="mt-5 text-xs text-slate-600">Replace the sample email and LinkedIn destination with your professional contact details.</p></div></div></div>
      </section>

      <footer className="border-t border-white/[.06] py-7"><div className="container flex flex-col justify-between gap-3 text-xs text-slate-600 sm:flex-row"><span>© {new Date().getFullYear()} IT Infrastructure & Systems Engineer. All rights reserved.</span><span>Enterprise Infrastructure · Systems · Network · Hybrid Cloud</span></div></footer>

      {activeProject !== null && <div role="dialog" aria-modal="true" aria-label={projects[activeProject].title} className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" onClick={()=>setActiveProject(null)}><div className="glass max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl" onClick={e=>e.stopPropagation()}><div className="relative aspect-[16/8]"><Image src={projects[activeProject].image} alt={projects[activeProject].title} fill className="object-cover"/></div><div className="p-6 md:p-8"><div className="flex items-center justify-between"><span className="text-[10px] font-bold tracking-widest text-blue-300">{projects[activeProject].category}</span><button onClick={()=>setActiveProject(null)} aria-label="Close project details" className="rounded-lg border border-white/10 p-2 text-slate-300"><X size={17}/></button></div><h3 className="mt-3 text-2xl font-bold text-white">{projects[activeProject].title}</h3><p className="mt-4 text-sm leading-7 text-slate-400">{projects[activeProject].summary}</p><div className="mt-6"><div className="text-xs font-bold uppercase tracking-wider text-slate-300">Role & contribution</div><p className="mt-2 text-sm leading-7 text-slate-400">{projects[activeProject].role}</p></div><div className="mt-6"><div className="text-xs font-bold uppercase tracking-wider text-slate-300">Technologies</div><div className="mt-3 flex flex-wrap gap-2">{projects[activeProject].tech.map(t=><span className="skill-pill" key={t}>{t}</span>)}</div></div><p className="mt-6 border-t border-white/10 pt-4 text-xs leading-6 text-slate-600">Add verified project scope, your exact responsibilities, project dates and measurable outcomes before publishing this case study.</p></div></div></div>}
    </main>
  );
}
