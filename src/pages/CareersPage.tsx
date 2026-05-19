import { useState } from 'react';
import { Briefcase, MapPin, Clock, ChevronDown, ChevronUp, Send } from 'lucide-react';
import { useAppContext } from '@/hooks/useAppContext';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import { generateId } from '@/lib/utils';
import type { Candidate, Application } from '@/types';

export default function CareersPage() {
  const { jobs, candidates, applications, updateCandidates, updateApplications, addNotification } = useAppContext();
  const [expanded, setExpanded] = useState<string | null>(null);
  const [applyJob, setApplyJob] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', coverLetter: '' });
  const [submitted, setSubmitted] = useState(false);

  const openJobs = jobs.filter((j) => j.status === 'open');

  const handle = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const apply = () => {
    if (!form.name || !form.email || !applyJob) return;
    let candidate = candidates.find((c) => c.email === form.email);
    if (!candidate) {
      candidate = {
        id: generateId(),
        name: form.name,
        email: form.email,
        phone: form.phone,
        skills: [],
        status: 'active',
        source: 'careers_page',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      updateCandidates([candidate, ...candidates]);
    }
    const alreadyApplied = applications.find((a) => a.candidate_id === candidate!.id && a.job_id === applyJob);
    if (!alreadyApplied) {
      const app: Application = {
        id: generateId(),
        candidate_id: candidate.id,
        job_id: applyJob,
        stage: 'applied',
        cover_letter: form.coverLetter,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      updateApplications([app, ...applications]);
    }
    addNotification('New Application', `${form.name} applied for a position`, 'success');
    setSubmitted(true);
  };

  const closeModal = () => {
    setApplyJob(null);
    setSubmitted(false);
    setForm({ name: '', email: '', phone: '', coverLetter: '' });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-slate-900 py-16 px-6 text-center">
        <h1 className="text-4xl font-bold text-white mb-3">Join Our Team</h1>
        <p className="text-slate-300 text-lg">Explore open opportunities and grow your career with us</p>
      </div>

      <div className="max-w-3xl mx-auto py-12 px-6 space-y-4">
        {openJobs.length === 0 ? (
          <div className="text-center py-16">
            <Briefcase size={40} className="mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500">No open positions at the moment. Check back soon!</p>
          </div>
        ) : (
          openJobs.map((job) => (
            <div key={job.id} className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-slate-800">{job.title}</h2>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-slate-500">
                      {job.department && <span className="flex items-center gap-1"><Briefcase size={13} />{job.department}</span>}
                      {job.location && <span className="flex items-center gap-1"><MapPin size={13} />{job.location}</span>}
                      {job.employment_type && <span className="flex items-center gap-1"><Clock size={13} />{job.employment_type}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="success">Open</Badge>
                    <button
                      onClick={() => setExpanded(expanded === job.id ? null : job.id)}
                      className="p-1 rounded hover:bg-slate-100"
                    >
                      {expanded === job.id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                  </div>
                </div>

                {expanded === job.id && (
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    {job.description && <p className="text-sm text-slate-600 mb-3">{job.description}</p>}
                    {job.requirements && job.requirements.length > 0 && (
                      <div className="mb-3">
                        <p className="text-xs font-semibold text-slate-500 uppercase mb-1">Requirements</p>
                        <ul className="list-disc list-inside space-y-0.5">
                          {job.requirements.map((r, i) => <li key={i} className="text-sm text-slate-600">{r}</li>)}
                        </ul>
                      </div>
                    )}
                    {job.salary_range && (
                      <p className="text-sm text-slate-600"><span className="font-medium">Salary:</span> {job.salary_range}</p>
                    )}
                  </div>
                )}
              </div>
              <div className="px-6 pb-4">
                <Button onClick={() => { setApplyJob(job.id); setSubmitted(false); }}>
                  <Send size={14} /> Apply Now
                </Button>
              </div>
            </div>
          ))
        )}
      </div>

      <Modal open={!!applyJob} onClose={closeModal} title="Apply for Position">
        {submitted ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Send size={24} className="text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-slate-800 mb-2">Application Submitted!</h3>
            <p className="text-slate-500 text-sm mb-4">Thank you for applying. We'll be in touch soon.</p>
            <Button onClick={closeModal}>Close</Button>
          </div>
        ) : (
          <div className="space-y-4">
            <Input label="Full Name *" value={form.name} onChange={(e) => handle('name', e.target.value)} />
            <Input label="Email *" type="email" value={form.email} onChange={(e) => handle('email', e.target.value)} />
            <Input label="Phone" value={form.phone} onChange={(e) => handle('phone', e.target.value)} />
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">Cover Letter</label>
              <textarea
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 resize-y"
                rows={4}
                value={form.coverLetter}
                onChange={(e) => handle('coverLetter', e.target.value)}
                placeholder="Tell us about yourself..."
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="secondary" onClick={closeModal}>Cancel</Button>
              <Button onClick={apply}>Submit Application</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
