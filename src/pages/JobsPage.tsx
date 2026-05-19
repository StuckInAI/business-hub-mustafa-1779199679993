import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Briefcase, MapPin, Users, Filter } from 'lucide-react';
import { useAppContext } from '@/hooks/useAppContext';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Card from '@/components/ui/Card';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import Textarea from '@/components/ui/Textarea';
import EmptyState from '@/components/ui/EmptyState';
import { cn, formatDate, formatSalary, JOB_TYPE_LABELS, STATUS_COLORS, generateId } from '@/lib/utils';
import { DEFAULT_PIPELINE_STAGES } from '@/lib/data';
import type { Job } from '@/types';

const STATUS_VARIANTS: Record<string, any> = {
  open: 'success', draft: 'default', paused: 'warning', closed: 'error',
};

export default function JobsPage() {
  const { jobs, updateJobs, currentUser, addActivity } = useAppContext();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [deptFilter, setDeptFilter] = useState('all');
  const [showCreate, setShowCreate] = useState(false);

  const departments = useMemo(() => {
    const depts = [...new Set(jobs.map((j) => j.department))];
    return depts;
  }, [jobs]);

  const filtered = useMemo(() => {
    return jobs.filter((j) => {
      const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) ||
        j.department.toLowerCase().includes(search.toLowerCase()) ||
        j.location.toLowerCase().includes(search.toLowerCase());
      const matchStatus = statusFilter === 'all' || j.status === statusFilter;
      const matchDept = deptFilter === 'all' || j.department === deptFilter;
      return matchSearch && matchStatus && matchDept;
    });
  }, [jobs, search, statusFilter, deptFilter]);

  function handleCreate(job: Partial<Job>) {
    const newJob: Job = {
      id: generateId(),
      title: job.title || '',
      department: job.department || '',
      location: job.location || '',
      type: job.type || 'full_time',
      status: 'draft',
      description: job.description || '',
      requirements: job.requirements || [],
      salary_min: job.salary_min,
      salary_max: job.salary_max,
      recruiter_id: currentUser.id,
      hiring_manager_id: job.hiring_manager_id || '',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      applicant_count: 0,
      pipeline_stages: DEFAULT_PIPELINE_STAGES,
      is_public: job.is_public || false,
    };
    updateJobs([newJob, ...jobs]);
    addActivity('job_posted', `New job posted: ${newJob.title}`, 'job', newJob.id);
    setShowCreate(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Jobs</h1>
          <p className="text-slate-500 text-sm mt-1">{jobs.filter((j) => j.status === 'open').length} open positions</p>
        </div>
        <Button onClick={() => setShowCreate(true)} size="md">
          <Plus size={16} /> New Job
        </Button>
      </div>

      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search jobs..."
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e: any) => setStatusFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
        >
          <option value="all">All Statuses</option>
          <option value="open">Open</option>
          <option value="draft">Draft</option>
          <option value="paused">Paused</option>
          <option value="closed">Closed</option>
        </select>
        <select
          value={deptFilter}
          onChange={(e: any) => setDeptFilter(e.target.value)}
          className="px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 bg-white"
        >
          <option value="all">All Departments</option>
          {departments.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
        <div className="flex items-center gap-1 text-sm text-slate-500">
          <Filter size={14} />
          {filtered.length} results
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Briefcase size={28} />}
          title="No jobs found"
          description="Try adjusting your filters or create a new job posting."
          action={<Button onClick={() => setShowCreate(true)}><Plus size={14} /> Create Job</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((job) => (
            <Link key={job.id} to={`/jobs/${job.id}`}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center">
                    <Briefcase size={20} className="text-brand-600" />
                  </div>
                  <Badge variant={STATUS_VARIANTS[job.status]}>{job.status}</Badge>
                </div>
                <h3 className="font-semibold text-slate-800 mb-1">{job.title}</h3>
                <p className="text-sm text-slate-500 mb-3">{job.department}</p>
                <div className="flex items-center gap-1 text-xs text-slate-500 mb-1">
                  <MapPin size={12} />
                  {job.location}
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500 mb-3">
                  <Users size={12} />
                  {job.applicant_count} applicants
                </div>
                <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-100">
                  <span className="text-xs text-slate-400">{JOB_TYPE_LABELS[job.type]}</span>
                  <span className="text-xs font-medium text-slate-600">{formatSalary(job.salary_min, job.salary_max)}</span>
                </div>
                <p className="text-xs text-slate-400 mt-1">Posted {formatDate(job.created_at)}</p>
              </Card>
            </Link>
          ))}
        </div>
      )}

      <CreateJobModal open={showCreate} onClose={() => setShowCreate(false)} onCreate={handleCreate} />
    </div>
  );
}

function CreateJobModal({ open, onClose, onCreate }: { open: boolean; onClose: () => void; onCreate: (j: Partial<Job>) => void }) {
  const { users } = useAppContext();
  const [form, setForm] = useState<Partial<Job>>({
    title: '', department: '', location: '', type: 'full_time', description: '',
    requirements: [], is_public: true,
  });
  const [reqText, setReqText] = useState('');

  function handle(field: string, value: any) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    onCreate({ ...form, requirements: reqText.split('\n').filter(Boolean) });
    setForm({ title: '', department: '', location: '', type: 'full_time', description: '', requirements: [], is_public: true });
    setReqText('');
  }

  const hiringManagers = users.filter((u) => u.role === 'hiring_manager' || u.role === 'admin');

  return (
    <Modal open={open} onClose={onClose} title="Create New Job" size="lg">
      <form onSubmit={submit} className="space-y-4">
        <Input label="Job Title" required value={form.title || ''} onChange={(e: any) => handle('title', e.target.value)} placeholder="e.g. Senior Frontend Engineer" />
        <div className="grid grid-cols-2 gap-4">
          <Input label="Department" required value={form.department || ''} onChange={(e: any) => handle('department', e.target.value)} placeholder="e.g. Engineering" />
          <Input label="Location" required value={form.location || ''} onChange={(e: any) => handle('location', e.target.value)} placeholder="e.g. Remote" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Select label="Job Type" value={form.type || 'full_time'} onChange={(e: any) => handle('type', e.target.value)}>
            <option value="full_time">Full-time</option>
            <option value="part_time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="internship">Internship</option>
          </Select>
          <Select label="Hiring Manager" value={form.hiring_manager_id || ''} onChange={(e: any) => handle('hiring_manager_id', e.target.value)}>
            <option value="">Select...</option>
            {hiringManagers.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Min Salary ($)" type="number" value={form.salary_min || ''} onChange={(e: any) => handle('salary_min', Number(e.target.value))} placeholder="e.g. 100000" />
          <Input label="Max Salary ($)" type="number" value={form.salary_max || ''} onChange={(e: any) => handle('salary_max', Number(e.target.value))} placeholder="e.g. 150000" />
        </div>
        <Textarea label="Description" rows={4} value={form.description || ''} onChange={(e: any) => handle('description', e.target.value)} placeholder="Job description..." />
        <Textarea label="Requirements (one per line)" rows={4} value={reqText} onChange={(e: any) => setReqText(e.target.value)} placeholder="5+ years experience&#10;TypeScript proficiency..." />
        <div className="flex items-center gap-2">
          <input type="checkbox" id="is_public" checked={form.is_public || false} onChange={(e: any) => handle('is_public', e.target.checked)} className="rounded" />
          <label htmlFor="is_public" className="text-sm text-slate-700">Publish to public careers page</label>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">Create Job</Button>
        </div>
      </form>
    </Modal>
  );
}
