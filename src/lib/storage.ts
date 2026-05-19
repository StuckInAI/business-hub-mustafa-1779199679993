import type {
  Job,
  Candidate,
  Application,
  Interview,
  EmailLog,
  Notification,
  User,
  Activity,
  EmailTemplate,
} from '@/types';
import {
  SAMPLE_JOBS,
  SAMPLE_CANDIDATES,
  SAMPLE_APPLICATIONS,
  SAMPLE_INTERVIEWS,
  SAMPLE_EMAIL_LOGS,
  SAMPLE_NOTIFICATIONS,
  SAMPLE_USERS,
  SAMPLE_ACTIVITIES,
  EMAIL_TEMPLATES,
} from '@/lib/data';

function getItem<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
    return fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export function getJobs(): Job[] { return getItem('ats_jobs', SAMPLE_JOBS); }
export function setJobs(jobs: Job[]): void { setItem('ats_jobs', jobs); }

export function getCandidates(): Candidate[] { return getItem('ats_candidates', SAMPLE_CANDIDATES); }
export function setCandidates(c: Candidate[]): void { setItem('ats_candidates', c); }

export function getApplications(): Application[] { return getItem('ats_applications', SAMPLE_APPLICATIONS); }
export function setApplications(a: Application[]): void { setItem('ats_applications', a); }

export function getInterviews(): Interview[] { return getItem('ats_interviews', SAMPLE_INTERVIEWS); }
export function setInterviews(i: Interview[]): void { setItem('ats_interviews', i); }

export function getEmailLogs(): EmailLog[] { return getItem('ats_email_logs', SAMPLE_EMAIL_LOGS); }
export function setEmailLogs(e: EmailLog[]): void { setItem('ats_email_logs', e); }

export function getNotifications(): Notification[] { return getItem('ats_notifications', SAMPLE_NOTIFICATIONS); }
export function setNotifications(n: Notification[]): void { setItem('ats_notifications', n); }

export function getUsers(): User[] { return getItem('ats_users', SAMPLE_USERS); }
export function setUsers(u: User[]): void { setItem('ats_users', u); }

export function getActivities(): Activity[] { return getItem('ats_activities', SAMPLE_ACTIVITIES); }
export function setActivities(a: Activity[]): void { setItem('ats_activities', a); }

export function getEmailTemplates() { return getItem('ats_email_templates', EMAIL_TEMPLATES); }
export function setEmailTemplates(t: any[]): void { setItem('ats_email_templates', t); }

export function getCurrentUser(): User {
  return getItem('ats_current_user', SAMPLE_USERS[0]);
}
export function setCurrentUser(u: User): void {
  setItem('ats_current_user', u);
}
