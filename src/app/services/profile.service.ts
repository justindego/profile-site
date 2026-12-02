import { Injectable } from '@angular/core';
import { ContactDetails } from '../models/contact.model';
import { Pedal } from '../models/pedal.model';
import { Project, ProjectKind, ProjectStatus } from '../models/project.model';
import { ReceiptStep, ReceiptStepInfo, SampleReceipt } from '../models/receipt-demo.model';
import { SkillGroup } from '../models/skill-group.model';
import { TimelineEntry } from '../models/timeline-entry.model';

/**
 * All the site's content lives here, so changing the CV means editing this one file.
 * Components read from it; none of them hard-code content.
 */
@Injectable({ providedIn: 'root' })
export class ProfileService {
  readonly pedals: Pedal[] = [
    { id: 'angular', name: 'Angular', kind: 'Front end', knobAngle: -60 },
    { id: 'dotnet', name: '.NET', kind: 'Back end', knobAngle: -20 },
    { id: 'sql', name: 'SQL', kind: 'Data', knobAngle: 10 },
    { id: 'mobile', name: 'Mobile', kind: 'RN · Kotlin', knobAngle: -40 },
    { id: 'cpp', name: 'C++ DSP', kind: 'Real-time', knobAngle: 30 },
    { id: 'ai', name: 'AI', kind: 'LLMs', knobAngle: -10 },
  ];

  readonly projects: Project[] = [
    {
      title: 'Budget Buddy',
      where: 'Personal',
      kind: ProjectKind.Personal,
      status: ProjectStatus.InDevelopment,
      stack: ['mobile', 'sql', 'ai'],
      summary:
        'A shared household budget for couples that stays in sync live across both phones. Scan a slip, or type "I spent R320 at Checkers", and it lands on the right line.',
      tags: ['React Native', 'Expo', 'TypeScript', 'Supabase', 'PostgreSQL', 'Gemini', 'Zod'],
      details: [
        'Gemini vision reads slips and Google Pay / Samsung Pay screenshots. Zod validates every extraction.',
        'A separate classifier returns a category with a probability. Above 0.8 it is pre-selected, below that you choose.',
        'Postgres row-level security, Realtime sync, and one transaction per receipt so a double tap cannot count it twice.',
        'Budget months run from payday to payday. AI keys and prompts stay in server-side Edge Functions.',
      ],
    },
    {
      title: 'Pi-FX',
      where: 'Personal',
      kind: ProjectKind.Personal,
      status: ProjectStatus.InDevelopment,
      stack: ['cpp', 'mobile'],
      summary:
        'A guitar multi-effects pedal on a Raspberry Pi, using Neural Amp Modeler amp captures, a touchscreen and MIDI foot control.',
      tags: ['C++', 'Kotlin', 'Android NDK', 'JNI', 'NAM', 'Raspberry Pi', 'MIDI'],
      details: [
        'Native C++ engine with NAM models, impulse-response cabinets, built-in effects and a tuner.',
        'A working Android practice app over a USB audio interface, with a Kotlin + JNI bridge to the engine.',
        'Signal chains, presets and up to ten scenes per preset, with a full touch UI design spec.',
      ],
    },
    {
      title: 'MWB Client for Android',
      where: 'Personal',
      kind: ProjectKind.Personal,
      status: ProjectStatus.Live,
      stack: ['mobile'],
      summary:
        "Lets PowerToys' Mouse Without Borders on a Windows PC drive an Android phone or tablet, with no root and nothing extra on the PC.",
      tags: ['Kotlin', 'Android', 'TCP', 'AES-256', 'PBKDF2'],
      details: [
        "Implements MWB's own protocol from the PowerToys source, including encrypted streams and the challenge handshake.",
        'Detects old and new protocol versions from the first bytes the PC sends.',
        'Turns mouse and keys into gestures and text input through an accessibility service.',
      ],
    },
    {
      title: 'HSEC Online',
      where: 'Saryx Engineering Group',
      kind: ProjectKind.Work,
      status: ProjectStatus.Live,
      stack: ['angular', 'dotnet', 'sql'],
      summary:
        "Full-stack feature and maintenance work on Saryx's health, safety and compliance SaaS platform, covering the web app, API, database and reports.",
      tags: ['PrimeNG', 'SQL Server', 'SSRS'],
      details: [],
    },
    {
      title: 'TMP 2.0',
      where: 'Saryx Engineering Group',
      kind: ProjectKind.Work,
      status: ProjectStatus.Live,
      stack: ['angular', 'dotnet', 'sql'],
      summary:
        'A training management platform for training centres to run training events and manage trainees, assessments, certification and reporting. It also runs a public course catalogue.',
      tags: ['Angular 16', 'PrimeNG', 'ASP.NET Core 8', 'Dapper', 'SQL Server', 'SignalR'],
      details: [],
    },
    {
      title: 'WordPress → Angular',
      where: 'Saryx Engineering Group',
      kind: ProjectKind.Work,
      status: ProjectStatus.Live,
      stack: ['angular'],
      summary:
        "Moved three company marketing sites off WordPress into one Angular workspace with shared components, then rebuilt Saryx.com in Angular 20 from the design team's Framer prototype.",
      tags: ['Angular 16 → 20', 'Signals', 'Zoneless', 'ngx-translate', 'Accessibility'],
      details: [],
    },
    {
      title: 'RBCT system rewrite',
      where: 'Client project',
      kind: ProjectKind.Work,
      status: ProjectStatus.Live,
      stack: ['angular', 'dotnet', 'sql'],
      summary:
        'An incremental migration from AngularJS and .NET Framework 4.5 to Angular 16 and .NET 5, done while the business kept running. It included a shareholder survey and a dozing planner.',
      tags: ['AngularJS → Angular', '.NET 5', 'Oracle'],
      details: [],
    },
    {
      title: 'Wedding invitation',
      where: 'Personal',
      kind: ProjectKind.Personal,
      status: ProjectStatus.Live,
      stack: ['angular'],
      summary: 'An invitation and RSVP site with automatic deploys through GitHub Actions.',
      tags: ['PrimeNG', 'Firebase', 'Firestore'],
      details: [],
    },
  ];

  readonly timeline: TimelineEntry[] = [
    {
      when: 'May 2021 – now',
      title: 'Saryx Engineering Group',
      roles: ['Junior Developer · 2021', 'Intermediate Developer · Sep 2024'],
      description:
        "Full-stack development and maintenance of the company's own products and bespoke client systems. Angular + PrimeNG front ends, ASP.NET Core APIs and SQL Server / Oracle data layers, with SSRS reporting. I work directly with clients on requirements and demos, and ship through code review, automated tests and a QA-to-production release process.",
    },
    {
      when: '2019 – 2020',
      title: 'Richards Bay Community Church',
      roles: ['AV Manager'],
      description: 'Video editing in Premiere Pro, graphic design and live audio engineering.',
    },
    {
      when: '2017 – 2019',
      title: 'Richards Bay Christian School',
      roles: ['IT Assistant'],
      description: 'Windows Server and network administration, PC and laptop maintenance.',
    },
    {
      when: '2016 – 2022',
      title: 'BSc IT · Richfield Graduate Institute of Technology',
      roles: [],
      description:
        'Final project: SalesShelf, a wholesale sales app on .NET 7, Angular 14 and SQL Server. Also Microsoft Certified: Azure Fundamentals (2024).',
    },
  ];

  readonly skillGroups: SkillGroup[] = [
    {
      title: 'Front end',
      skills: ['Angular', 'AngularJS', 'PrimeNG', 'RxJS', 'Signals', 'React', 'Next.js', 'Vue.js', 'Tailwind CSS'],
    },
    {
      title: 'Back end & data',
      skills: ['C# / .NET 8', 'ASP.NET Core', 'Dapper', 'SignalR', 'SQL Server', 'Oracle · PL/SQL', 'PostgreSQL', 'SSRS'],
    },
    {
      title: 'Mobile & embedded',
      skills: ['React Native · Expo', 'Kotlin', 'Android NDK / JNI', 'C++', 'Raspberry Pi', 'Audio DSP'],
    },
    {
      title: 'Cloud, tools & AI',
      skills: ['Azure', 'Azure DevOps', 'Supabase', 'Firebase', 'GitHub Actions', 'Playwright', 'Claude Code', 'GitHub Copilot'],
    },
  ];

  readonly contact: ContactDetails = {
    email: 'justindegois@gmail.com',
    githubUrl: 'https://github.com/justindego',
    githubLabel: 'github.com/justindego',
    linkedinUrl: 'https://www.linkedin.com/in/justin-de-gois',
    linkedinLabel: 'linkedin.com/in/justin-de-gois',
    cvUrl: 'Justin-De-Gois-CV.pdf',
    cvFileName: 'Justin-De-Gois-CV.pdf',
  };

  readonly receiptSteps: ReceiptStepInfo[] = [
    { step: ReceiptStep.PhotoIn, title: 'Photo in', description: 'A till slip, photographed on a phone' },
    { step: ReceiptStep.Read, title: 'Read', description: 'Gemini vision transcribes it' },
    { step: ReceiptStep.Extract, title: 'Extract', description: 'Fields pulled out and validated' },
    { step: ReceiptStep.Classify, title: 'Classify', description: 'Categories scored with probabilities' },
    { step: ReceiptStep.Confirm, title: 'Confirm', description: 'A person checks it, then one transaction writes it' },
  ];

  /** Matches Budget Buddy's CONFIDENCE_THRESHOLD. */
  readonly confidenceThreshold = 0.8;

  readonly sampleReceipt: SampleReceipt = {
    transcript: [
      '   CHECKERS  ·  MEER EN SEE',
      '   21/11/2026         14:32',
      '  --------------------------',
      '  FULL CREAM MILK 2L   34.99',
      '  BROWN BREAD 700G     19.99',
      '  FREE RANGE EGGS 18   69.99',
      '  BANANAS /KG          27.48',
      '  CHICKEN BRAAI PACK  139.99',
      '  DISHWASH LIQUID 750  42.99',
      '  ... 8 more items',
      '  --------------------------',
      '  TOTAL              R486.40',
      '  CARD **** 0417',
    ].join('\n'),
    merchant: 'Checkers',
    date: '2026-11-21',
    total: 486.4,
    itemCount: 14,
    scores: [
      { category: 'Groceries', probability: 0.91 },
      { category: 'Household', probability: 0.06 },
      { category: 'Unmatched', probability: 0.03 },
    ],
    categories: ['Groceries', 'Household', 'Eating out'],
    budgetLines: ['Weekly shop', 'Top-up shop'],
  };
}
