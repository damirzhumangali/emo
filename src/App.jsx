import Footer from './components/Footer';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import Platform from './components/Platform';
import WhyHealthAssist from './components/WhyHealthAssist';

const processSteps = [
  {
    number: '01',
    title: 'Patient data input',
    description:
      'Structured intake of vitals, history, and chief complaint through secure clinical forms or EHR integration.',
  },
  {
    number: '02',
    title: 'AI symptom analysis',
    description:
      'Medical AI cross-references symptoms against indexed records, evidence-based guidelines, and live clinical signals.',
  },
  {
    number: '03',
    title: 'Doctor review',
    description:
      'Clinicians receive ranked differential suggestions with confidence cues, citations, and room for human override.',
  },
  {
    number: '04',
    title: 'Clinical decision support',
    description:
      'Treatment pathways, medication alerts, and referral prompts surface automatically to support the final decision.',
  },
];

const advantageStats = [
  {
    value: '4',
    suffix: 'x',
    label: 'Faster average triage time',
  },
  {
    value: '98',
    suffix: '%',
    label: 'Diagnostic suggestion accuracy',
  },
  {
    value: '0',
    suffix: '',
    label: 'Breaches with privacy-first governance',
  },
];

const advantages = [
  {
    number: '01',
    title: 'Faster triage',
    description:
      'Reduce waiting room bottlenecks and prioritize critical cases before a physician steps into the room.',
  },
  {
    number: '02',
    title: 'Smart recommendations',
    description:
      'Evidence-ranked suggestions stay aligned with current clinical pathways and continuously updated medical logic.',
  },
  {
    number: '03',
    title: 'Secure patient data',
    description:
      'End-to-end encryption, governed access, audit trails, and deployment flexibility come built in.',
  },
  {
    number: '04',
    title: 'Software + robotics integration',
    description:
      'Connect diagnostic devices, imaging systems, and robotics workflows through one intelligent operating surface.',
  },
];

const platformPanels = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    title: 'Clinical dashboard',
    description:
      'A real-time command center for active cases, AI alerts, clinician workload, and escalation queues in one view.',
    features: [
      'Real-time patient queue management',
      'Department-wide risk scoring',
      'Shift handoff summaries',
      'Integrated medication alerts',
    ],
    visual: 'dashboard',
  },
  {
    id: 'assistant',
    label: 'AI Assistant',
    title: 'AI assistant',
    description:
      'A conversational clinical layer trained to answer in natural language with evidence-cited reasoning and next steps.',
    features: [
      'Natural language diagnostic queries',
      'Evidence-cited answers',
      'Drug interaction guidance',
      'Procedural support mode',
    ],
    visual: 'assistant',
  },
  {
    id: 'history',
    label: 'Patient History',
    title: 'Patient history',
    description:
      'Longitudinal patient records with highlighted anomalies, trend detection, and predictive signals across years of care.',
    features: [
      'Unified timeline across providers',
      'AI-detected condition trends',
      'Automated coding and tagging',
      'FHIR-compatible export',
    ],
    visual: 'history',
  },
  {
    id: 'analytics',
    label: 'Analytics',
    title: 'Analytics',
    description:
      'Operational and clinical analytics that convert patient activity into resource insight, outcome tracking, and model performance.',
    features: [
      'Outcome tracking by cohort',
      'Readmission risk modeling',
      'Resource utilization reports',
      'Executive-ready exports',
    ],
    visual: 'analytics',
  },
];

function SectionDivider() {
  return <div className="section-divider" aria-hidden="true" />;
}

function App() {
  return (
    <>
      <Hero />
      <SectionDivider />
      <main>
        <HowItWorks steps={processSteps} />
        <SectionDivider />
        <WhyHealthAssist stats={advantageStats} items={advantages} />
        <SectionDivider />
        <Platform panels={platformPanels} />
      </main>
      <Footer />
    </>
  );
}

export default App;
