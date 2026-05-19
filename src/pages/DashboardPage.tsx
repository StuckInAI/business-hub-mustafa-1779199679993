import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, FileText, TrendingUp, Clock, CheckCircle, Calendar, ArrowRight } from 'lucide-react';
import { useAppContext } from '@/hooks/useAppContext';
import StatCard from '@/components/ui/StatCard';
import Card from '@/components/ui/Card';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import { formatDate, timeAgo, cn } from '@/lib/utils';

export default function DashboardPage() {
  const { jobs, applications, candidates, interviews, activities, currentUser } = useAppContext();

  const stats = useMemo(() => {
    const openJobs = jobs.filter((j) => j.status === 'open').length;
    const totalApps = applications.length;
    const totalCandidates = candidates.length;
    const hired = applications.filter((a) => a.status === 'hired').length;
    const upcoming = interviews.filter((i) => i.status === 'scheduled').length;
    return { openJobs, totalApps, totalCandidates, hired, upcoming };
  }, [jobs, applications, candidates, interviews]);

  const recentApps = useMemo(() => {
    return [...applications]
      .sort((a, b) => new Date(b.applied_at).getTime() - new Date(a.applied_at).getTime())
      .slice(0, 5);
  }, [applications]);

  const upcomingInterviews = useMemo(() => {
    return interviews
      .filter((i) => i.status === 'scheduled')
      .sort((a, b) => new Date(a.scheduled_at).getTime() - new Date(b.scheduled_at).getTime())
      .slice(0, 5);
  }, [interviews]);

  const { jobs: jobsStore, candidates: candidatesStore } = useAppContext();

  function getCandidateName(candidateId: string) {
    const c = candidatesStore.find((c) => c.id === candidateId);
    return c ? `${c.first_name} ${c.last_name}` : 'Unknown';
  }

  function getJobTitle(jobId: string) {
    const j = jobsStore.find((j) => j.id === jobId);
    return j ? j.title : 'Unknown';
  }

  const stageColors: Record<string, string> = {
    stage_applied: 'bg-indigo-100 text-indigo-700',
    stage_screening: 'bg-yellow-100 text-yellow-700',
    stage_interview1: 'bg-blue-100 text-blue-700',
    stage_interview2: 'bg-purple-100 text-purple-700',
    stage_technical: 'bg-cyan-100 text-cyan-700',
    stage_offer: 'bg-green-100 text-green-700',
    stage_hired: 'bg-emerald-100 text-emerald-700',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Welcome back, {currentUser.name.split(' ')[0]} 👋</h1>
        <p className="text-slate-500 text-sm mt-1">Here's what's happening with your recruitment pipeline today.</p>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <StatCard label="Open Jobs" value={stats.openJobs} icon={<Briefcase size={22} />} color="blue" trend="+2 this week" trendUp />
        <StatCard label="Total Applications" value={stats.totalApps} icon={<FileText size={22} />} color="purple" />
        <StatCard label="Total Candidates" value={stats.totalCandidates} icon={<Users size={22} />} color="teal" />
        <StatCard label="Hired" value={stats.hired} icon={<CheckCircle size={22} />} color="green" trend="+1 this month" trendUp />
        <StatCard label="Upcoming Interviews" value={stats.upcoming} icon={<Calendar size={22} />} color="orange" />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Recent Applications */}
        <Card padding={false}>
          <div className="flex items-center justify-between p-6 border-b border-slate-100">
            <h2 className="font-semibold text-slate-800">Recent Applications</h2>
            <Link to="/applications" className="text-sm text-brand-600 hover:text-brand-700 flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="divide-y divide-slate-50">
            {recentApps.map((app) => (
              <Link key={app.id} to={`/applications/${app.id}`} className="flex items-center gap-3 p-4 hover:bg-slate-50 transition-colors">
                <Avatar name={getCandidateName(app.candidate_id)} size="sm" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{getCandidateName(app.candidate_id)}</p>
                  <p className="text-xs text-slate-500 truncate">{getJobTitle(app.job_id)}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium', stageColors[app.stage_id] || 'bg-slate-100 text-slate-600')}>
                    {app.stage_id.replace('stage_', '').replace('_', ' ')}
                  </span>
                  <p className="text-xs text-slate-400 mt-1">{timeAgo(app.applied_at)}</p>
                </div>
              </Link>
            ))}
          </div>
        </Card>

        {/* Upcoming Interviews */}
        <Card padding={false}>
          <div className="flex items-center justify-between p-6 border-b border-slate-100">
            <h2 className="font-semibold text-slate-800">Upcoming Interviews</h2>
            <Link to="/interviews" className="text-sm text-brand-600 hover:text-brand-700 flex items-center gap-1">
              View all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="divide-y divide-slate-50">
            {upcomingInterviews.length === 0 ? (
              <p className="p-6 text-sm text-slate-500 text-center">No upcoming interviews</p>
            ) : (
              upcomingInterviews.map((interview) => (
                <Link key={interview.id} to="/interviews" className="flex items-center gap-3 p-4 hover:bg-slate-50 transition-colors">
                  <div className="w-10 h-10 rounded-lg bg-brand-50 flex items-center justify-center shrink-0">
                    <Calendar size={18} className="text-brand-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{interview.title}</p>
                    <p className="text-xs text-slate-500">{formatDate(interview.scheduled_at)} · {interview.duration_minutes}min</p>
                  </div>
                  <Badge variant="info" size="sm">{interview.type.replace('_', ' ')}</Badge>
                </Link>
              ))
            )}
          </div>
        </Card>
      </div>

      {/* Activity Feed */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-slate-800">Recent Activity</h2>
        </div>
        <div className="space-y-3">
          {activities.slice(0, 8).map((act) => (
            <div key={act.id} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center shrink-0 mt-0.5">
                <TrendingUp size={14} className="text-brand-600" />
              </div>
              <div>
                <p className="text-sm text-slate-700">{act.description}</p>
                <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                  <Clock size={11} />
                  {timeAgo(act.created_at)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
