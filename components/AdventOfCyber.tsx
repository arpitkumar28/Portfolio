import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Search,
  ShieldCheck,
  Video,
  X,
} from 'lucide-react';
import {
  adventSideQuests,
  adventCategories,
  adventCollection,
  getRoomWriteupUrl,
  type AdventCategory,
  type AdventRoom,
} from '@/data/advent-of-cyber';
import { Section } from '@/components/ui/Section';
import { GitHubIcon } from '@/components/ui/SocialIcons';

const githubUrl = 'https://github.com/arpitkumar28/Advent-of-Cyber-2026';
const liveWriteupsUrl = 'https://arpitkumar28.github.io/Advent-of-Cyber-2026/';
const tryHackMeUrl = 'https://tryhackme.com/p/ArpitKumar28';
const roomSearchIndex = new Map(
  adventCollection.rooms.map((room) => [
    room.day,
    [
      `day ${room.day}`,
      String(room.day).padStart(2, '0'),
      room.title,
      room.category,
      room.summary,
      ...room.topics,
    ].join(' ').toLowerCase(),
  ]),
);
const sideQuestById = new Map(adventSideQuests.map((sideQuest) => [sideQuest.id, sideQuest]));
const sideQuestPoints = adventSideQuests.reduce((total, sideQuest) => total + sideQuest.points, 0);

function getLatestRoom(rooms: AdventRoom[]) {
  return rooms.reduce<AdventRoom | null>(
    (latest, room) => (!latest || room.day > latest.day ? room : latest),
    null,
  );
}

function RoomCard({ room, isLatest }: { room: AdventRoom; isLatest: boolean }) {
  const writeupUrl = getRoomWriteupUrl(room.day);

  return (
    <article
      id={`aoc-day-${room.day}`}
      className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border bg-background-card transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-within:border-primary/60 focus-within:shadow-lg focus-within:shadow-primary/10 ${
        isLatest ? 'border-primary/55 shadow-lg shadow-primary/10' : 'border-border hover:border-primary/45'
      }`}
    >
      <div className="relative isolate h-40 overflow-hidden bg-[#080B10]">
        {room.bannerImage && (
          <div className="absolute inset-x-0 top-0 h-12">
            <Image
              src={room.bannerImage}
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
              className="object-contain object-top px-2 pt-1"
            />
          </div>
        )}
        {room.image ? (
          <div className={`absolute inset-x-0 bottom-0 ${room.bannerImage ? 'top-12' : 'top-0'}`}>
            <Image
              src={room.image}
              alt={`Advent of Cyber Day ${String(room.day).padStart(2, '0')} artwork`}
              fill
              sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
              className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </div>
        ) : (
          <div aria-hidden="true" className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_35%,rgba(232,184,91,.16),transparent_46%),linear-gradient(135deg,#10151d,#080b10)]">
            <ShieldCheck className="h-12 w-12 text-primary/65" strokeWidth={1.2} />
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/90 via-black/35 to-transparent px-4 pb-3 pt-10">
          <span className="font-mono text-xs font-black uppercase tracking-[0.18em] text-white/80">Day {String(room.day).padStart(2, '0')}</span>
          <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] font-black uppercase tracking-[0.12em] ${isLatest ? 'border-primary/55 bg-primary/15 text-[#F4CC78]' : 'border-white/20 bg-black/35 text-white/80'}`}>
            {isLatest ? <ShieldCheck className="h-3 w-3" aria-hidden="true" /> : <Check className="h-3 w-3" aria-hidden="true" />}
            {isLatest ? 'Latest completed' : 'Completed'}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3">
          <span className="rounded-md border border-primary/20 bg-primary/5 px-2.5 py-1 font-mono text-[10px] font-bold text-primary">{room.category}</span>
        </div>
        <h3 className="text-xl font-black tracking-tight text-text-primary sm:text-2xl">{room.title}</h3>
        <p className="mt-3 min-h-[4.5rem] text-sm leading-relaxed text-text-muted">{room.summary}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Topics covered in ${room.title}`}>
          {room.topics.map((topic) => (
            <li key={topic} className="max-w-full break-words rounded-md border border-border bg-background-elevated/75 px-2 py-1 font-mono text-[10px] leading-tight text-text-muted">{topic}</li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-border pt-4">
          <a
            href={writeupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-text-primary transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background-card"
            aria-label={`Open the GitHub write-up for Day ${String(room.day).padStart(2, '0')}: ${room.title}`}
          >
            <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" /> Read write-up
            <ArrowUpRight className="h-4 w-4 shrink-0 text-text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          {room.videoUrl && (
            <a
              href={room.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background-card"
              aria-label={`Watch the Day ${String(room.day).padStart(2, '0')} video walkthrough on YouTube`}
            >
              <Video className="h-4 w-4 text-primary" aria-hidden="true" /> Video
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export const AdventOfCyber: React.FC = () => {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<AdventCategory | 'All'>('All');
  const [progressReady, setProgressReady] = useState(false);
  const [activeSideQuestId, setActiveSideQuestId] = useState<number | null>(null);
  const [isArchiveExpanded, setIsArchiveExpanded] = useState(false);
  const [pendingDay, setPendingDay] = useState<number | null>(null);

  useEffect(() => setProgressReady(true), []);

  useEffect(() => {
    if (!isArchiveExpanded || pendingDay === null) return;
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(`aoc-day-${pendingDay}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setPendingDay(null);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [isArchiveExpanded, pendingDay]);

  const { rooms, platform, series, totalRooms } = adventCollection;
  const completedCount = rooms.length;
  const remainingCount = Math.max(0, totalRooms - completedCount);
  const completionPercent = totalRooms > 0
    ? Math.round((completedCount / totalRooms) * 1000) / 10
    : 0;
  const isCollectionComplete = completedCount >= totalRooms;
  const latestRoom = getLatestRoom(rooms);
  const activeSideQuest = activeSideQuestId === null ? undefined : sideQuestById.get(activeSideQuestId);

  const filteredRooms = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return rooms.filter((room) => {
      const matchesCategory = activeCategory === 'All' || room.category === activeCategory;
      return matchesCategory && (!normalizedQuery || roomSearchIndex.get(room.day)?.includes(normalizedQuery));
    });
  }, [activeCategory, query, rooms]);

  const hasActiveFilters = query.trim().length > 0 || activeCategory !== 'All';
  const jumpToDay = (day: number) => {
    setQuery('');
    setActiveCategory('All');
    setPendingDay(day);
    setIsArchiveExpanded(true);
  };
  const clearFilters = () => {
    setQuery('');
    setActiveCategory('All');
  };

  return (
    <Section id="advent-of-cyber" className="relative overflow-hidden bg-background py-20 md:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_55%_0%,rgba(232,184,91,.09),transparent_68%)]" />
      <div className="relative mx-auto max-w-7xl">
        <header className="mb-10 max-w-4xl">
          <p className="flex items-center gap-2 font-mono text-xs font-black uppercase tracking-[0.2em] text-primary sm:text-sm sm:tracking-[0.24em]">
            <span className="h-px w-7 bg-primary" aria-hidden="true" />
            Cybersecurity labs · Proof of practice
          </p>
          <h2 className="mt-5 text-balance text-4xl font-black tracking-tight text-text-primary sm:text-5xl md:text-6xl">Learn by investigating.</h2>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-text-muted sm:text-lg">
            A growing record of hands-on security labs, practical investigations, technical challenges, and lessons learned through continuous practice.
          </p>
        </header>

        <section aria-labelledby="aoc-progress-title" className="relative overflow-hidden rounded-3xl border border-primary/35 bg-background-card p-5 shadow-2xl shadow-primary/5 sm:p-7 lg:p-9">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-36 -left-24 h-72 w-72 rounded-full bg-sky-500/[0.04] blur-3xl" />
          <div className="relative">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-[0.15em] text-primary">Featured collection</span>
                  <span className="aoc-progress-status inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/5 px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-[0.14em]"><i aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> {isCollectionComplete ? 'Completed' : 'In progress'}</span>
                </div>
                <h3 id="aoc-progress-title" className="mt-5 text-2xl font-black tracking-tight text-text-primary sm:text-3xl">{platform} <span className="text-primary/70">·</span> {series}</h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted sm:text-base">A hands-on learning trail through blue-team investigations, web security, identity, AI, Linux, and backend fundamentals.</p>
              </div>

              <div className="flex w-fit items-baseline gap-2 rounded-2xl border border-primary/25 bg-background/45 px-4 py-3 shadow-inner shadow-primary/5 lg:ml-auto lg:flex-col lg:items-end lg:gap-0.5">
                <strong className="font-display text-5xl font-black leading-none tracking-[-0.06em] text-primary sm:text-6xl">{completionPercent}%</strong>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-text-muted sm:text-xs">complete</span>
              </div>
            </div>

            <div className="mt-7">
              <div
                role="progressbar"
                aria-label="Advent of Cyber 2026 room completion"
                aria-valuemin={0}
                aria-valuemax={totalRooms}
                aria-valuenow={completedCount}
                aria-valuetext={`${completedCount} of ${totalRooms} rooms completed (${completionPercent} percent)`}
                className="h-3.5 overflow-hidden rounded-full border border-primary/20 bg-background-elevated shadow-inner shadow-black/20"
              >
                <div
                  className="h-full rounded-full bg-gradient-to-r from-primary-600 via-primary to-[#FFE09B] shadow-[0_0_22px_rgba(232,184,91,.48)] transition-[width] duration-700 ease-out motion-reduce:transition-none"
                  style={{ width: progressReady ? `${completionPercent}%` : '0%' }}
                />
              </div>
              <div className="mt-2 flex justify-between font-mono text-[10px] text-text-subtle"><span>{completedCount} rooms completed</span><span>{totalRooms} rooms total</span></div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="group rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-400/[0.07] to-background-elevated/65 p-4 transition-colors hover:border-emerald-400/35 sm:p-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-text-muted">Rooms completed</p>
                <p className="mt-2 text-3xl font-black tabular-nums text-text-primary">{completedCount}<span className="ml-1 text-sm font-bold text-text-subtle">/ {totalRooms}</span></p>
              </div>
              <div className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/[0.07] to-background-elevated/65 p-4 transition-colors hover:border-primary/35 sm:p-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-text-muted">SideQuests completed</p>
                <p className="mt-2 text-3xl font-black tabular-nums text-text-primary">{adventSideQuests.length}<span className="ml-1 text-sm font-bold text-text-subtle">/ {adventSideQuests.length}</span></p>
              </div>
              <div className="rounded-2xl border border-border bg-gradient-to-br from-background-elevated to-background-elevated/45 p-4 transition-colors hover:border-primary/25 sm:p-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-text-muted">Daily rooms remaining</p>
                <p className="mt-2 text-3xl font-black text-text-primary">{remainingCount}<span className="ml-1 text-sm font-bold text-text-subtle">rooms</span></p>
              </div>
            </div>

            {latestRoom && (
              <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-primary/25 bg-primary/10 text-primary"><Check className="h-5 w-5" aria-hidden="true" /></span>
                  <div className="min-w-0"><p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-text-muted">Latest completed room</p><p className="mt-1 truncate text-sm font-black text-text-primary">Day {String(latestRoom.day).padStart(2, '0')} · {latestRoom.title}</p></div>
                </div>
                <span className="hidden font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-primary sm:block">Keep investigating <ArrowDownRight className="ml-1 inline h-4 w-4" aria-hidden="true" /></span>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-black text-[#17120A] transition hover:bg-[#F4CC78] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-card">
                <GitHubIcon className="h-4 w-4" aria-hidden="true" /> Explore GitHub Write-ups <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a href={liveWriteupsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background-elevated/70 px-4 py-2.5 text-sm font-bold text-text-primary transition hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                View Live Write-ups <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a href={tryHackMeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-border bg-background-elevated/70 px-4 py-2.5 text-sm font-bold text-text-primary transition hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                TryHackMe Profile <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <nav aria-label="Jump to a completed Advent of Cyber day" className="mt-6 border-t border-border pt-5">
              <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-text-muted">Jump to a completed day</p>
              <ol className="grid grid-cols-7 gap-2 sm:grid-cols-14">
                {rooms.map((room) => (
                  <li key={room.day}>
                    <button
                      type="button"
                      onClick={() => jumpToDay(room.day)}
                      aria-label={`Jump to Day ${String(room.day).padStart(2, '0')}: ${room.title}`}
                      className={`flex min-h-10 items-center justify-center rounded-lg border font-mono text-xs font-black transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-card ${room.day === latestRoom?.day ? 'border-primary/55 bg-primary/10 text-primary hover:bg-primary/20' : 'border-border bg-background-elevated/65 text-text-muted hover:border-primary/45 hover:text-text-primary'}`}
                    >
                      {String(room.day).padStart(2, '0')}
                    </button>
                  </li>
                ))}
              </ol>
            </nav>

            <section aria-labelledby="aoc-sidequests-title" className="mt-5 rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/[0.055] via-background-elevated/55 to-background-elevated/35 p-4 shadow-lg shadow-primary/[0.025] sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 id="aoc-sidequests-title" className="font-mono text-[10px] font-black uppercase tracking-[0.16em] text-primary sm:text-xs">Cypher Creek SideQuests</h4>
                  <p className="mt-1 text-xs text-text-muted">One side-quest series · {adventSideQuests.length} investigations completed</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/5 px-3 py-1.5 font-mono text-[10px] font-black uppercase tracking-[0.12em] text-emerald-300">
                  <Check className="h-3 w-3" aria-hidden="true" /> {adventSideQuests.length} / {adventSideQuests.length} · {sideQuestPoints} pts
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-10" role="group" aria-label="Choose an Advent of Cyber side quest">
                {adventSideQuests.map((sideQuest) => {
                  const selected = activeSideQuestId === sideQuest.id;
                  return (
                    <button
                      key={sideQuest.id}
                      type="button"
                      aria-pressed={selected}
                      aria-label={`SQ${sideQuest.id}: ${sideQuest.title}`}
                      onClick={() => setActiveSideQuestId(selected ? null : sideQuest.id)}
                      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border px-3 py-2 font-mono text-xs font-black transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-card ${selected ? 'border-primary/60 bg-primary/10 text-primary' : 'border-border bg-background-card/70 text-text-muted hover:border-primary/45 hover:text-text-primary'}`}
                    >
                      <span>SQ{sideQuest.id}</span>
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    </button>
                  );
                })}
              </div>

              {activeSideQuest && (
                <article className="mt-4 flex flex-col gap-3 rounded-xl border border-border bg-background-card/80 p-3 sm:flex-row sm:items-center sm:gap-4 sm:p-4">
                  <div className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-lg border border-border bg-[#080B10]">
                    {activeSideQuest.image ? (
                      <Image src={activeSideQuest.image} alt="" aria-hidden="true" fill sizes="64px" className="object-contain p-1" />
                    ) : (
                      <ShieldCheck className="h-8 w-8 text-primary/65" strokeWidth={1.2} aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-mono text-[10px] font-black uppercase tracking-[0.12em] text-primary">SQ{activeSideQuest.id}</span>
                      <h5 className="text-sm font-black text-text-primary">{activeSideQuest.title}</h5>
                      <span className="font-mono text-[10px] font-bold text-text-subtle">{activeSideQuest.points} pts · {activeSideQuest.completion}</span>
                    </div>
                    <p className="mt-1 font-mono text-[10px] font-bold text-text-muted">{activeSideQuest.focus}</p>
                    <p className="mt-1 text-xs leading-relaxed text-text-muted">{activeSideQuest.summary}</p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2 sm:flex-col">
                    <a href={activeSideQuest.writeupUrl ?? githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-border px-3 py-2 text-[11px] font-bold text-text-primary transition hover:border-primary/50 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                      GitHub <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <a href={activeSideQuest.roomUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-[11px] font-black text-[#17120A] transition hover:bg-[#F4CC78] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                      TryHackMe <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              )}
            </section>
          </div>
        </section>

        <section aria-labelledby="aoc-archive-title" className="mt-8 md:mt-10">
          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-background-card/75 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div>
              <p className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-primary">The room archive</p>
              <h3 id="aoc-archive-title" className="mt-1 text-xl font-black tracking-tight text-text-primary sm:text-2xl">{completedCount} daily rooms</h3>
              <p className="mt-1 text-sm text-text-muted">Browse room write-ups by day, topic, or skill.</p>
            </div>
            <button
              type="button"
              aria-expanded={isArchiveExpanded}
              aria-controls="aoc-room-archive"
              onClick={() => setIsArchiveExpanded((expanded) => !expanded)}
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-primary/35 bg-primary/5 px-4 py-2.5 text-sm font-black text-primary transition hover:border-primary/60 hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {isArchiveExpanded ? 'Hide daily archive' : `Browse ${completedCount} daily rooms`}
              {isArchiveExpanded ? <ChevronUp className="h-4 w-4" aria-hidden="true" /> : <ChevronDown className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>

          {isArchiveExpanded && <div id="aoc-room-archive" className="mt-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-text-muted">Search by title, day, topic, or skill, or narrow the collection by practice area.</p>
            <p className="font-mono text-xs font-bold text-text-muted" aria-live="polite" aria-atomic="true">Showing <span className="text-primary">{filteredRooms.length}</span> of {completedCount} completed rooms</p>
          </div>
          <div className="rounded-2xl border border-border bg-background-card/75 p-4 sm:p-5">
            <label htmlFor="aoc-room-search" className="sr-only">Search rooms by day, name, topic, or skill</label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-subtle" aria-hidden="true" />
              <input
                id="aoc-room-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search rooms, days, topics, or skills…"
                className="min-h-12 w-full rounded-xl border border-border bg-background-elevated py-3 pl-11 pr-4 text-sm text-text-primary outline-none transition placeholder:text-text-subtle focus:border-primary/65 focus:ring-2 focus:ring-primary/20"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Filter rooms by category">
              {(['All', ...adventCategories] as const).map((category) => {
                const selected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveCategory(category)}
                    className={`min-h-9 rounded-full border px-3 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background-card ${selected ? 'border-primary/60 bg-primary/10 text-primary' : 'border-border bg-background-elevated/60 text-text-muted hover:border-primary/40 hover:text-text-primary'}`}
                  >
                    {category}
                  </button>
                );
              })}
              {hasActiveFilters && (
                <button type="button" onClick={clearFilters} className="ml-auto inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 py-2 text-xs font-bold text-text-muted transition hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  <X className="h-3.5 w-3.5" aria-hidden="true" /> Clear filters
                </button>
              )}
            </div>
          </div>

          {filteredRooms.length > 0 ? (
            <div className="mt-6 grid min-w-0 gap-4 sm:grid-cols-2 xl:grid-cols-3 sm:gap-5">
              {filteredRooms.map((room) => <RoomCard key={room.day} room={room} isLatest={room.day === latestRoom?.day} />)}
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-border bg-background-card/70 px-5 py-12 text-center">
              <Search className="mx-auto h-7 w-7 text-text-subtle" aria-hidden="true" />
              <h4 className="mt-4 text-lg font-black text-text-primary">No rooms match those filters</h4>
              <p className="mt-2 text-sm text-text-muted">Try another search term or clear the selected filters.</p>
              <button type="button" onClick={clearFilters} className="mt-5 inline-flex min-h-10 items-center justify-center rounded-lg border border-primary/35 px-4 py-2 text-sm font-bold text-primary transition hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">Clear filters</button>
            </div>
          )}
          </div>}
        </section>
      </div>
    </Section>
  );
};
