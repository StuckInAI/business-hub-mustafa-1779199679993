import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { useAppContext } from '@/hooks/useAppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import Modal from '@/components/ui/Modal';
import Avatar from '@/components/ui/Avatar';
import EmptyState from '@/components/ui/EmptyState';
import { STAGE_LABELS, generateId } from '@/lib/utils';
import type { Application, Job } from '@/types';

export default function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    jobs,
    candidates,
    applications,
    updateJobs,
    updateApplications,
    addActivity,
    addNotification,
  } = useAppContext();

  const job = jobs.find((j) => j.id === id);
  const jobApplications = applications.filter((a) => a.job_id === id);

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState<Partial<Job>>(job || {});
  const [reqText, setReqText] = useState((job?.requirements || []).join('\n'));
  const [showAddApp, setShowAddApp] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState('');

  if (!job) return <div className="p-6 text-slate-500">Job not found.</div>;

  const handle = (k: keyof Job, v: string | number) => setForm((f) => ({ ...f, [k]: v }));

  const saveJob = () => {
    const updated = jobs.map((j) =>
      j.id === id
        ? { ...j, ...form, requirements: reqText.split('\n').filter(Boolean), updated_at: new Date().toISOString() }
        : j
    );
    updateJobs(updated);
    addActivity('job_updated', `Updated job: ${form.title}`, 'job', id!);
    addNotification('Job Updated', `${form.title} has been updated`, 'success');
    setEditing(false);
  };

  const addApplication = () => {
    if (!selectedCandidate) return;
    const existing = applications.find((a) => a.candidate_id === selectedCandidate && a.job_id === id);
    if (existing) {
      addNotification('Already Applied', 'This candidate already applied for this job', 'warning');
      return;
    }
    const app: Application = {
      id: generateId(),
      candidate_id: selectedCandidate,
      job_id: id!,
      stage: 'applied',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    updateApplications([app, ...applications]);
    const candidate = candidates.find((c) => c.id === selectedCandidate);
    addActivity('application_added', `Added application for ${candidate?.name}`, 'application', app.id);
    addNotification('Application Added', `${candidate?.name} added to ${job.title}`, 'success');
    setShowAddApp(false);
    setSelectedCandidate('');
  };

  const removeApplication = (appId: string) => {
    updateApplications(applications.filter((a) => a.id !== appId));
    addActivity('application_removed', 'Application removed', 'application', appId);
  };

  const changeStage = (appId: string, stage: Application['stage']) => {
    const updated = applications.map((a) =>
      a.id === appId ? { ...a, stage, updated_at: new Date().toISOString() } : a
    );
    updateApplications(updated);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} /> Back
        </Button>
        <h1 className="text-2xl font-bold text-slate-800 flex-1">{job.title}</h1>
        <Button variant="secondary" onClick={() => setEditing(!editing)}>
          {editing ? 'Cancel' : 'Edit Job'}
        </Button>
        {editing && <Button onClick={saveJob}>Save Changes</Button>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Job details / edit form */}
        <Card className="lg:col-span-1">
          {editing ? (
            <div className="space-y-3">
              <Input label="Title" value={form.title || ''} onChange={(e: any) => handle('title', e.target.value)} />
              <Input label="Department" value={form.department || ''} onChange={(e: any) => handle('department', e.target.value)} />
              <Input label="Location" value={form.location || ''} onChange={(e: any) => handle('location', e.target.value)} />
              <Input label="Salary Range" value={form.salary_range || ''} onChange={(e: any) => handle('salary_range', e.target.value)} />
              <Select label="Status" value={form.status || 'open'} onChange={(e: any) => handle('status', e.target.value)}>
                <option value="open">Open</option>
                <option value="closed">Closed</option>
                <option value="draft">Draft</option>
                <option value="paused">Paused</option>
              </Select>
              <Select label="Employment Type" value={form.employment_type || 'full-time'} onChange={(e: any) => handle('employment_type', e.target.value)}>
                <option value="full-time">Full-time</option>
                <option value="part-time">Part-time</option>
                <option value="contract">Contract</option>
                <option value="internship">Internship</option>
              </Select>
              <Textarea label="Description" rows={4} value={form.description || ''} onChange={(e: any) => handle('description', e.target.value)} />
              <Textarea label="Requirements (one per line)" rows={4} value={reqText} onChange={(e: any) => setReqText(e.target.value)} />
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Status</p>
                <Badge variant={job.status === 'open' ? 'success' : job.status === 'closed' ? 'error' : 'default'}>
                  {job.status}
                </Badge>
              </div>
              {job.department && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Department</p>
                  <p className="text-sm text-slate-700">{job.department}</p>
                </div>
              )}
              {job.location && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Location</p>
                  <p className="text-sm text-slate-700">{job.location}</p>
                </div>
              )}
              {job.salary_range && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Salary Range</p>
                  <p className="text-sm text-slate-700">{job.salary_range}</p>
                </div>
              )}
              {job.employment_type && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Type</p>
                  <p className="text-sm text-slate-700">{job.employment_type}</p>
                </div>
              )}
              {job.description && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Description</p>
                  <p className="text-sm text-slate-700 whitespace-pre-wrap">{job.description}</p>
                </div>
              )}
              {job.requirements && job.requirements.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Requirements</p>
                  <ul className="list-disc list-inside space-y-0.5">
                    {job.requirements.map((r, i) => <li key={i} className="text-sm text-slate-700">{r}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}
        </Card>

        {/* Applications */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-800">Applications ({jobApplications.length})</h2>
            <Button size="sm" onClick={() => setShowAddApp(true)}><Plus size={14} /> Add Applicant</Button>
          </div>

          {jobApplications.length === 0 ? (
            <EmptyState
              icon={<Plus size={24} />}
              title="No applications yet"
              description="Add candidates to this job opening."
              action={<Button size="sm" onClick={() => setShowAddApp(true)}>Add Applicant</Button>}
            />
          ) : (
            <div className="space-y-3">
              {jobApplications.map((app) => {
                const candidate = candidates.find((c) => c.id === app.candidate_id);
                return (
                  <Card key={app.id}>
                    <div className="flex items-center gap-3">
                      <Avatar name={candidate?.name || '?'} />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-800">{candidate?.name || 'Unknown'}</p>
                        <p className="text-xs text-slate-500">{candidate?.email}</p>
                      </div>
                      <Select
                        value={app.stage}
                        onChange={(e: any) => changeStage(app.id, e.target.value as Application['stage'])}
                        className="text-xs py-1"
                      >
                        {Object.entries(STAGE_LABELS).map(([v, l]) => (
                          <option key={v} value={v}>{l}</option>
                        ))}
                      </Select>
                      <button
                        onClick={() => removeApplication(app.id)}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <Modal open={showAddApp} onClose={() => setShowAddApp(false)} title="Add Applicant">
        <div className="space-y-4">
          <Select label="Select Candidate" value={selectedCandidate} onChange={(e) => setSelectedCandidate(e.target.value)}>
            <option value="">Choose a candidate...</option>
            {candidates.map((c) => (
              <option key={c.id} value={c.id}>{c.name} ({c.email})</option>
            ))}
          </Select>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setShowAddApp(false)}>Cancel</Button>
            <Button onClick={addApplication}>Add</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
