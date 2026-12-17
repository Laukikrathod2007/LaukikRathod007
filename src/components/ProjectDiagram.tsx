import type { ProjectItem } from '../data/portfolio';

interface ProjectDiagramProps {
  type: ProjectItem['diagramType'];
}

export function ProjectDiagram({ type }: ProjectDiagramProps) {
  if (type === 'drillwise') {
    return (
      <svg
        viewBox="0 0 560 320"
        className="h-full w-full bg-[#F5F5F2] dark:bg-[#141416]"
        role="img"
        aria-label="DrillWise 5-factor DORS offset-well ranking and Volve citation plate"
      >
        <defs>
          <pattern id="dw-grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="currentColor" strokeOpacity="0.06" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="560" height="320" fill="url(#dw-grid)" className="text-[#0E0E0F] dark:text-[#EDEDEA]" />

        <rect x="28" y="28" width="504" height="44" fill="#0E0E0F" className="dark:fill-[#1D1D20]" />
        <text x="44" y="55" fill="#EDEDEA" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          DRILLWISE · SIH 2026 PS 26121 · OIL INDIA
        </text>
        <circle cx="508" cy="50" r="5" fill="#E82C20" />

        <rect x="28" y="88" width="244" height="204" fill="#EDEDEA" stroke="#0E0E0F" strokeOpacity="0.16" />
        <text x="44" y="114" fill="#E82C20" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          01 / DORS 5-FACTOR RANKING
        </text>
        {[
          ['Volve F-12', '94.2%', 'p. 14'],
          ['Volve F-14', '89.8%', 'p. 27'],
          ['Volve F-15D', '84.1%', 'p. 09'],
        ].map(([well, score, page], idx) => (
          <g key={well} transform={`translate(44, ${132 + idx * 48})`}>
            <rect width="212" height="36" fill="#FFFFFF" stroke="#0E0E0F" strokeOpacity="0.14" />
            <text x="12" y="22" fill="#0E0E0F" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              {well}
            </text>
            <text x="126" y="22" fill="#E82C20" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              {score}
            </text>
            <text x="198" y="22" textAnchor="end" fill="#525256" fontSize="10" fontFamily="JetBrains Mono, monospace">
              {page}
            </text>
          </g>
        ))}

        <rect x="288" y="88" width="244" height="204" fill="#FFFFFF" stroke="#0E0E0F" strokeOpacity="0.16" />
        <text x="304" y="114" fill="#0E0E0F" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          02 / FORMATION &amp; CITATIONS
        </text>
        <line x1="304" y1="128" x2="516" y2="128" stroke="#0E0E0F" strokeOpacity="0.12" />
        <rect x="304" y="144" width="212" height="58" fill="#EDEDEA" />
        <text x="316" y="168" fill="#0E0E0F" fontSize="22" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700">
          15 Cockpit Pages
        </text>
        <text x="316" y="188" fill="#525256" fontSize="11" fontFamily="JetBrains Mono, monospace">
          14 Equinor Volve Docs Ingested
        </text>
        <text x="304" y="228" fill="#0E0E0F" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          74 s 3D Subsurface Story
        </text>
        <text x="304" y="250" fill="#525256" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          Limit: Synthetic + sim telemetry
        </text>
        <rect x="304" y="266" width="94" height="12" fill="#E82C20" />
      </svg>
    );
  }

  if (type === 'paykavach') {
    return (
      <svg
        viewBox="0 0 560 320"
        className="h-full w-full bg-[#F5F5F2] dark:bg-[#141416]"
        role="img"
        aria-label="PayKavach shield emblem and 15ms deterministic UPI policy gate diagram"
      >
        <rect width="560" height="320" fill="#F5F5F2" className="dark:fill-[#141416]" />

        {/* Shield Logo Emblem Plate */}
        <rect x="28" y="28" width="156" height="264" fill="#0E0E0F" />
        <g transform="translate(76, 84)">
          <path
            d="M30 0L2 11.5v21.5c0 16.5 12 31.2 28 34.5 16-3.3 28-18 28-34.5V11.5L30 0Z"
            fill="#1A1A1D"
            stroke="#E82C20"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M19 34l7.5 7.5L42 26"
            fill="none"
            stroke="#EDEDEA"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="51" cy="12" r="4.5" fill="#E82C20" />
        </g>
        <text x="106" y="182" textAnchor="middle" fill="#EDEDEA" fontSize="15" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700">
          PayKavach
        </text>
        <text x="106" y="204" textAnchor="middle" fill="#A1A1A6" fontSize="10" fontFamily="JetBrains Mono, monospace">
          LOGO EMBLEM
        </text>
        <rect x="58" y="232" width="96" height="24" fill="#E82C20" />
        <text x="106" y="248" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          ≤ 15 MS GATE
        </text>

        {/* Architecture Flow */}
        <rect x="200" y="28" width="332" height="264" fill="#FFFFFF" stroke="#0E0E0F" strokeOpacity="0.16" />
        <text x="220" y="56" fill="#E82C20" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          BEFORE PIN ENTRY · ZERO LLM VERDICTS
        </text>

        <rect x="220" y="76" width="132" height="72" fill="#EDEDEA" />
        <text x="234" y="102" fill="#0E0E0F" fontSize="20" fontFamily="JetBrains Mono, monospace" fontWeight="700">
          114
        </text>
        <text x="234" y="122" fill="#525256" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Signals · 3 Agents
        </text>
        <text x="234" y="136" fill="#525256" fontSize="10" fontFamily="JetBrains Mono, monospace">
          LightGBM + Redis
        </text>

        <line x1="352" y1="112" x2="380" y2="112" stroke="#0E0E0F" strokeWidth="1.5" />

        <rect x="380" y="76" width="132" height="72" fill="#0E0E0F" />
        <text x="392" y="102" fill="#FF3B2F" fontSize="13.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          POLICY GATE
        </text>
        <text x="392" y="124" fill="#EDEDEA" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
          Deterministic Rule
        </text>
        <text x="392" y="138" fill="#A1A1A6" fontSize="10" fontFamily="JetBrains Mono, monospace">
          LLM Excluded
        </text>

        <line x1="220" y1="176" x2="512" y2="176" stroke="#0E0E0F" strokeOpacity="0.12" />
        <text x="220" y="206" fill="#0E0E0F" fontSize="22" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700">
          99.5% Clean Pass Rate
        </text>
        <text x="220" y="230" fill="#525256" fontSize="11" fontFamily="JetBrains Mono, monospace">
          No added friction for legitimate UPI flows
        </text>
        <text x="220" y="264" fill="#525256" fontSize="10" fontFamily="JetBrains Mono, monospace">
          React · FastAPI · LangGraph · PostgreSQL · Docker
        </text>
      </svg>
    );
  }

  if (type === 'inboxiq') {
    return (
      <svg
        viewBox="0 0 560 320"
        className="h-full w-full bg-[#F5F5F2] dark:bg-[#141416]"
        role="img"
        aria-label="InBoxIQ dry-run rebuild delta from 57.6 percent false hides down to 0.0 percent"
      >
        <rect width="560" height="320" fill="#F5F5F2" className="dark:fill-[#141416]" />

        <rect x="28" y="28" width="240" height="176" fill="#FFFFFF" stroke="#0E0E0F" strokeOpacity="0.16" />
        <text x="48" y="58" fill="#525256" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          V1 BASELINE (FAILED)
        </text>
        <text x="48" y="112" fill="#E82C20" fontSize="40" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700">
          57.6%
        </text>
        <text x="48" y="138" fill="#0E0E0F" fontSize="12" fontFamily="JetBrains Mono, monospace">
          Important mail hidden
        </text>
        <text x="48" y="176" fill="#525256" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Tested on 50 real emails
        </text>

        <rect x="292" y="28" width="240" height="176" fill="#0E0E0F" />
        <text x="312" y="58" fill="#FF3B2F" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          V2 DRY-RUN REBUILD
        </text>
        <text x="312" y="112" fill="#EDEDEA" fontSize="40" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700">
          0.0%
        </text>
        <text x="312" y="138" fill="#EDEDEA" fontSize="12" fontFamily="JetBrains Mono, monospace">
          Important mail hidden
        </text>
        <text x="312" y="176" fill="#A1A1A6" fontSize="10" fontFamily="JetBrains Mono, monospace">
          100% hide precision · 63 CI tests
        </text>

        <rect x="28" y="220" width="504" height="72" fill="#FFFFFF" stroke="#0E0E0F" strokeOpacity="0.16" />
        <text x="48" y="252" fill="#0E0E0F" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          ASK BEFORE ACTING · DEFAULT DRY-RUN · FULL UNDO LEDGER
        </text>
        <text x="48" y="274" fill="#525256" fontSize="11" fontFamily="JetBrains Mono, monospace">
          FastAPI · LangGraph · Ollama · React 19 · SQLite · Gmail API
        </text>
      </svg>
    );
  }

  if (type === 'navcore') {
    return (
      <svg
        viewBox="0 0 560 320"
        className="h-full w-full bg-[#F5F5F2] dark:bg-[#141416]"
        role="img"
        aria-label="NavCore offline multilingual Qdrant and NetworkX hospital navigation benchmark"
      >
        <rect width="560" height="320" fill="#F5F5F2" className="dark:fill-[#141416]" />

        <rect x="28" y="28" width="504" height="58" fill="#0E0E0F" />
        <text x="46" y="54" fill="#A1A1A6" fontSize="10" fontFamily="JetBrains Mono, monospace">
          OFFLINE VOICE / TEXT QUERY (CPU · 16.6 MS P50)
        </text>
        <text x="46" y="73" fill="#EDEDEA" fontSize="11.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          &ldquo;dil ke doctor kahan hai?&rdquo; → Qdrant (104) → NetworkX
        </text>

        <rect x="28" y="102" width="504" height="190" fill="#FFFFFF" stroke="#0E0E0F" strokeOpacity="0.16" />
        {[
          ['English', '88%', 220],
          ['Code-Mixed', '76%', 190],
          ['Marathi (vs 0% kw)', '74%', 185],
          ['Hindi', '66%', 165],
        ].map(([lang, val, width], idx) => (
          <g key={String(lang)} transform={`translate(48, ${126 + idx * 38})`}>
            <text x="0" y="16" fill="#0E0E0F" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
              {lang}
            </text>
            <rect x="160" y="4" width="240" height="16" fill="#EDEDEA" />
            <rect x="160" y="4" width={Number(width)} height="16" fill={idx === 2 ? '#E82C20' : '#0E0E0F'} />
            <text x="458" y="16" textAnchor="end" fill={idx === 2 ? '#E82C20' : '#0E0E0F'} fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="700">
              {val}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (type === 'certifypro') {
    return (
      <svg
        viewBox="0 0 560 320"
        className="h-full w-full bg-[#F5F5F2] dark:bg-[#141416]"
        role="img"
        aria-label="CertifyPro IIT Ropar VLED Lab batch generation and retry audit log plate"
      >
        <rect width="560" height="320" fill="#F5F5F2" className="dark:fill-[#141416]" />

        <rect x="28" y="28" width="504" height="264" fill="#FFFFFF" stroke="#0E0E0F" strokeOpacity="0.16" />
        <rect x="28" y="28" width="504" height="44" fill="#0E0E0F" />
        <text x="48" y="55" fill="#EDEDEA" fontSize="12" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          VLED LAB · IIT ROPAR · DEPLOYED ON RENDER
        </text>
        <text x="512" y="55" textAnchor="end" fill="#FF3B2F" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          USED AT REAL EVENTS
        </text>

        <text x="48" y="128" fill="#0E0E0F" fontSize="42" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700">
          500+ Certificates
        </text>
        <text x="48" y="158" fill="#E82C20" fontSize="16" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          95% Manual Effort Eliminated
        </text>

        <line x1="48" y1="184" x2="512" y2="184" stroke="#0E0E0F" strokeOpacity="0.12" />
        <rect x="48" y="204" width="144" height="58" fill="#EDEDEA" />
        <text x="62" y="228" fill="#0E0E0F" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          pandas Batch
        </text>
        <text x="62" y="248" fill="#525256" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Roster CSV Parse
        </text>

        <rect x="208" y="204" width="144" height="58" fill="#EDEDEA" />
        <text x="222" y="228" fill="#0E0E0F" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          SQLAlchemy
        </text>
        <text x="222" y="248" fill="#525256" fontSize="10" fontFamily="JetBrains Mono, monospace">
          Delivery Ledger
        </text>

        <rect x="368" y="204" width="144" height="58" fill="#0E0E0F" />
        <text x="382" y="228" fill="#FF3B2F" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="600">
          Auto Retries
        </text>
        <text x="382" y="248" fill="#EDEDEA" fontSize="10" fontFamily="JetBrains Mono, monospace">
          SMTP Audit Log
        </text>
      </svg>
    );
  }

  // Fallback architectural specification plate for More Work / Archive items inside modal
  const titles: Record<string, { title: string; subtitle: string; stat: string }> = {
    sentinel: {
      title: 'SENTINEL Audit Suite',
      subtitle: '5 Audit Modules + Red-Team · Ed25519 + SHA-256 + Merkle Root',
      stat: '87 Passing Tests · Private Repo',
    },
    smartresource: {
      title: 'SmartResource',
      subtitle: 'Web · WhatsApp · Voice Intake -> 6-Step Dispatch',
      stat: 'Auto Volunteer Hand-Over · NGO Pilot Prep',
    },
    anumaan: {
      title: 'ANUMAAN · Team Maverick',
      subtitle: 'SIH 2026 PS 26054 (DRDO) · 20 Hz Engine Telemetry',
      stat: '8 Fault Modes · 0% LLM in Diagnosis',
    },
    campusconnect: {
      title: 'Campus Connect',
      subtitle: 'Flutter · Firebase · Strict Per-Event Capacity Gate',
      stat: 'Archive · In Progress',
    },
    byherside: {
      title: 'ByHerSide',
      subtitle: 'Sensor-Based Passive Distress Detection · Vite + TypeScript',
      stat: "IEEE Ideathon 2026 · Women's Safety Track · MIT",
    },
  };

  const info = titles[type] ?? titles.sentinel;

  return (
    <svg
      viewBox="0 0 560 320"
      className="h-full w-full bg-[#F5F5F2] dark:bg-[#141416]"
      role="img"
      aria-label={`${info.title} engineering specification plate`}
    >
      <rect width="560" height="320" fill="#0E0E0F" />
      <rect x="28" y="28" width="504" height="264" fill="#141416" stroke="#EDEDEA" strokeOpacity="0.16" />
      <rect x="48" y="54" width="64" height="6" fill="#E82C20" />
      <text x="48" y="132" fill="#EDEDEA" fontSize="30" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700">
        {info.title}
      </text>
      <text x="48" y="166" fill="#A1A1A6" fontSize="13" fontFamily="JetBrains Mono, monospace">
        {info.subtitle}
      </text>
      <line x1="48" y1="210" x2="512" y2="210" stroke="#EDEDEA" strokeOpacity="0.14" />
      <text x="48" y="248" fill="#FF3B2F" fontSize="13" fontFamily="JetBrains Mono, monospace" fontWeight="600">
        {info.stat}
      </text>
    </svg>
  );
}
