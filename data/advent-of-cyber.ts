export type AdventCategory =
  | 'SOC & Blue Team'
  | 'Malware & Identity'
  | 'Linux & OSINT'
  | 'AI Security'
  | 'Web Security'
  | 'Backend & Networking'
  | 'Network Traffic Analysis'
  | 'Digital Forensics'
  | 'Security Assessment';

export type AdventRoom = {
  day: number;
  title: string;
  category: AdventCategory;
  summary: string;
  topics: string[];
  image?: string;
  bannerImage?: string;
  videoUrl?: string;
};

export type LabCollection = {
  id: string;
  platform: string;
  series: string;
  totalRooms: number;
  rooms: AdventRoom[];
};

export type AdventSideQuest = {
  id: number;
  title: string;
  focus: string;
  summary: string;
  points: number;
  completion: string;
  image?: string;
  writeupUrl?: string;
  roomUrl: string;
};

export const adventSideQuests: AdventSideQuest[] = [
  {
    id: 1,
    title: 'The Unwinnable Game',
    focus: 'Web security · Linux boot-to-root',
    summary: 'Follow a client-side scoreboard flaw through command injection and privilege escalation.',
    points: 30,
    completion: '5 flags',
    image: '/assets/images/advent-of-cyber/sq1-unwinnable-game.png',
    roomUrl: 'https://tryhackme.com/room/sq1-the-unwinnable-game-se4d',
  },
  {
    id: 2,
    title: 'Box Office',
    focus: 'File forensics · ELF recovery',
    summary: 'Recover a hidden ELF header from an MP4 and solve the reconstructed terminal puzzle.',
    points: 30,
    completion: '100%',
    image: '/assets/images/advent-of-cyber/sq2-box-office.png',
    roomUrl: 'https://tryhackme.com/room/sq2-box-office-4npjbgdt',
  },
  {
    id: 3,
    title: 'Doctors Orders',
    focus: 'OSINT · DICOM · privilege escalation',
    summary: 'Trace an attacker from online clues through a vulnerable imaging service to root.',
    points: 60,
    completion: '3 objectives',
    image: '/assets/images/advent-of-cyber/sq3-doctors-orders.png',
    roomUrl: 'https://tryhackme.com/room/sq3-doctors-orders-4dtbmvsp',
  },
  {
    id: 4,
    title: 'Hand-Me-Down',
    focus: 'Windows reverse engineering',
    summary: 'Investigate crash dumps, a LocalSystem service, and an inherited process handle.',
    points: 60,
    completion: '100%',
    image: '/assets/images/advent-of-cyber/sq4-hand-me-down.png',
    roomUrl: 'https://tryhackme.com/room/sq4-hand-me-down-t18',
  },
  {
    id: 5,
    title: 'Silent Night',
    focus: 'Memory · network forensics',
    summary: 'Correlate a Windows memory image and PCAP to uncover DLL side-loading and decrypt a payload.',
    points: 120,
    completion: '100%',
    image: '/assets/images/advent-of-cyber/sq5-silent-night.png',
    roomUrl: 'https://tryhackme.com/room/sq5-silent-night-h2rt6drm',
  },
  {
    id: 6,
    title: 'The Matryoshka',
    focus: 'Web · Linux · container security',
    summary: 'Trace a layered attack across SSTI, unsafe YAML, shell escape, Docker, and Redis.',
    points: 90,
    completion: '6 flags',
    image: '/assets/images/advent-of-cyber/sq6-matryoshka.png',
    roomUrl: 'https://tryhackme.com/room/sq6-the-matryoshka-h34s',
  },
  {
    id: 7,
    title: 'Peak 404 — Summit Not Found',
    focus: 'Hard boot-to-root · 7 flags · 90 points',
    summary: 'Coordinate the RED and BLUE routes, exchange permits and engineer flags, and chain web, cryptography, Linux, and binary exploitation skills to restore the Aurora Beacon.',
    points: 90,
    completion: '7 flags',
    image: '/assets/images/advent-of-cyber/sq7-peak-404.png',
    writeupUrl: 'https://github.com/arpitkumar28/Advent-of-Cyber-2026/blob/main/Side-Quests/SQ7-Peak-404/index.md',
    roomUrl: 'https://tryhackme.com/room/sq7-peak404-hb8ahdfo',
  },
  {
    id: 8,
    title: 'The Stream',
    focus: 'AI & Cloud · Azure · OIDC · CI/CD security',
    summary: 'Follow a cross-cloud trust chain through AI prompt injection, OIDC workload identity federation, Azure deployment history, AWS role access, and deleted encryption-key recovery.',
    points: 90,
    completion: '5/5 flags',
    image: '/assets/images/advent-of-cyber/sq8-the-stream.png',
    writeupUrl: 'https://github.com/arpitkumar28/Advent-of-Cyber-2026/blob/main/side-quests/sq8-the-stream/index.md',
    roomUrl: 'https://tryhackme.com/room/sq8-the-stream-z3rx',
  },
  {
    id: 9,
    title: 'Dashing Through the CAN-mas',
    focus: 'Boot2Root · PHP · Linux · CAN/UDS',
    summary: 'Chain unsafe SQL handling, PHP web exploitation, WAF bypass, Linux privilege escalation, and weak UDS security access across three segmented security boundaries.',
    points: 120,
    completion: '3/3 flags',
    image: '/assets/images/advent-of-cyber/sq9-dashing-through-the-can-mas.png',
    writeupUrl: 'https://github.com/arpitkumar28/Advent-of-Cyber-2026/blob/main/side-quests/sq9-dashing-through-the-can-mas/index.md',
    roomUrl: 'https://tryhackme.com/room/sq9-dashing-through-the-canmas-gffgrw',
  },
  {
    id: 10,
    title: 'The Scaling of Mt. Ransummit',
    focus: 'Network · Active Directory · AD CS · cryptography',
    summary: 'Move across a segmented network from an exposed IIS stream and message broker to Linux privilege escalation, Active Directory, certificate services, and a Shamir Secret Sharing wallet vault.',
    points: 120,
    completion: '8 checkpoints',
    image: '/assets/images/advent-of-cyber/sq10-the-scaling-of-mt-ransummit.png',
    writeupUrl: 'https://github.com/arpitkumar28/Advent-of-Cyber-2026/blob/main/side-quests/sq10-the-scaling-of-mt-ransummit/index.md',
    roomUrl: 'https://tryhackme.com/room/sq10-the-scaling-of-mt-ransummit-3d4r',
  },
];

// One source of truth for completed rooms. Add new rooms here as they are finished.
const adventRooms: AdventRoom[] = [
  {
    day: 1,
    title: "Who's Home?",
    category: 'SOC & Blue Team',
    summary: 'Review Windows security events to identify users and activity on a system.',
    topics: ['Windows Security', 'User Enumeration', 'Event Logs'],
  },
  {
    day: 2,
    title: 'Key Under the Mat',
    category: 'Malware & Identity',
    summary: 'Explore how weak password practices and credential reuse expose accounts.',
    topics: ['Password Security', 'Credential Stuffing', 'MFA'],
    image: '/assets/images/advent-of-cyber/day-02.png',
  },
  {
    day: 3,
    title: 'Gone Phishing',
    category: 'Malware & Identity',
    summary: 'Investigate phishing techniques and the signals that help identify suspicious email.',
    topics: ['Phishing', 'Email Security', 'Social Engineering'],
    image: '/assets/images/advent-of-cyber/day-03.png',
  },
  {
    day: 4,
    title: '/home Alone',
    category: 'Linux & OSINT',
    summary: 'Use Linux command-line tools to inspect system services and shell environments.',
    topics: ['Linux CLI', 'System Services', 'Bash'],
  },
  {
    day: 5,
    title: 'Open House',
    category: 'Linux & OSINT',
    summary: 'Practice open-source research, website reconnaissance, and document metadata review.',
    topics: ['OSINT', 'Website Recon', 'PDF Metadata'],
    image: '/assets/images/advent-of-cyber/day-05.png',
  },
  {
    day: 6,
    title: 'hLLM Alone',
    category: 'AI Security',
    summary: 'Build an understanding of large language models and their security considerations.',
    topics: ['LLMs', 'AI Concepts', 'AI Security'],
    image: '/assets/images/advent-of-cyber/day-06.png',
  },
  {
    day: 7,
    title: 'Home (Page) Alone',
    category: 'Web Security',
    summary: 'Connect frontend fundamentals with the DNS and HTTP behaviour behind a web page.',
    topics: ['HTML', 'CSS', 'JavaScript', 'DNS', 'HTTP'],
    image: '/assets/images/advent-of-cyber/day-07.png',
  },
  {
    day: 8,
    title: 'Behind Every Door',
    category: 'Web Security',
    summary: 'Enumerate web paths and discover exposed content with directory discovery tools.',
    topics: ['Gobuster', 'Directory Enumeration', 'Web Recon'],
    image: '/assets/images/advent-of-cyber/day-08.png',
  },
  {
    day: 9,
    title: 'Next Door Neighbour',
    category: 'Web Security',
    summary: 'Study insecure direct object references and the access-control checks that prevent them.',
    topics: ['IDOR', 'Access Control', 'Enumeration'],
    image: '/assets/images/advent-of-cyber/day-09.png',
  },
  {
    day: 10,
    title: 'Let Myself In',
    category: 'Web Security',
    summary: 'Examine SQL injection in authentication flows and how prepared statements reduce risk.',
    topics: ['SQL Injection', 'Authentication', 'Prepared Statements'],
    image: '/assets/images/advent-of-cyber/day-10.png',
  },
  {
    day: 11,
    title: 'Say the Magic Words',
    category: 'AI Security',
    summary: 'Explore prompt injection, input filtering, and security boundaries around LLMs.',
    topics: ['Prompt Injection', 'LLM Security', 'Input Filtering'],
    image: '/assets/images/advent-of-cyber/day-11.png',
  },
  {
    day: 12,
    title: 'Last Cookie Standing',
    category: 'Backend & Networking',
    summary: 'Investigate race conditions and atomic operations in concurrent backend workflows.',
    topics: ['Race Conditions', 'Python', 'Atomic Operations'],
    image: '/assets/images/advent-of-cyber/day-12.png',
  },
  {
    day: 13,
    title: 'Neighbourhood Watch',
    category: 'SOC & Blue Team',
    summary: 'Work through SOC alert triage concepts using SIEM-oriented investigation skills.',
    topics: ['SOC', 'SIEM', 'Alert Triage'],
    image: '/assets/images/advent-of-cyber/day-13.png',
  },
  {
    day: 14,
    title: 'The Pickpocket',
    category: 'Malware & Identity',
    summary: 'Learn about information stealers and practical account protections including MFA.',
    topics: ['Info Stealers', 'Password Managers', 'MFA'],
    image: '/assets/images/advent-of-cyber/day-14.png',
  },
  {
    day: 15,
    title: 'Who Turned Out the Lights?',
    category: 'Network Traffic Analysis',
    summary: 'Investigate a blackout through Wireshark by filtering HTTP traffic, following streams, and uncovering suspicious authentication and requests.',
    topics: ['Wireshark', 'PCAP Analysis', 'HTTP', 'Basic Authentication', 'SOC'],
    image: '/assets/images/advent-of-cyber/day-15.png',
    bannerImage: '/assets/images/advent-of-cyber/day-15-banner.png',
  },
  {
    day: 16,
    title: 'Footprints in the Snow',
    category: 'SOC & Blue Team',
    summary: 'Investigate an SSH brute-force incident in Linux authentication logs and trace the attacker, targeted accounts, and successful login.',
    topics: ['SSH', 'Linux Auth Logs', 'Brute-Force Detection', 'Incident Timeline', 'SOC'],
    image: '/assets/images/advent-of-cyber/day-16.png',
    bannerImage: '/assets/images/advent-of-cyber/day-16-banner.png',
    videoUrl: 'https://youtu.be/69z4FalrdSE',
  },
  {
    day: 17,
    title: 'Unwrap the Evidence',
    category: 'Digital Forensics',
    summary: 'Repair a damaged JPEG signature, inspect EXIF and GPS metadata, and uncover an embedded ZIP archive with Binwalk.',
    topics: ['Digital Forensics', 'JPEG', 'File Signatures', 'EXIF', 'GPS Metadata', 'Binwalk'],
    image: '/assets/images/advent-of-cyber/day-17.png',
    bannerImage: '/assets/images/advent-of-cyber/day-17-banner.svg',
    videoUrl: 'https://youtu.be/DVUDvMBvzsA',
  },
  {
    day: 18,
    title: 'Homemade',
    category: 'SOC & Blue Team',
    summary: 'Completed TryHackMe Advent of Cyber 2026 challenge covering Windows event-log investigation, PowerShell analysis, Sysmon monitoring, and persistence detection.',
    topics: [
      'Windows Security',
      'ClickFix',
      'Living Off the Land',
      'LOLBAS',
      'PowerShell',
      'Sysmon',
      'Windows Persistence',
    ],
    image: '/assets/images/advent-of-cyber/day-18.png',
    bannerImage: '/assets/images/advent-of-cyber/day-18-banner.svg',
    videoUrl: 'https://youtu.be/iGvqbWFS1eE',
  },
  {
    day: 19,
    title: 'Battle Plan',
    category: 'Security Assessment',
    summary: 'A completed educational cybersecurity lab focused on authorisation, scope definition, documentation, responsible security practices, and reporting.',
    topics: [
      'Authorisation',
      'Scope Definition',
      'Rules of Engagement',
      'Documentation',
      'Evidence Collection',
      'Responsible Practice',
      'Security Reporting',
    ],
    image: '/assets/images/advent-of-cyber/day-19.png',
    bannerImage: '/assets/images/advent-of-cyber/day-19-banner.png',
    videoUrl: 'https://youtu.be/vumNQTLUO0E',
  },
  {
    day: 20,
    title: 'Casing the Joint',
    category: 'Backend & Networking',
    summary: 'Enumerate TCP and UDP services, inspect web and banner information, recover a relay broadcast, and trigger a port-knock sequence to expose a hidden control channel.',
    topics: [
      'Nmap',
      'TCP/UDP Reconnaissance',
      'Service Detection',
      'Banner Grabbing',
      'Netcat',
      'Port Knocking',
      'Firewall Evasion',
    ],
    image: '/assets/images/advent-of-cyber/day-20.png',
    bannerImage: '/assets/images/advent-of-cyber/day-20-banner.png',
  },
  {
    day: 21,
    title: 'Top of the Stairs',
    category: 'Linux & OSINT',
    summary: 'Investigate a Linux foothold, enumerate sudo and SUID permissions, analyse CVE-2025-32463, and escalate to root through an authorised lab exercise.',
    topics: [
      'Linux Privilege Escalation',
      'SUID',
      'sudo',
      'CVE-2025-32463',
      'chroot',
      'nsswitch.conf',
      'Root Verification',
    ],
    image: '/assets/images/advent-of-cyber/day-21.png',
    bannerImage: '/assets/images/advent-of-cyber/day-21-banner.png',
    videoUrl: 'https://www.youtube.com/watch?v=yStMMl_tyIA',
  },
  {
    day: 22,
    title: 'Booby-Trapped Invite',
    category: 'AI Security',
    summary: 'Demonstrate indirect prompt injection by hiding malicious instructions in calendar content and tracing them through an AI agent with connected tools.',
    topics: [
      'Indirect Prompt Injection',
      'LLM Security',
      'AI Agents',
      'System Prompts',
      'Calendar Security',
      'Least Privilege',
      'Human-in-the-Loop',
    ],
    image: '/assets/images/advent-of-cyber/day-22.png',
    bannerImage: '/assets/images/advent-of-cyber/day-22-banner.png',
    videoUrl: 'https://youtu.be/c7SObUu-fKc',
  },
  {
    day: 23,
    title: 'IAM Home Alone',
    category: 'Malware & Identity',
    summary: 'Enumerate AWS IAM users and roles, assume authorised roles, retrieve vault secrets from S3, and invoke Lambda to restore the Power Plant controls.',
    topics: [
      'AWS IAM',
      'STS AssumeRole',
      'Permissions Boundaries',
      'Amazon S3',
      'AWS Lambda',
      'Cloud Privilege Escalation',
    ],
    image: '/assets/images/advent-of-cyber/day-23.png',
    bannerImage: '/assets/images/advent-of-cyber/day-23-banner.png',
    videoUrl: 'https://youtu.be/vOn7yOr_7hQ',
  },
  {
    day: 24,
    title: 'Merry Christmas, Ya Filthy Animal',
    category: 'Security Assessment',
    summary: 'Complete the final revision showdown by defeating four escape routes covering phishing, web security, SOC investigation, and cloud security.',
    topics: [
      'Phishing',
      'Web Security',
      'SQL Injection',
      'IDOR',
      'Digital Forensics',
      'SIEM',
      'AWS IAM',
      'Prompt Injection',
    ],
    image: '/assets/images/advent-of-cyber/day-24.png',
    bannerImage: '/assets/images/advent-of-cyber/day-24-banner.png',
    videoUrl: 'https://www.youtube.com/watch?v=dJupi9AoQ3Q',
  },
];

export const adventCollection: LabCollection = {
  id: 'tryhackme-advent-of-cyber-2026',
  platform: 'TryHackMe',
  series: 'Advent of Cyber 2026',
  totalRooms: 24,
  rooms: adventRooms,
};

export const adventCategories: AdventCategory[] = [
  'SOC & Blue Team',
  'Malware & Identity',
  'Linux & OSINT',
  'AI Security',
  'Web Security',
  'Backend & Networking',
  'Network Traffic Analysis',
  'Digital Forensics',
  'Security Assessment',
];

export const getRoomWriteupUrl = (day: number) =>
  `https://github.com/arpitkumar28/Advent-of-Cyber-2026/blob/main/day-${String(day).padStart(2, '0')}/index.md`;
