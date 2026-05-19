import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Users, DollarSign, Calendar, Edit2, Trash2, Plus, GripVertical } from 'lucide-react';
import { useAppContext } from '@/hooks/useAppContext';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import Avatar from '@/components/ui/Avatar';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { cn, formatDate, formatSalary, JOB_TYPE_LABELS, timeAgo } from '@/lib/utils';
import type { Job } from '@/types';

const STATUS_VARIANTS: Record<string, any> = {
  open: 'success', draft: 'default', paused: 'warning', closed: 'error',
};

export default function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { jobs, updateJobs, applications, candidates, users, addActivity } = useAppContext();
  const [activeTab, setActiveTab] = useState<'overview' | 'pipeline' | 'applications'>('overview');
  const [showEdit, setShowEdit] = useState(false);

  const job = jobs.find((j) => j.id === id);

  const jobApplications = useMemo(() => {
    return applications.filter((a) => a.job_id === id);
  }, [applications, id]);

  if (!job) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-slate-600 text-lg">Job not found</p>
        <Link to="/jobs" className="text-brand-600 mt-2">← Back to Jobs</Link>
      </div>
    );
  }

  const recruiter = users.find((u) => u.id === job.recruiter_id);
  const hiringManager = users.find((u) => u.id === job.hiring_manager_id);

  function getCandidateForApp(candidateId: string) {
    return candidates.find((c) => c.id === candidateId);
  }

  function handleStatusChange(status: Job['status']) {
    const updated = jobs.map((j) => j.id === job.id ? { ...j, status, updated_at: new Date().toISOString() } : j);
    updateJobs(updated);
    addActivity('job_status_change', `Job "${job.title}" status changed to ${status}`, 'job', job.id);
  }

  function handleEdit(updates: Partial<Job>) {
    const updated = jobs.map((j) => j.id === job.id ? { ...j, ...updates, updated_at: new Date().toISOString() } : j);
    updateJobs(updated);
    setShowEdit(false);
  }

  const stageMap = Object.fromEntries(job.pipeline_stages.map((s) => [s.id, s]));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link to="/jobs" className="p-2 rounded-lg hover:bg-slate-100 transition-colors">
          <ArrowLeft size={20} className="text-slate-600" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-800">{job.title}</h1>
            <Badge variant={STATUS_VARIANTS[job.status]}>{job.status}</Badge>
          </div>
          <p className="text-slate-500 text-sm mt-0.5">{job.department} · Posted {formatDate(job.created_at)}</p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={job.status}
            onChange={(e: any) => handleStatusChange(e.target.value)}
            className="px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none bg-white"
          >
            <option value="draft">Draft</option>
            <option value="open">Open</option>
            <option value="paused">Paused</option>
            <option value="closed">Closed</option>
          </select>
          <Button variant="outline" size="sm" onClick={() => setShowEdit(true)}>
            <Edit2 size={14} /> Edit
          </Button>
        </div>
      </div>

      <div className="flex gap-1 border-b border-slate-200">
        {(['overview', 'pipeline', 'applications'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'px-4 py-2.5 text-sm font-medium capitalize transition-colors',
              activeTab === tab
                ? 'text-brand-600 border-b-2 border-brand-600'
                : 'text-slate-500 hover:text-slate-700'
            )}
          >
            {tab} {tab === 'applications' && `(${jobApplications.length})`}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <h3 className="font-semibold text-slate-800 mb-3">Description</h3>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">{job.description}</p>
            </Card>
            <Card>
              <h3 className="font-semibold text-slate-800 mb-3">Requirements</h3>
              <ul className="space-y-2">
                {job.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-2 shrink-0" />
                    {req}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
          <div className="space-y-4">
            <Card>
              <h3 className="font-semibold text-slate-800 mb-4">Job Details</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-sm">
                  <MapPin size={15} className="text-slate-400" />
                  <span className="text-slate-600">{job.location}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Users size={15} className="text-slate-400" />
                  <span className="text-slate-600">{JOB_TYPE_LABELS[job.type]}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <DollarSign size={15} className="text-slate-400" />
                  <span className="text-slate-600">{formatSalary(job.salary_min, job.salary_max)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Calendar size={15} className="text-slate-400" />
                  <span className="text-slate-600">Updated {timeAgo(job.updated_at)}</span>
                </div>
              </div>
            </Card>
            <Card>
              <h3 className="font-semibold text-slate-800 mb-4">Team</h3>
              {recruiter && (
                <div className="flex items-center gap-3 mb-3">
                  <Avatar name={recruiter.name} size="sm" />
                  <div>
                    <p className="text-sm font-medium text-slate-800">{recruiter.name}</p>
                    <p className="text-xs text-slate-500">Recruiter</p>
                  </div>
                </div>
              )}
              {hiringManager && (
                <div className="flex items-center gap-3">
                  <Avatar name={hiringManager.name} size="sm" />
                  <div>
                    <p className="text-sm font-medium text-slate-800">{hiringManager.name}</p>
                    <p className="text-xs text-slate-500">Hiring Manager</p>
                  </div>
                </div>
              )}
            </Card>
            <Card>
              <h3 className="font-semibold text-slate-800 mb-2">Stats</h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <p className="text-xl font-bold text-slate-800">{jobApplications.length}</p>
                  <p className="text-xs text-slate-500">Applications</p>
                </div>
                <div className="bg-slate-50 rounded-lg p-3 text-center">
                  <p className="text-xl font-bold text-slate-800">{jobApplications.filter((a) => a.status === 'active').length}</p>
                  <p className="text-xs text-slate-500">Active</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {activeTab === 'pipeline' && (
        <Card>
          <h3 className="font-semibold text-slate-800 mb-4">Pipeline Stages</h3>
          <div className="space-y-2">
            {job.pipeline_stages.sort((a, b) => a.order - b.order).map((stage) => {
              const stageApps = jobApplications.filter((a) => a.stage_id === stage.id);
              return (
                <div key={stage.id} className="flex items-center gap-4 p-3 rounded-lg border border-slate-100 hover:bg-slate-50">
                  <GripVertical size={16} className="text-slate-300" />
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: stage.color }} />
                  <span className="flex-1 text-sm font-medium text-slate-700">{stage.name}</span>
                  <span className="text-xs text-slate-500">{stageApps.length} candidates</span>
                  {stage.is_fixed && <Badge size="sm" variant="default">Fixed</Badge>}
                </div>
              );
            })}
          </div>
        </Card>
      )}

      {activeTab === 'applications' && (
        <div className="space-y-3">
          {jobApplications.length === 0 ? (
            <p className="text-slate-500 text-center py-12">No applications yet</p>
          ) : (
            jobApplications.map((app) => {
              const candidate = getCandidateForApp(app.candidate_id);
              const stage = stageMap[app.stage_id];
              return (
                <Link key={app.id} to={`/applications/${app.id}`}>
                  <Card className="hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4">
                      {candidate && <Avatar name={`${candidate.first_name} ${candidate.last_name}`} />}
                      <div className="flex-1">
                        <p className="font-medium text-slate-800">{candidate ? `${candidate.first_name} ${candidate.last_name}` : 'Unknown'}</p>
                        <p className="text-sm text-slate-500">{candidate?.email}</p>
                      </div>
                      {stage && (
                        <span className="text-xs px-2 py-1 rounded-full font-medium text-white" style={{ backgroundColor: stage.color }}>
                          {stage.name}
                        </span>
                      )}
                      <div className="text-right">
                        <p className="text-xs text-slate-400">{timeAgo(app.applied_at)}</p>
                        <div className="flex mt-1">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <span key={s} className={cn('text-sm', s <= app.rating ? 'text-yellow-400' : 'text-slate-200')}>★</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              );
            })
          )}
        </div>
      )}

      <EditJobModal open={showEdit} onClose={() => setShowEdit(false)} job={job} onSave={handleEdit} />
    </div>
  );
}

function EditJobModal({ open, onClose, job, onSave }: { open: boolean; onClose: () => void; job: Job; onSave: (u: Partial<Job>) => void }) {
  const [form, setForm] = useState<Partial<Job>>(job);
  const [reqText, setReqText] = useState(job.requirements.join('\n'));

  function handle(field: string, value: any) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    onSave({ ...form, requirements: reqText.split('\n').filter(Boolean) });
  }

  return (
    <Modal open={open} onClose={onClose} title="Edit Job" size="lg">
      <form onSubmit={submit} className="space-y-4">
        <Input label="Job Title" required value={form.title || ''} onChange={(e: any) => handle('title', e.target.value)} />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Department" required value={form.department || ''} onChange={(e: any) => handle('department', e.target.value)} />
          <Input label="Location" required value={form.location || ''} onChange={(e: any) => handle('location', e.target.value)} />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Min Salary ($)" type="number" value={form.salary_min || ''} onChange={(e: any) => handle('salary_min', Number(e.target.value))} />
          <Input label="Max Salary ($)" type="number" value={form.salary_max || ''} onChange={(e: any) => handle('salary_max', Number(e.target.value))} />
        </div>
        <Textarea label="Description" rows={4} value={form.description || ''} onChange={(e: any) => handle('description', e.target.value)} />
        <Textarea label="Requirements (one per line)" rows={4} value={reqText} onChange={(e: any) => setReqText(e.target.value)} />
        <div className="flex items-center gap-2">
          <input type="checkbox" checked={form.is_public || false} onChange={(e: any) => handle('is_public', e.target.checked)} className="rounded" />
          <label className="text-sm text-slate-700">Publish to public careers page</label>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save Changes</Button>
        </div>
      </form>
    </Modal>
  );
}
