import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useAppContext } from '@/hooks/useAppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import Select from '@/components/ui/Select';
import { STAGE_LABELS } from '@/lib/utils';
import type { Application } from '@/types';

export default function ApplicationDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { applications, candidates, jobs, updateApplications, addActivity, addNotification } = useAppContext();

  const app = applications.find((a) => a.id === id);
  if (!app) return <div className="p-6 text-slate-500">Application not found.</div>;

  const candidate = candidates.find((c) => c.id === app.candidate_id);
  const job = jobs.find((j) => j.id === app.job_id);

  const changeStage = (stage: string) => {
    const updated = applications.map((a) =>
      a.id === id ? { ...a, stage: stage as Application['stage'], updated_at: new Date().toISOString() } : a
    );
    updateApplications(updated);
    addActivity('stage_changed', `Moved ${candidate?.name} to ${stage}`, 'application', id!);
    addNotification('Stage Updated', `Application moved to ${stage}`, 'info');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} /> Back
        </Button>
        <h1 className="text-2xl font-bold text-slate-800">Application Detail</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1 space-y-4">
          <div className="flex items-center gap-3">
            <Avatar name={candidate?.name || '?'} size="lg" />
            <div>
              <p className="font-semibold text-slate-800">{candidate?.name}</p>
              <p className="text-sm text-slate-500">{candidate?.email}</p>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Job</p>
            <p className="text-sm text-slate-800">{job?.title}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Applied</p>
            <p className="text-sm text-slate-800">{new Date(app.created_at).toLocaleDateString()}</p>
          </div>
        </Card>

        <Card className="lg:col-span-2 space-y-4">
          <h2 className="font-semibold text-slate-800">Update Stage</h2>
          <Select
            label="Current Stage"
            value={app.stage}
            onChange={(e) => changeStage(e.target.value)}
          >
            {Object.entries(STAGE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </Select>
          <div className="mt-4">
            <Badge variant="info" size="md">{STAGE_LABELS[app.stage] || app.stage}</Badge>
          </div>
        </Card>
      </div>
    </div>
  );
}
