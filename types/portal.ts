export type ProjectStatus = 'in_progress' | 'completed' | 'on_hold' | 'scheduled';
export type MilestoneStatus = 'not_started' | 'in_progress' | 'awaiting_client' | 'completed' | 'blocked';
export type RequestType = 'Content change' | 'Design adjustment' | 'New section' | 'Functionality' | 'Bug / issue' | 'Other';
export type RequestPriority = 'low' | 'normal' | 'high' | 'urgent';
export type RequestStatus = 'open' | 'in-progress' | 'resolved';

export interface Project {
  id: string;
  name: string;
  clientName: string;
  clientCompany: string;
  clientAvatar: string;
  package: 'Foundation' | 'Growth' | 'Flagship';
  value: number;
  paidAmount: number;
  status: ProjectStatus;
  statusText: string;
  progressPercent: number;
  currentPhaseText: string;
  currentPhaseNumber: number;
  totalPhases: number;
  startDate: string;
  targetLaunchDate: string;
  pagesCompleted: number;
  totalPages: number;
  stagingUrl: string;
  stagingBuildNumber: string;
  lastDeployedText: string;
  nextReview: {
    title: string;
    dateText: string;
    timeText: string;
    description: string;
  };
}

export interface Milestone {
  phaseNumber: number;
  id: string;
  title: string;
  dateRange: string;
  description: string;
  status: MilestoneStatus;
  statusLabel: string;
  outputLabel: string;
  outputValue: string;
  progressPercent?: number;
}

export interface DeliverableFile {
  id: string;
  name: string;
  filename: string;
  category: 'Strategy' | 'Design' | 'Development' | 'SEO' | 'Analytics' | 'Handover';
  fileType: 'PDF' | 'FIG' | 'URL' | 'DOC' | 'JSON' | 'ZIP';
  status: 'approved' | 'current' | 'upcoming';
  statusLabel: string;
  updatedDate: string;
  url?: string;
}

export interface ChangeRequest {
  id: string;
  title: string;
  details: string;
  area: string;
  type: RequestType;
  priority: RequestPriority;
  status: RequestStatus;
  date: string;
  referenceUrl?: string;
  hasAttachment?: boolean;
}

export interface FutureUpdate {
  id: string;
  title: string;
  details?: string;
  type: string;
  timing: string;
  status: string;
  targetDate?: string;
  approvalPreference?: string;
}

export interface ActivityEvent {
  id: string;
  type: 'build' | 'comment' | 'file' | 'user' | 'milestone';
  title: string;
  description: string;
  timeText: string;
  author: string;
  dateGroup: 'TODAY' | 'YESTERDAY' | string;
}

export interface InvoiceItem {
  id: string;
  title: string;
  description: string;
  amount: number;
  status: 'paid' | 'upcoming' | 'overdue';
  dueDate: string;
}

export interface VoiceMessage {
  id: string;
  sender: 'client' | 'founder';
  authorName: string;
  title: string;
  durationSeconds: number;
  durationText: string;
  createdAt: string;
  audioUrl?: string;
  transcription?: string;
  areaTag?: string;
  status: 'sent' | 'reviewed' | 'in_progress';
}

