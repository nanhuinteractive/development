import {
  Project,
  Milestone,
  DeliverableFile,
  ChangeRequest,
  FutureUpdate,
  ActivityEvent,
  InvoiceItem,
  VoiceMessage
} from '@/types/portal';
import {
  INITIAL_PROJECT,
  INITIAL_MILESTONES,
  INITIAL_DELIVERABLES,
  INITIAL_CHANGE_REQUESTS,
  INITIAL_FUTURE_UPDATES,
  INITIAL_ACTIVITIES,
  INITIAL_INVOICES,
  INITIAL_VOICE_MESSAGES
} from './mock-data';
import { SupabasePortalRepository } from './supabase-repository';

export interface IPortalRepository {
  getProject(projectId?: string): Promise<Project | null>;
  getAllProjects(): Promise<Project[]>;
  updateProject(id: string, updates: Partial<Project>): Promise<void>;
  getMilestones(projectId?: string): Promise<Milestone[]>;
  updateMilestone(id: string, updates: Partial<Milestone>): Promise<void>;
  getDeliverables(projectId?: string): Promise<DeliverableFile[]>;
  getChangeRequests(projectId?: string): Promise<ChangeRequest[]>;
  updateChangeRequestStatus(id: string, status: string): Promise<void>;
  createChangeRequest(input: Omit<ChangeRequest, 'id' | 'status' | 'date'>): Promise<ChangeRequest>;
  getFutureUpdates(): Promise<FutureUpdate[]>;
  createFutureUpdate(input: Omit<FutureUpdate, 'id' | 'status'>): Promise<FutureUpdate>;
  getActivities(projectId?: string): Promise<ActivityEvent[]>;
  createActivity(projectId: string, title: string, description: string, type?: string): Promise<void>;
  getInvoices(projectId?: string): Promise<InvoiceItem[]>;
  getVoiceMessages(projectId?: string): Promise<VoiceMessage[]>;
  createVoiceMessage(input: Omit<VoiceMessage, 'id' | 'createdAt' | 'status'>): Promise<VoiceMessage>;
  deleteVoiceMessage(id: string): Promise<void>;
  provisionClientWorkspace(payload: any): Promise<any>;
}

const STORAGE_KEYS = {
  PROJECTS: 'nanhuDemoProjects',
  CHANGE_REQUESTS: 'nanhuDemoChangeRequests',
  FUTURE_UPDATES: 'nanhuDemoFutureUpdates',
  VOICE_MESSAGES: 'nanhuDemoVoiceMessages',
  ACTIVITIES: 'nanhuDemoActivities',
  MILESTONES: 'nanhuDemoMilestones',
};

export class LocalStoragePortalRepository implements IPortalRepository {
  async getProject(projectId?: string): Promise<Project> {
    const all = await this.getAllProjects();
    if (projectId) {
      const found = all.find(p => p.id === projectId);
      if (found) return found;
    }
    return all[0] || INITIAL_PROJECT;
  }

  async getAllProjects(): Promise<Project[]> {
    if (typeof window === 'undefined') return [INITIAL_PROJECT];
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PROJECTS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return [INITIAL_PROJECT];
  }

  async updateProject(id: string, updates: Partial<Project>): Promise<void> {
    const all = await this.getAllProjects();
    const updated = all.map(p => p.id === id ? { ...p, ...updates } : p);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(updated));
    }
  }

  async getMilestones(): Promise<Milestone[]> {
    if (typeof window === 'undefined') return INITIAL_MILESTONES;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.MILESTONES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback
    }
    return INITIAL_MILESTONES;
  }

  async updateMilestone(id: string, updates: Partial<Milestone>): Promise<void> {
    const all = await this.getMilestones();
    const updated = all.map(m => m.id === id ? { ...m, ...updates } : m);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.MILESTONES, JSON.stringify(updated));
    }
  }

  async getDeliverables(): Promise<DeliverableFile[]> {
    return INITIAL_DELIVERABLES;
  }

  async getChangeRequests(): Promise<ChangeRequest[]> {
    if (typeof window === 'undefined') return INITIAL_CHANGE_REQUESTS;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CHANGE_REQUESTS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // fallback
    }
    return INITIAL_CHANGE_REQUESTS;
  }

  async updateChangeRequestStatus(id: string, status: string): Promise<void> {
    const all = await this.getChangeRequests();
    const updated = all.map(cr => cr.id === id ? { ...cr, status: status as any } : cr);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.CHANGE_REQUESTS, JSON.stringify(updated));
    }
  }

  async createChangeRequest(input: Omit<ChangeRequest, 'id' | 'status' | 'date'>): Promise<ChangeRequest> {
    const current = await this.getChangeRequests();
    const newId = `CR-${103 + current.length}`;
    const newRequest: ChangeRequest = {
      ...input,
      id: newId,
      status: 'open',
      date: 'Just now'
    };
    const updated = [newRequest, ...current];
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.CHANGE_REQUESTS, JSON.stringify(updated));
      } catch {
        // fallback
      }
    }
    return newRequest;
  }

  async getFutureUpdates(): Promise<FutureUpdate[]> {
    if (typeof window === 'undefined') return INITIAL_FUTURE_UPDATES;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FUTURE_UPDATES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // fallback
    }
    return INITIAL_FUTURE_UPDATES;
  }

  async createFutureUpdate(input: Omit<FutureUpdate, 'id' | 'status'>): Promise<FutureUpdate> {
    const current = await this.getFutureUpdates();
    const newId = `UPD-${101 + current.length}`;
    const newUpdate: FutureUpdate = {
      ...input,
      id: newId,
      status: 'proposed'
    };
    const updated = [newUpdate, ...current];
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.FUTURE_UPDATES, JSON.stringify(updated));
      } catch {
        // fallback
      }
    }
    return newUpdate;
  }

  async getActivities(): Promise<ActivityEvent[]> {
    if (typeof window === 'undefined') return INITIAL_ACTIVITIES;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ACTIVITIES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // fallback
    }
    return INITIAL_ACTIVITIES;
  }

  async createActivity(projectId: string, title: string, description: string, type: string = 'build'): Promise<void> {
    const current = await this.getActivities();
    const newAct: ActivityEvent = {
      id: `act-${Date.now()}`,
      type: type as any,
      title,
      description,
      timeText: 'Just now',
      author: 'Lead Developer',
      dateGroup: 'TODAY',
    };
    const updated = [newAct, ...current];
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(updated));
    }
  }

  async getInvoices(): Promise<InvoiceItem[]> {
    return INITIAL_INVOICES;
  }

  async getVoiceMessages(): Promise<VoiceMessage[]> {
    if (typeof window === 'undefined') return INITIAL_VOICE_MESSAGES;
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.VOICE_MESSAGES);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // fallback
    }
    return INITIAL_VOICE_MESSAGES;
  }

  async createVoiceMessage(input: Omit<VoiceMessage, 'id' | 'createdAt' | 'status'>): Promise<VoiceMessage> {
    const current = await this.getVoiceMessages();
    const newId = `vm-${Date.now()}`;
    const newMsg: VoiceMessage = {
      ...input,
      id: newId,
      status: 'sent',
      createdAt: 'Just now'
    };
    const updated = [newMsg, ...current];
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.VOICE_MESSAGES, JSON.stringify(updated));
      } catch {
        // fallback
      }
    }
    return newMsg;
  }

  async deleteVoiceMessage(id: string): Promise<void> {
    const current = await this.getVoiceMessages();
    const updated = current.filter(m => m.id !== id);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEYS.VOICE_MESSAGES, JSON.stringify(updated));
      } catch {
        // fallback
      }
    }
  }

  async provisionClientWorkspace(payload: any): Promise<any> {
    const all = await this.getAllProjects();
    const newProject: Project = {
      id: `proj-${Date.now()}`,
      name: payload.project_name || 'New Client Website',
      clientName: payload.display_name || payload.company_name || 'Client Partner',
      clientCompany: payload.company_name || 'Client Org',
      clientAvatar: (payload.display_name || payload.company_name || 'CP').slice(0, 2).toUpperCase(),
      package: payload.package_name || 'Growth',
      value: Number(payload.total_price) || 2900,
      paidAmount: 0,
      status: 'scheduled',
      statusText: 'ONBOARDING',
      progressPercent: 10,
      currentPhaseText: 'Onboarding & Scope',
      currentPhaseNumber: 1,
      totalPhases: 10,
      startDate: payload.start_date || 'Today',
      targetLaunchDate: payload.target_launch_date || 'TBD',
      pagesCompleted: 0,
      totalPages: 10,
      stagingUrl: 'https://staging.nanhuinteractive.dev',
      stagingBuildNumber: '#NI-101',
      lastDeployedText: 'Not deployed yet',
      nextReview: {
        title: 'Kickoff & Strategy Session',
        dateText: 'Upcoming',
        timeText: '11:00 AM',
        description: 'Review architecture, branding, and required page scope.',
      },
    };

    const updated = [newProject, ...all];
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(updated));
    }
    return { success: true, project: newProject };
  }
}

export const portalRepository: IPortalRepository = new SupabasePortalRepository();
