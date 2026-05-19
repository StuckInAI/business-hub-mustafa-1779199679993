import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin } from 'lucide-react';
import { useAppContext } from '@/hooks/useAppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';

export default function CandidateDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { candidates, applications, jobs } = useAppContext();

  const candidate = candidates.find((c) => c.id === id);
  if (!candidate) return <div className="p-6 text-slate-500">Candidate not found.</div>;

  const candidateApps = applications.filter((a) => a.candidate_id === id);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
          <ArrowLeft size={16} /> Back
        </Button>
        <h1 className="text-2xl font-bold text-slate-800">{candidate.name}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <div className="flex flex-col items-center text-center gap-3 mb-6">
            <Avatar name={candidate.name} size="lg" />
            <div>
              <p className="font-semibold text-slate-800 text-lg">{candidate.name}</p>
              <Badge variant={candidate.status === 'active' ? 'success' : 'default'}>{candidate.status}</Badge>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2 text-slate-600">
              <Mail size={14} />
              <span>{candidate.email}</span>
            </div>
            {candidate.phone && (
              <div className="flex items-center gap-2 text-slate-600">
                <Phone size={14} />
                <span>{candidate.phone}</span>
              </div>
            )}
            {candidate.location && (
              <div className="flex items-center gap-2 text-slate-600">
                <MapPin size={14} />
                <span>{candidate.location}</span>
              </div>
            )}
          </div>
          {candidate.skills && candidate.skills.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-semibold text-slate-500 uppercase mb-2">Skills</p>
              <div className="flex flex-wrap gap-1">
                {candidate.skills.map((s) => <Badge key={s} variant="info">{s}</Badge>)}
              </div>
            </div>
          )}
        </Card>

        <Card className="lg:col-span-2">
          <h2 className="font-semibold text-slate-800 mb-4">Applications</h2>
          {candidateApps.length === 0 ? (
            <p className="text-slate-500 text-sm">No applications yet.</p>
          ) : (
            <div className="space-y-3">
              {candidateApps.map((app) => {
                const job = jobs.find((j) => j.id === app.job_id);
                return (
                  <div key={app.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div>
                      <p className="font-medium text-slate-800">{job?.title || 'Unknown Job'}</p>
                      <p className="text-xs text-slate-500">{new Date(app.created_at).toLocaleDateString()}</p>
                    </div>
                    <Badge variant="info">{app.stage}</Badge>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
