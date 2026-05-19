import { useState } from 'react';
import { FileText, Search } from 'lucide-react';
import { useAppContext } from '@/hooks/useAppContext';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import EmptyState from '@/components/ui/EmptyState';
import { STAGE_LABELS } from '@/lib/utils';

export default function ApplicationsPage() {
  const { applications, candidates, jobs } = useAppContext();
  const [search, setSearch] = useState('');

  const filtered = applications.filter((a) => {
    const candidate = candidates.find((c) => c.id === a.candidate_id);
    const job = jobs.find((j) => j.id === a.job_id);
    const q = search.toLowerCase();
    return (
      candidate?.name.toLowerCase().includes(q) ||
      job?.title.toLowerCase().includes(q) ||
      a.stage.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Applications</h1>
          <p className="text-slate-500 text-sm mt-0.5">{applications.length} total applications</p>
        </div>
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search applications..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon={<FileText size={28} />} title="No applications found" />
      ) : (
        <div className="space-y-3">
          {filtered.map((a) => {
            const candidate = candidates.find((c) => c.id === a.candidate_id);
            const job = jobs.find((j) => j.id === a.job_id);
            return (
              <Card key={a.id}>
                <div className="flex items-center gap-4">
                  <Avatar name={candidate?.name || '?'} />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-slate-800">{candidate?.name || 'Unknown'}</p>
                    <p className="text-sm text-slate-500">{job?.title || 'Unknown Job'}</p>
                  </div>
                  <Badge variant="info">{STAGE_LABELS[a.stage] || a.stage}</Badge>
                  <span className="text-xs text-slate-400">{new Date(a.created_at).toLocaleDateString()}</span>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
