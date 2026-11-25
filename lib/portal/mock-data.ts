import {
  Project,
  Milestone,
  DeliverableFile,
  ChangeRequest,
  FutureUpdate,
  ActivityEvent,
  InvoiceItem
} from '@/types/portal';

export const INITIAL_PROJECT: Project = {
  id: 'northstar-labs-growth',
  name: 'Northstar Labs',
  clientName: 'Alex Morgan',
  clientCompany: 'Northstar Labs',
  clientAvatar: 'AM',
  package: 'Growth',
  value: 2900,
  paidAmount: 1160,
  status: 'in_progress',
  statusText: 'On track',
  progressPercent: 68,
  currentPhaseText: 'Development',
  currentPhaseNumber: 4,
  totalPhases: 6,
  startDate: '26 Aug 2026',
  targetLaunchDate: '18 Sep 2026',
  pagesCompleted: 8,
  totalPages: 10,
  stagingUrl: 'https://nanhuinteractive.dev',
  stagingBuildNumber: '#NI-284',
  lastDeployedText: '23 min ago',
  nextReview: {
    title: 'Staging walkthrough',
    dateText: 'Thu, 10 Sep',
    timeText: '3:00 PM · 30 min',
    description: 'Review desktop and mobile implementation before final content integration.'
  }
};

export const INITIAL_MILESTONES: Milestone[] = [
  {
    phaseNumber: 1,
    id: 'm1',
    title: 'Scope & strategy',
    dateRange: '26–27 Aug',
    description: 'Goals, audience, page architecture, required integrations and commercial scope agreed.',
    status: 'completed',
    statusLabel: '01 · COMPLETE',
    outputLabel: 'OUTPUT',
    outputValue: 'Project brief + sitemap'
  },
  {
    phaseNumber: 2,
    id: 'm2',
    title: 'Design direction',
    dateRange: '28–31 Aug',
    description: 'Typography, visual direction, page rhythm and interaction principles approved.',
    status: 'completed',
    statusLabel: '02 · COMPLETE',
    outputLabel: 'OUTPUT',
    outputValue: 'Design direction + UI foundations'
  },
  {
    phaseNumber: 3,
    id: 'm3',
    title: 'Page design',
    dateRange: '1–4 Sep',
    description: 'Core pages designed across desktop and mobile breakpoints.',
    status: 'completed',
    statusLabel: '03 · COMPLETE',
    outputLabel: 'OUTPUT',
    outputValue: 'Approved page designs'
  },
  {
    phaseNumber: 4,
    id: 'm4',
    title: 'Development',
    dateRange: '5–11 Sep',
    description: 'Responsive build, CMS wiring, interactions, analytics and technical SEO implementation.',
    status: 'in_progress',
    statusLabel: '04 · IN PROGRESS',
    outputLabel: 'CURRENT',
    outputValue: '8 of 10 pages implemented',
    progressPercent: 68
  },
  {
    phaseNumber: 5,
    id: 'm5',
    title: 'QA & content lock',
    dateRange: '12–15 Sep',
    description: 'Cross-device testing, accessibility checks, performance pass and final content review.',
    status: 'not_started',
    statusLabel: '05 · UPCOMING',
    outputLabel: 'OUTPUT',
    outputValue: 'Launch candidate'
  },
  {
    phaseNumber: 6,
    id: 'm6',
    title: 'Launch & handover',
    dateRange: '18 Sep',
    description: 'Production deployment, analytics verification, source handover and support window begins.',
    status: 'not_started',
    statusLabel: '06 · SCHEDULED',
    outputLabel: 'OUTPUT',
    outputValue: 'Live website + handover pack'
  }
];

export const INITIAL_DELIVERABLES: DeliverableFile[] = [
  {
    id: 'd1',
    name: 'Project brief & scope',
    filename: 'northstar-project-brief-v1.pdf',
    category: 'Strategy',
    fileType: 'PDF',
    status: 'approved',
    statusLabel: 'Approved',
    updatedDate: '27 Aug'
  },
  {
    id: 'd2',
    name: 'Design direction',
    filename: 'northstar-design-direction.fig',
    category: 'Design',
    fileType: 'FIG',
    status: 'approved',
    statusLabel: 'Approved',
    updatedDate: '31 Aug'
  },
  {
    id: 'd3',
    name: 'Desktop page designs',
    filename: 'northstar-desktop-v1.4.fig',
    category: 'Design',
    fileType: 'FIG',
    status: 'approved',
    statusLabel: 'Approved',
    updatedDate: '4 Sep'
  },
  {
    id: 'd4',
    name: 'Mobile page designs',
    filename: 'northstar-mobile-v1.2.fig',
    category: 'Design',
    fileType: 'FIG',
    status: 'current',
    statusLabel: 'Current',
    updatedDate: '5 Sep'
  },
  {
    id: 'd5',
    name: 'Staging website',
    filename: 'Build NI-284',
    category: 'Development',
    fileType: 'URL',
    status: 'current',
    statusLabel: 'Current',
    updatedDate: 'Today',
    url: '/'
  },
  {
    id: 'd6',
    name: 'SEO metadata sheet',
    filename: 'seo-metadata-v0.8',
    category: 'SEO',
    fileType: 'DOC',
    status: 'current',
    statusLabel: 'Current',
    updatedDate: 'Today'
  },
  {
    id: 'd7',
    name: 'Analytics event map',
    filename: 'analytics-events-v1.json',
    category: 'Analytics',
    fileType: 'JSON',
    status: 'current',
    statusLabel: 'Current',
    updatedDate: 'Yesterday'
  },
  {
    id: 'd8',
    name: 'Production handover',
    filename: 'Generated after launch',
    category: 'Handover',
    fileType: 'ZIP',
    status: 'upcoming',
    statusLabel: 'Upcoming',
    updatedDate: '18 Sep'
  }
];

export const INITIAL_CHANGE_REQUESTS: ChangeRequest[] = [
  {
    id: 'CR-102',
    title: 'Increase contrast in pricing comparison text',
    details: 'The secondary text feels too faint on my laptop. Please increase contrast slightly without making the section visually heavy.',
    area: 'Pricing',
    type: 'Design adjustment',
    priority: 'normal',
    status: 'in-progress',
    date: 'Today · 1:44 PM'
  },
  {
    id: 'CR-101',
    title: 'Update hero CTA copy to “Book a product demo”',
    details: 'Use the more specific CTA in both desktop and mobile hero variants.',
    area: 'Homepage',
    type: 'Content change',
    priority: 'low',
    status: 'resolved',
    date: '6 Sep · 4:18 PM'
  }
];

export const INITIAL_FUTURE_UPDATES: FutureUpdate[] = [
  {
    id: 'fu-1',
    title: 'Customer stories section',
    type: 'New page / section',
    timing: 'Next quarter',
    status: 'Planning requested'
  },
  {
    id: 'fu-2',
    title: 'HubSpot lead routing integration',
    type: 'New integration',
    timing: 'Not time-sensitive',
    status: 'Quote requested'
  }
];

export const INITIAL_ACTIVITIES: ActivityEvent[] = [
  {
    id: 'a1',
    type: 'build',
    title: 'Staging build #NI-284 deployed',
    description: 'Responsive homepage, pricing module and contact interactions updated.',
    timeText: '8:42 PM',
    author: 'Nanhu Interactive',
    dateGroup: 'TODAY'
  },
  {
    id: 'a2',
    type: 'comment',
    title: 'Change request #CR-102 moved to In progress',
    description: '“Increase contrast in the pricing comparison text.”',
    timeText: '2:18 PM',
    author: 'Nanhu Interactive',
    dateGroup: 'TODAY'
  },
  {
    id: 'a3',
    type: 'user',
    title: 'Change request #CR-102 submitted',
    description: 'Pricing · Design adjustment · Normal priority',
    timeText: '1:44 PM',
    author: 'Alex Morgan',
    dateGroup: 'TODAY'
  },
  {
    id: 'a4',
    type: 'file',
    title: 'Design system v1.2 uploaded',
    description: 'Typography scale, spacing tokens and component states updated.',
    timeText: '7:06 PM',
    author: 'Nanhu Interactive',
    dateGroup: 'YESTERDAY'
  },
  {
    id: 'a5',
    type: 'milestone',
    title: 'Page design milestone approved',
    description: 'Desktop and mobile page designs marked complete.',
    timeText: '11:32 AM',
    author: 'Alex Morgan',
    dateGroup: 'YESTERDAY'
  },
  {
    id: 'a6',
    type: 'milestone',
    title: 'Development phase started',
    description: 'Approved designs moved into production implementation.',
    timeText: '4 Sep',
    author: 'Nanhu Interactive',
    dateGroup: '4 SEP'
  }
];

export const INITIAL_INVOICES: InvoiceItem[] = [
  {
    id: 'inv-1',
    title: 'Kickoff deposit',
    description: '40% · Invoice NI-2608-14',
    amount: 1160,
    status: 'paid',
    dueDate: '26 Aug'
  },
  {
    id: 'inv-2',
    title: 'Staging milestone',
    description: '40% · Issued after staging review',
    amount: 1160,
    status: 'upcoming',
    dueDate: '11 Sep'
  },
  {
    id: 'inv-3',
    title: 'Launch balance',
    description: '20% · Due before production handover',
    amount: 580,
    status: 'upcoming',
    dueDate: '18 Sep'
  }
];

export const INITIAL_VOICE_MESSAGES = [
  {
    id: 'vm-1',
    sender: 'founder' as const,
    authorName: 'Nitin Kumar (Lead Developer)',
    title: 'Staging Build Walkthrough & Shader Performance',
    durationSeconds: 42,
    durationText: '0:42',
    createdAt: 'Today at 10:15 AM',
    areaTag: 'Interactive Staging',
    transcription: 'Hey Alex, just pushed staging build #NI-284 with the responsive WebGL background and custom mobile gestures. Everything is clocking 100/100 on PageSpeed. Let me know what you think of the header transitions.',
    status: 'reviewed' as const
  },
  {
    id: 'vm-2',
    sender: 'client' as const,
    authorName: 'Alex Morgan',
    title: 'Feedback on Pricing Cards & Mobile Alignment',
    durationSeconds: 28,
    durationText: '0:28',
    createdAt: 'Yesterday at 4:30 PM',
    areaTag: 'Pricing & Scope',
    transcription: 'Hi Nitin, love the staging build! On mobile screens, could we adjust the annual billing discount pill to be slightly more prominent? Everything else looks great.',
    status: 'reviewed' as const
  }
];

