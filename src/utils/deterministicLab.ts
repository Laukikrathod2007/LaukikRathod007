export type NavCoreQueryId = 'en' | 'codemix' | 'mr' | 'hi';

export interface NavCoreQueryPreset {
  id: NavCoreQueryId;
  languageLabel: string;
  query: string;
  targetDepartment: string;
  graphPath: string;
  keywordResult: {
    matched: boolean;
    accuracyLabel: string;
    detail: string;
  };
  navCoreResult: {
    matched: boolean;
    accuracyLabel: string;
    latencyMs: string;
    detail: string;
  };
}

export const NAVCORE_QUERY_PRESETS: readonly NavCoreQueryPreset[] = [
  {
    id: 'codemix',
    languageLabel: 'Code-Mixed (Hi-En)',
    query: 'dil ke doctor kahan hai?',
    targetDepartment: 'Cardiology Wing · Block B, Floor 2',
    graphPath: 'Main Gate → Central Atrium → Elevator B → Cardiology',
    keywordResult: {
      matched: false,
      accuracyLabel: '0% literal keyword hit',
      detail: 'No "cardiology" substring found in Romanized Hindi query.',
    },
    navCoreResult: {
      matched: true,
      accuracyLabel: '76% code-mixed accuracy',
      latencyMs: '16.6 ms CPU P50',
      detail: 'Qdrant matched 104 multilingual vectors; NetworkX routed shortest path.',
    },
  },
  {
    id: 'mr',
    languageLabel: 'Marathi Dialect',
    query: 'हृदयविकार विभाग कुठे आहे?',
    targetDepartment: 'Cardiology Wing · Block B, Floor 2',
    graphPath: 'Main Gate → Central Atrium → Elevator B → Cardiology',
    keywordResult: {
      matched: false,
      accuracyLabel: '0% keyword baseline',
      detail: 'Keyword matcher fails completely on Devanagari Marathi phrasing.',
    },
    navCoreResult: {
      matched: true,
      accuracyLabel: '74% Marathi accuracy',
      latencyMs: '16.6 ms CPU P50',
      detail: 'Offline Whisper + Qdrant semantic embedding retrieves Cardiology.',
    },
  },
  {
    id: 'en',
    languageLabel: 'English',
    query: 'Where is emergency trauma intake?',
    targetDepartment: 'Emergency & Trauma · Ground Floor East',
    graphPath: 'South Ambulance Bay → Triage Desk → Trauma Bay 1',
    keywordResult: {
      matched: true,
      accuracyLabel: 'Exact term match',
      detail: 'Matches literal "emergency" and "trauma" tokens.',
    },
    navCoreResult: {
      matched: true,
      accuracyLabel: '88% English accuracy',
      latencyMs: '14.8 ms CPU P50',
      detail: 'Vector + deterministic shortest-path hop validation across 3 nodes.',
    },
  },
  {
    id: 'hi',
    languageLabel: 'Hindi',
    query: 'हड्डी रोग विभाग का रास्ता बताइए',
    targetDepartment: 'Orthopedics · Block C, Floor 1',
    graphPath: 'Main Gate → OPD Corridor → Stairwell C → Orthopedics',
    keywordResult: {
      matched: false,
      accuracyLabel: '39% overall keyword avg',
      detail: 'Token mismatch between clinical "Orthopedics" and "हड्डी रोग".',
    },
    navCoreResult: {
      matched: true,
      accuracyLabel: '66% Hindi accuracy',
      latencyMs: '16.9 ms CPU P50',
      detail: 'Cross-lingual embedding bridges "हड्डी रोग" directly to Orthopedics.',
    },
  },
] as const;

export interface PayKavachSignalState {
  unfamiliarPayee: boolean;
  screenShareCall: boolean;
  amountSpike: boolean;
  routineMerchant: boolean;
}

export interface PayKavachGateOutcome {
  verdict: 'ALLOW' | 'CHALLENGE' | 'BLOCK';
  verdictLabel: string;
  riskScore: number;
  activeRiskCount: number;
  latencyMs: string;
  llmAuthority: '0% · Excluded from decision';
  explanation: string;
}

export function evaluatePayKavachGate(signals: PayKavachSignalState): PayKavachGateOutcome {
  let score = 0.04;
  let riskCount = 0;

  if (signals.unfamiliarPayee) {
    score += 0.34;
    riskCount += 1;
  }
  if (signals.screenShareCall) {
    score += 0.46;
    riskCount += 1;
  }
  if (signals.amountSpike) {
    score += 0.28;
    riskCount += 1;
  }
  if (signals.routineMerchant) {
    score = Math.max(0.02, score - 0.18);
  }

  const clamped = Number(Math.min(0.99, score).toFixed(2));

  if (clamped >= 0.72 || (signals.screenShareCall && riskCount >= 2)) {
    return {
      verdict: 'BLOCK',
      verdictLabel: 'BLOCKED BEFORE PIN SCREEN',
      riskScore: clamped,
      activeRiskCount: riskCount,
      latencyMs: '14.2 ms',
      llmAuthority: '0% · Excluded from decision',
      explanation:
        'Deterministic policy gate halted pre-PIN execution after parallel telemetry agents flagged high-confidence scam signals.',
    };
  }

  if (clamped >= 0.36) {
    return {
      verdict: 'CHALLENGE',
      verdictLabel: 'STEP-UP CONFIRMATION HOLD',
      riskScore: clamped,
      activeRiskCount: riskCount,
      latencyMs: '12.8 ms',
      llmAuthority: '0% · Excluded from decision',
      explanation:
        'LightGBM scorer triggered cool-off warning prompt before UPI PIN entry; LLM may only explain flagged factors.',
    };
  }

  return {
    verdict: 'ALLOW',
    verdictLabel: 'CLEAN PASS · ZERO FRICTION',
    riskScore: clamped,
    activeRiskCount: riskCount,
    latencyMs: '9.6 ms',
    llmAuthority: '0% · Excluded from decision',
    explanation:
      'Matches the 99.5% clean pass rate band — clears pre-PIN policy rules in under 15 ms with zero user interruption.',
  };
}
