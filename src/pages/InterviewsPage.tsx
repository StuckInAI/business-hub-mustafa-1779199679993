import { useState } from 'react';
import { Calendar, Plus } from 'lucide-react';
import { useAppContext } from '@/hooks/useAppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { generateId } from '@/lib/utils';
import type { Interview } from '@/types';

export default function InterviewsPage() {
  const { interviews, applications, candidates, jobs, users, updateInterviews, addActivity, addNotification } = useAppContext();
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ application_id: '', interviewer_id: '', scheduled_at: '', type: 'video' as Interview['type'], notes: '' });

  const handle = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const save = () => {
    if (!form.application_id || !form.scheduled_at) return;
    const interview: Interview = {
      id: generateId(),
      application_id: form.application_id,
      interviewer_id: form.interviewer_id,
      scheduled_at: form.scheduled_at,
      type: form.type,
      status: 'scheduled',
      notes: form.notes,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    updateInterviews([interview, ...interviews]);
    addActivity('interview_scheduled', 'Interview scheduled', 'interview', interview.id);
    addNotification('Interview Scheduled', 'New interview has been scheduled', 'success');
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Interviews</h1>
          <p className="text-slate-500 text-sm mt-0.5">{interviews.length} total interviews</p>
        </div>
        <Button onClick={() => setShowModal(true)}><Plus size={16} /> Schedule Interview</Button>
      </div>

      {interviews.length === 0 ? (
        <EmptyState
          icon={<Calendar size={28} />}
          title="No interviews scheduled"
          description="Schedule your first interview."
          action={<Button onClick={() => setShowModal(true)}>Schedule Interview</Button>}
        />
      ) : (
        <div className="space-y-3">
          {interviews.map((iv) => {
            const app = applications.find((a) => a.id === iv.application_id);
            const candidate = candidates.find((c) => c.id === app?.candidate_id);
            const job = jobs.find((j) => j.id === app?.job_id);
            const interviewer = users.find((u) => u.id === iv.interviewer_id);
            return (
              <Card key={iv.id}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-slate-800">{candidate?.name || 'Unknown'}</p>
                    <p className="text-sm text-slate-500">{job?.title || 'Unknown Job'}</p>
                    <p className="text-xs text-slate-400 mt-1">{new Date(iv.scheduled_at).toLocaleString()}</p>
                    {interviewer && <p className="text-xs text-slate-400">Interviewer: {interviewer.name}</p>}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge variant={iv.status === 'completed' ? 'success' : iv.status === 'cancelled' ? 'error' : 'info'}>{iv.status}</Badge>
                    <Badge variant="default">{iv.type}</Badge>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Modal open={showModal} onClose={() => setShowModal(false)} title="Schedule Interview">
        <div className="space-y-4">
          <Select label="Application *" value={form.application_id} onChange={(e) => handle('application_id', e.target.value)}>
            <option value="">Select application...</option>
            {applications.map((a) => {
              const c = candidates.find((x) => x.id === a.candidate_id);
              const j = jobs.find((x) => x.id === a.job_id);
              return <option key={a.id} value={a.id}>{c?.name} — {j?.title}</option>;
            })}
          </Select>
          <Select label="Interviewer" value={form.interviewer_id} onChange={(e) => handle('interviewer_id', e.target.value)}>
            <option value="">Select interviewer...</option>
            {users.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
          </Select>
          <Input label="Scheduled At *" type="datetime-local" value={form.scheduled_at} onChange={(e) => handle('scheduled_at', e.target.value)} />
          <Select label="Type" value={form.type} onChange={(e) => handle('type', e.target.value as Interview['type'])}>
            <option value="video">Video</option>
            <option value="phone">Phone</option>
            <option value="onsite">Onsite</option>
            <option value="technical">Technical</option>
          </Select>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button onClick={save}>Schedule</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
