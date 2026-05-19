export type UserRole = 'admin' | 'recruiter' | 'hiring_manager' | 'interviewer';

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
};

export type JobStatus = 'draft' | 'open' | 'paused' | 'closed';

export type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'full_time' | 'part_time' | 'contract' | 'internship';
  status: JobStatus;
  description: string;
  requirements: string[];
  salary_min?: number;
  salary_max?: number;
  recruiter_id: string;
  hiring_manager_id: string;
  created_at: string;
  updated_at: string;
  applicant_count: number;
  pipeline_stages: PipelineStage[];
  is_public: boolean;
};

export type PipelineStage = {
  id: string;
  name: string;
  order: number;
  color: string;
  is_fixed: boolean;
};

export type ApplicationStatus = 'active' | 'rejected' | 'withdrawn' | 'hired';

export type Application = {
  id: string;
  job_id: string;
  candidate_id: string;
  stage_id: string;
  status: ApplicationStatus;
  applied_at: string;
  updated_at: string;
  source: string;
  notes: string;
  rating: number;
  tags: string[];
  resume_url?: string;
};

export type Candidate = {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone?: string;
  location?: string;
  linkedin_url?: string;
  portfolio_url?: string;
  skills: string[];
  experience_years: number;
  created_at: string;
  avatar?: string;
};

export type InterviewType = 'phone' | 'video' | 'in_person' | 'technical' | 'panel';

export type Interview = {
  id: string;
  application_id: string;
  job_id: string;
  candidate_id: string;
  interviewer_ids: string[];
  type: InterviewType;
  title: string;
  scheduled_at: string;
  duration_minutes: number;
  location?: string;
  meeting_link?: string;
  status: 'scheduled' | 'completed' | 'cancelled' | 'rescheduled';
  feedback?: InterviewFeedback[];
  notes?: string;
  calendar_event_id?: string;
};

export type InterviewFeedback = {
  interviewer_id: string;
  rating: number;
  recommendation: 'strong_yes' | 'yes' | 'neutral' | 'no' | 'strong_no';
  strengths: string;
  weaknesses: string;
  notes: string;
  submitted_at: string;
};

export type EmailTemplate = {
  id: string;
  name: string;
  subject: string;
  body: string;
  category: 'application' | 'interview' | 'offer' | 'rejection' | 'general';
  variables: string[];
};

export type EmailLog = {
  id: string;
  template_id?: string;
  to: string;
  subject: string;
  body: string;
  sent_at: string;
  status: 'sent' | 'failed' | 'pending';
  application_id?: string;
  candidate_id?: string;
};

export type Activity = {
  id: string;
  type: string;
  description: string;
  user_id: string;
  entity_type: 'job' | 'application' | 'candidate' | 'interview';
  entity_id: string;
  created_at: string;
};

export type Notification = {
  id: string;
  user_id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  created_at: string;
  link?: string;
};

export type AnalyticsData = {
  total_jobs: number;
  open_jobs: number;
  total_applications: number;
  total_candidates: number;
  hired_this_month: number;
  avg_time_to_hire: number;
  pipeline_conversion: PipelineConversion[];
  applications_by_month: MonthlyData[];
  source_breakdown: SourceData[];
  recruiter_performance: RecruiterPerformance[];
};

export type PipelineConversion = {
  stage: string;
  count: number;
  conversion_rate: number;
};

export type MonthlyData = {
  month: string;
  applications: number;
  hired: number;
  rejected: number;
};

export type SourceData = {
  source: string;
  count: number;
  percentage: number;
};

export type RecruiterPerformance = {
  recruiter_id: string;
  name: string;
  jobs_managed: number;
  total_applications: number;
  hired: number;
  avg_time_to_hire: number;
};
