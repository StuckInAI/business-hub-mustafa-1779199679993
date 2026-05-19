import { useState, useCallback } from 'react';
import type {
  Job,
  Candidate,
  Application,
  Interview,
  User,
  EmailLog,
  Notification,
  Activity,
} from '@/types';
import {
  getJobs, setJobs,
  getCandidates, setCandidates,
  getApplications, setApplications,
  getInterviews, setInterviews,
  getEmailLogs, setEmailLogs,
  getNotifications, setNotifications,
  getUsers, setUsers,
  getActivities, setActivities,
  getEmailTemplates, setEmailTemplates,
  getCurrentUser, setCurrentUser,
} from '@/lib/storage';
import { generateId } from '@/lib/utils';

export function useStore() {
  const [jobs, setJobsState] = useState<Job[]>(getJobs);
  const [candidates, setCandidatesState] = useState<Candidate[]>(getCandidates);
  const [applications, setApplicationsState] = useState<Application[]>(getApplications);
  const [interviews, setInterviewsState] = useState<Interview[]>(getInterviews);
  const [emailLogs, setEmailLogsState] = useState<EmailLog[]>(getEmailLogs);
  const [notifications, setNotificationsState] = useState<Notification[]>(getNotifications);
  const [users, setUsersState] = useState<User[]>(getUsers);
  const [activities, setActivitiesState] = useState<Activity[]>(getActivities);
  const [emailTemplates, setEmailTemplatesState] = useState<any[]>(getEmailTemplates);
  const [currentUser, setCurrentUserState] = useState<User>(getCurrentUser);

  const updateJobs = useCallback((updated: Job[]) => {
    setJobsState(updated);
    setJobs(updated);
  }, []);

  const updateCandidates = useCallback((updated: Candidate[]) => {
    setCandidatesState(updated);
    setCandidates(updated);
  }, []);

  const updateApplications = useCallback((updated: Application[]) => {
    setApplicationsState(updated);
    setApplications(updated);
  }, []);

  const updateInterviews = useCallback((updated: Interview[]) => {
    setInterviewsState(updated);
    setInterviews(updated);
  }, []);

  const updateEmailLogs = useCallback((updated: EmailLog[]) => {
    setEmailLogsState(updated);
    setEmailLogs(updated);
  }, []);

  const updateNotifications = useCallback((updated: Notification[]) => {
    setNotificationsState(updated);
    setNotifications(updated);
  }, []);

  const updateUsers = useCallback((updated: User[]) => {
    setUsersState(updated);
    setUsers(updated);
  }, []);

  const updateActivities = useCallback((updated: Activity[]) => {
    setActivitiesState(updated);
    setActivities(updated);
  }, []);

  const updateEmailTemplates = useCallback((updated: any[]) => {
    setEmailTemplatesState(updated);
    setEmailTemplates(updated);
  }, []);

  const switchUser = useCallback((user: User) => {
    setCurrentUserState(user);
    setCurrentUser(user);
  }, []);

  const addActivity = useCallback((type: string, description: string, entity_type: Activity['entity_type'], entity_id: string) => {
    const newActivity: Activity = {
      id: generateId(),
      type,
      description,
      user_id: currentUser.id,
      entity_type,
      entity_id,
      created_at: new Date().toISOString(),
    };
    const updated = [newActivity, ...activities];
    setActivitiesState(updated);
    setActivities(updated);
  }, [currentUser.id, activities]);

  const addNotification = useCallback((title: string, message: string, type: Notification['type'], link?: string) => {
    const n: Notification = {
      id: generateId(),
      user_id: currentUser.id,
      title,
      message,
      type,
      read: false,
      created_at: new Date().toISOString(),
      link,
    };
    const updated = [n, ...notifications];
    setNotificationsState(updated);
    setNotifications(updated);
  }, [currentUser.id, notifications]);

  const markNotificationRead = useCallback((id: string) => {
    const updated = notifications.map((n) => n.id === id ? { ...n, read: true } : n);
    setNotificationsState(updated);
    setNotifications(updated);
  }, [notifications]);

  const markAllNotificationsRead = useCallback(() => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    setNotificationsState(updated);
    setNotifications(updated);
  }, [notifications]);

  return {
    jobs,
    candidates,
    applications,
    interviews,
    emailLogs,
    notifications,
    users,
    activities,
    emailTemplates,
    currentUser,
    updateJobs,
    updateCandidates,
    updateApplications,
    updateInterviews,
    updateEmailLogs,
    updateNotifications,
    updateUsers,
    updateActivities,
    updateEmailTemplates,
    switchUser,
    addActivity,
    addNotification,
    markNotificationRead,
    markAllNotificationsRead,
    generateId: () => generateId(),
  };
}

export type StoreType = ReturnType<typeof useStore>;
