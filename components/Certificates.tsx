import React from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { Section } from './ui/Section';

const certificates = [
  {
    title: 'Advent of Cyber 2026',
    date: '1 January 2027',
    id: 'THM-DGQ0W20FYO',
    file: '/certificates/THM-DGQ0W20FYO.png',
    image: true,
  },
  {
    title: 'Advent of Cyber 2026 SideQuest',
    date: '1 January 2027',
    id: 'THM-XEGPRXW1OI',
    file: '/certificates/THM-XEGPRXW1OI.png',
    image: true,
  },
  {
    title: 'Downtime',
    date: '27 October 2026',
    id: 'THM-ASGGIK7A5T',
    file: '/certificates/THM-ASGGIK7A5T.pdf',
    image: false,
  },
];

export const Certificates: React.FC = () => (
  <Section id="certificates" className="bg-background">
    <div className="mx-auto max-w-6xl">
      <p className="font-mono text-xs font-black uppercase tracking-[0.24em] text-primary">Credentials</p>
      <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-text-primary sm:text-4xl md:text-5xl">Certificates Received</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {certificates.map((certificate) => (
          <article key={certificate.id} className="overflow-hidden rounded-2xl border border-border bg-background-card">
            <a href={certificate.file} target="_blank" rel="noopener noreferrer" aria-label={`Open ${certificate.title} certificate`} className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
              <div className="flex aspect-[1020/620] items-center justify-center overflow-hidden bg-background-elevated">
                {certificate.image ? (
                  <img src={certificate.file} alt={`${certificate.title} certificate issued by TryHackMe`} className="h-full w-full object-contain" />
                ) : (
                  <div className="flex flex-col items-center gap-3 text-primary"><FileText className="h-12 w-12" aria-hidden="true" /><span className="font-mono text-xs font-bold">PDF certificate</span></div>
                )}
              </div>
              <div className="p-5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-primary">TryHackMe</p>
                <h3 className="mt-2 flex items-start justify-between gap-2 text-lg font-black text-text-primary">{certificate.title}<ArrowUpRight className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" /></h3>
                <p className="mt-2 text-sm text-text-muted">Issued {certificate.date}</p>
                <p className="mt-1 break-all font-mono text-xs text-text-muted">{certificate.id}</p>
              </div>
            </a>
          </article>
        ))}
      </div>
    </div>
  </Section>
);
