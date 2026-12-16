'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Box, Cloud, Gamepad2, Pause, Play, ShieldCheck, Trophy } from 'lucide-react';
import { Section } from './ui/Section';

type Achievement = {
  title: string;
  label: string;
  summary: string;
  detail: string;
  icon: typeof ShieldCheck;
  image?: string;
  imageAlt?: string;
  href?: string;
  linkLabel?: string;
  secondaryHref?: string;
  secondaryLinkLabel?: string;
  tags: string[];
};

const achievements: Achievement[] = [
  {
    title: 'Advent of Cyber 2026 — Day 15',
    label: 'TryHackMe · Network Traffic Analysis',
    summary: 'Completed “Who Turned Out the Lights?” by investigating the Wareville blackout with Wireshark.',
    detail: 'Analysed PCAPNG captures, filtered HTTP traffic, followed request streams, and identified suspicious authentication and network activity.',
    icon: ShieldCheck,
    image: '/assets/images/advent-of-cyber/day-15.png',
    imageAlt: 'Advent of Cyber Day 15 artwork showing a magnifying glass inspecting a blue ornament',
    href: '/#advent-of-cyber',
    linkLabel: 'Explore cybersecurity labs',
    tags: ['15 / 24 challenges', 'Wireshark', 'PCAP forensics', 'SOC investigations'],
  },
  {
    title: 'SQ2: Box Office',
    label: 'Advent of Cyber 2026 · Cypher Creek SideQuest',
    summary: 'Completed the Box Office file-forensics challenge by uncovering an executable hidden inside an MP4 video.',
    detail: 'Recovered and validated a 64-byte ELF header, reconstructed a Linux x86-64 executable, and solved its terminal puzzle. TryHackMe room completed at 100% for 30 points.',
    icon: ShieldCheck,
    image: '/assets/images/advent-of-cyber/sq2-box-office.png',
    imageAlt: 'Orange and red abstract Box Office side quest artwork',
    href: 'https://github.com/arpitkumar28/Advent-of-Cyber-2026',
    linkLabel: 'View Advent of Cyber repository',
    secondaryHref: 'https://tryhackme.com/room/sq2-box-office-4npjbgdt',
    secondaryLinkLabel: 'Open TryHackMe room',
    tags: ['MP4 forensics', 'ELF recovery', 'Binary analysis', 'Linux'],
  },
  {
    title: 'SQ1: The Unwinnable Game',
    label: 'Advent of Cyber 2026 · Cypher Creek SideQuest',
    summary: 'Completed the five-flag boot-to-root challenge by tracing weaknesses from a web game to root on Linux.',
    detail: 'Practised client-side HMAC analysis, command injection, Linux enumeration, deterministic password recovery, and privilege escalation. Room completed at 100% for 30 points.',
    icon: ShieldCheck,
    image: '/assets/images/advent-of-cyber/sq1-unwinnable-game.png',
    imageAlt: 'Dark game arena artwork with bright orange symbols from SQ1: The Unwinnable Game',
    href: 'https://github.com/arpitkumar28/Advent-of-Cyber-2026',
    linkLabel: 'View Advent of Cyber repository',
    secondaryHref: 'https://tryhackme.com/room/sq1-the-unwinnable-game-se4d',
    secondaryLinkLabel: 'Open TryHackMe room',
    tags: ['5 / 5 flags', 'Web security', 'Command injection', 'Linux privilege escalation'],
  },
  {
    title: 'SQ3: Doctors Orders',
    label: 'Advent of Cyber 2026 · Cypher Creek SideQuest',
    summary: 'Completed the clinic investigation by combining OSINT with a DICOM service foothold and Linux privilege escalation.',
    detail: 'Traced the attacker, analysed Orthanc/DICOM configuration, investigated command injection, and escalated through a vulnerable root backup task. All 3 objectives completed at 100% for 60 points.',
    icon: ShieldCheck,
    image: '/assets/images/advent-of-cyber/sq3-doctors-orders.png',
    imageAlt: 'Medical mug artwork representing the Doctors Orders Cypher Creek side quest',
    href: 'https://github.com/arpitkumar28/Advent-of-Cyber-2026',
    linkLabel: 'View Advent of Cyber repository',
    secondaryHref: 'https://tryhackme.com/room/sq3-doctors-orders-4dtbmvsp',
    secondaryLinkLabel: 'Open TryHackMe room',
    tags: ['OSINT', 'DICOM / Orthanc', 'Command injection', 'Privilege escalation'],
  },
  {
    title: 'SQ4: Hand-Me-Down',
    label: 'Advent of Cyber 2026 · Cypher Creek SideQuest',
    summary: 'Completed a Windows reverse-engineering investigation into a suspicious device-health service.',
    detail: 'Analysed a crash dump, investigated a LocalSystem service and debug workflow, then traced a privilege-escalation path through unsafe process-handle inheritance. Room completed at 100% for 60 points.',
    icon: ShieldCheck,
    image: '/assets/images/advent-of-cyber/sq4-hand-me-down.png',
    imageAlt: 'A dark lantern lit from within, artwork for the Hand-Me-Down side quest',
    href: 'https://github.com/arpitkumar28/Advent-of-Cyber-2026',
    linkLabel: 'View Advent of Cyber repository',
    secondaryHref: 'https://tryhackme.com/room/sq4-hand-me-down-t18',
    secondaryLinkLabel: 'Open TryHackMe room',
    tags: ['Windows reverse engineering', 'Crash dump analysis', 'Handle inheritance', 'SYSTEM'],
  },
  {
    title: 'SQ5: Silent Night',
    label: 'Advent of Cyber 2026 · Cypher Creek SideQuest',
    summary: 'Completed a hard digital-forensics investigation across a Windows memory image and network capture.',
    detail: 'Identified DLL side-loading, reconstructed a hidden token, investigated weak TLS, and decrypted an RC4-protected payload. Room completed at 100% for 120 points.',
    icon: ShieldCheck,
    image: '/assets/images/advent-of-cyber/sq5-silent-night.png',
    imageAlt: 'A pair of red-laced shoes representing the Silent Night side quest',
    href: 'https://github.com/arpitkumar28/Advent-of-Cyber-2026',
    linkLabel: 'View Advent of Cyber repository',
    secondaryHref: 'https://tryhackme.com/room/sq5-silent-night-h2rt6drm',
    secondaryLinkLabel: 'Open TryHackMe room',
    tags: ['Memory forensics', 'DLL side-loading', 'TLS analysis', 'RC4'],
  },
  {
    title: 'SQ6: The Matryoshka',
    label: 'Advent of Cyber 2026 · Cypher Creek SideQuest',
    summary: 'Completed a six-flag, multi-layer investigation across web services, Linux hosts, containers, and Redis.',
    detail: 'Worked through SSTI, FTP path manipulation, unsafe YAML deserialization, restricted-shell escape, internal pivoting, Docker socket exposure, and an unauthenticated Redis service. Room completed at 100% for 90 points.',
    icon: ShieldCheck,
    image: '/assets/images/advent-of-cyber/sq6-matryoshka.png',
    imageAlt: 'Nested green and dark geometric loops representing The Matryoshka side quest',
    href: 'https://github.com/arpitkumar28/Advent-of-Cyber-2026',
    linkLabel: 'View Advent of Cyber repository',
    secondaryHref: 'https://tryhackme.com/room/sq6-the-matryoshka-h34s',
    secondaryLinkLabel: 'Open TryHackMe room',
    tags: ['6 / 6 flags', 'SSTI', 'Container security', 'Linux pivoting'],
  },
  {
    title: 'HTB Season 12 — Aero',
    label: 'Hack The Box · Holo Tier',
    summary: 'Completed all nine seasonal machines across Linux and Windows, from Easy to Insane.',
    detail: 'Dashboard snapshot: rank #525 · 660 points · 9 user solves / 8 system solves.',
    icon: ShieldCheck,
    image: '/assets/images/htb-season-12/season-dashboard.webp',
    imageAlt: 'Hack The Box Season 12 dashboard with Holo tier and leaderboard progress',
    href: '/htb-season-12',
    linkLabel: 'View season details',
    tags: ['Windows & Linux', 'AD / Kerberos', 'Privilege escalation'],
  },
  {
    title: 'Arya E-Sports Club',
    label: 'Leadership & Activities',
    summary: 'Led esports activities and tournaments at Arya College of Engineering & I.T.',
    detail: 'Coordinated event planning, teams, participants, technical and logistics work, and event execution.',
    icon: Trophy,
    image: '/assets/images/arya-esports-club.png',
    imageAlt: 'Arya E-Sports Club red shield and game controller logo',
    tags: ['Team coordination', 'Event operations', 'Leadership'],
  },
  {
    title: 'Clash Cup 2026',
    label: 'Gaming Tournament · Operations',
    summary: 'Supported tournament planning and operations from preparation through event delivery.',
    detail: 'Focused on practical event coordination and keeping participants and tournament activities organized.',
    icon: Gamepad2,
    tags: ['Planning', 'Operations', 'Coordination'],
  },
  {
    title: 'Cloud & Generative AI',
    label: 'Learning / Training',
    summary: 'Building practical familiarity with Google Cloud, Vertex AI, Gemini, and generative AI.',
    detail: 'Exploring cloud and AI tools through continued learning and application development.',
    icon: Cloud,
    tags: ['Google Cloud', 'Vertex AI', 'Generative AI'],
  },
  {
    title: 'Cybersecurity Foundations',
    label: 'Ongoing learning',
    summary: 'Developing practical foundations across networking, Linux, web security, and security labs.',
    detail: 'Hands-on practice includes Hack The Box and TryHackMe, alongside continued study of security fundamentals.',
    icon: BookOpen,
    tags: ['Networking', 'Linux', 'Web security'],
  },
];

export const Achievements: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [autoplay, setAutoplay] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const reduceMotion = useReducedMotion();
  const active = achievements[activeIndex];
  const ActiveIcon = active.icon;
  const slideVariants = {
    enter: (slideDirection: number) => ({ opacity: 0, x: reduceMotion ? 0 : slideDirection * 48, scale: reduceMotion ? 1 : 0.97 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (slideDirection: number) => ({ opacity: 0, x: reduceMotion ? 0 : slideDirection * -48, scale: reduceMotion ? 1 : 0.97 }),
  };

  const showSlide = (nextIndex: number) => {
    const normalizedIndex = (nextIndex + achievements.length) % achievements.length;
    setDirection(normalizedIndex >= activeIndex ? 1 : -1);
    setActiveIndex(normalizedIndex);
  };

  useEffect(() => {
    if (!autoplay || isPaused || reduceMotion) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((current) => (current + 1) % achievements.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [autoplay, isPaused, reduceMotion]);

  return (
    <Section id="achievements" className="bg-background">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-black uppercase tracking-[0.24em] text-primary sm:text-sm">Milestones before the work</p>
            <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-text-primary sm:text-4xl md:text-5xl">Achievements</h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">Security milestones, leadership, and continued learning. Browse each highlight.</p>
          </div>
          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="min-w-[4.5rem] text-right font-mono text-xs font-bold tabular-nums text-text-muted" aria-live="polite">{String(activeIndex + 1).padStart(2, '0')} / {String(achievements.length).padStart(2, '0')}</span>
            <button type="button" onClick={() => setAutoplay((playing) => !playing)} disabled={Boolean(reduceMotion)} aria-label={reduceMotion ? 'Automatic slideshow disabled by reduced-motion preference' : autoplay ? 'Pause automatic achievements' : 'Resume automatic achievements'} title={reduceMotion ? 'Automatic slideshow disabled by reduced-motion preference' : autoplay ? 'Pause slideshow' : 'Resume slideshow'} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background-elevated text-text-primary transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50">
              {autoplay && !reduceMotion ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
            </button>
            <button type="button" onClick={() => showSlide(activeIndex - 1)} aria-label="Previous achievement" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background-elevated text-text-primary transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button type="button" onClick={() => showSlide(activeIndex + 1)} aria-label="Next achievement" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/50 bg-primary text-background transition-transform hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          role="region"
          aria-label="Achievement highlights carousel"
          aria-roledescription="carousel"
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.key === 'ArrowLeft') { event.preventDefault(); showSlide(activeIndex - 1); }
            if (event.key === 'ArrowRight') { event.preventDefault(); showSlide(activeIndex + 1); }
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setIsPaused(false);
          }}
          onTouchStart={(event) => setTouchStart(event.touches[0]?.clientX ?? null)}
          onTouchEnd={(event) => {
            if (touchStart === null) return;
            const touchEnd = event.changedTouches[0]?.clientX;
            if (touchEnd === undefined) return;
            const delta = touchEnd - touchStart;
            if (delta > 48) showSlide(activeIndex - 1);
            if (delta < -48) showSlide(activeIndex + 1);
            setTouchStart(null);
          }}
          className="overflow-hidden rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        >
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.article
              key={active.title}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 220, damping: 25, mass: 0.8 }}
              aria-roledescription="slide"
              aria-label={`${activeIndex + 1} of ${achievements.length}: ${active.title}`}
              className="relative grid min-h-[260px] overflow-hidden rounded-2xl border border-primary/35 bg-background-card shadow-xl md:min-h-[300px] md:grid-cols-[1.05fr_.95fr]"
            >
              <div className="relative z-10 flex flex-col justify-center p-5 sm:p-7 md:p-8">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary"><ActiveIcon className="h-5 w-5" aria-hidden="true" /></span>
                    <p className="truncate font-mono text-[9px] font-black uppercase tracking-[0.14em] text-primary sm:text-[10px]">{active.label}</p>
                  </div>
                  {active.title === 'HTB Season 12 — Aero' && <div className="htb-season-loop" aria-label="Nine of nine Season 12 machines completed"><span className="htb-season-loop-orbit" /><Box className="htb-season-loop-cube" aria-hidden="true" /><span className="htb-season-loop-copy">9/9 MACHINES</span></div>}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black leading-tight tracking-tight text-text-primary sm:text-3xl md:text-4xl">{active.title}</h3>
                <p className="mt-2 max-w-xl text-sm font-bold leading-relaxed text-text-secondary sm:text-base">{active.summary}</p>
                <p className="mt-2 max-w-xl text-xs leading-relaxed text-text-muted sm:text-sm">{active.detail}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {active.tags.map((tag) => <span key={tag} className="rounded-full border border-border bg-background-elevated px-2.5 py-1 text-[9px] font-bold text-text-secondary sm:text-[10px]">{tag}</span>)}
                </div>
                {(active.href || active.secondaryHref) && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {active.href && <Link href={active.href} className="inline-flex min-h-9 w-fit items-center gap-2 rounded-lg bg-primary px-3.5 py-2 text-xs font-black text-background transition-transform hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">{active.linkLabel}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>}
                    {active.secondaryHref && <a href={active.secondaryHref} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 w-fit items-center gap-2 rounded-lg border border-border bg-background-elevated px-3.5 py-2 text-xs font-bold text-text-primary transition-colors hover:border-primary hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">{active.secondaryLinkLabel}<ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></a>}
                  </div>
                )}
              </div>

              <div className={`relative overflow-hidden border-t border-primary/15 bg-background-elevated md:min-h-full md:border-l md:border-t-0 ${active.title === 'Arya E-Sports Club' ? 'min-h-[190px]' : 'min-h-[150px]'}`}>
                {active.image ? (
                  <>
                    {active.title === 'Arya E-Sports Club' && <div aria-hidden="true" className="absolute left-1/2 top-1/2 z-[1] aspect-square h-[calc(100%-1.5rem)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/35 bg-[#F6F4EF] shadow-[0_0_36px_rgb(var(--color-primary)/.12)]" />}
                    <img src={active.image} alt={active.imageAlt} className={`absolute inset-0 z-[2] h-full w-full ${active.title === 'Arya E-Sports Club' ? 'object-contain p-2 sm:p-4' : 'object-cover object-top opacity-90'}`} />
                  </>
                ) : (
                  <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_center,rgb(var(--color-primary)/.16),transparent_67%)]">
                    <div className="relative grid h-40 w-40 place-items-center rounded-full border border-primary/30 bg-background-card shadow-[0_0_70px_rgb(var(--color-primary)/.12)] sm:h-52 sm:w-52">
                      <div className="absolute inset-3 rounded-full border border-primary/20" />
                      <div className="absolute inset-8 rounded-full border border-dashed border-primary/20" />
                      <ActiveIcon className="h-16 w-16 text-primary sm:h-20 sm:w-20" strokeWidth={1.15} aria-hidden="true" />
                      <span className="absolute -right-3 top-8 h-3 w-3 rounded-full bg-primary shadow-[0_0_18px_rgb(var(--color-primary)/.8)]" />
                      <span className="absolute -bottom-1 left-8 h-2 w-2 rounded-full bg-primary/70" />
                    </div>
                  </div>
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background-elevated/70 via-transparent to-transparent md:bg-gradient-to-r md:from-background-card/20 md:via-transparent md:to-transparent" />
                <span className="absolute bottom-4 right-4 rounded-md border border-primary/30 bg-background-card/90 px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-[0.15em] text-primary">{activeIndex + 1} / {achievements.length}</span>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="mt-5 flex justify-center gap-2" role="group" aria-label="Choose an achievement">
          {achievements.map((achievement, index) => (
            <button key={achievement.title} type="button" onClick={() => showSlide(index)} aria-label={`Show ${achievement.title}`} aria-current={index === activeIndex ? 'true' : undefined} className={`h-2.5 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${index === activeIndex ? 'w-8 bg-primary' : 'w-2.5 bg-text-subtle/50 hover:bg-primary/60'}`} />
          ))}
        </div>
      </div>
    </Section>
  );
};
