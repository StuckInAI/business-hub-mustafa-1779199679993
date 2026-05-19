import { useAppContext } from '@/hooks/useAppContext';
import Card from '@/components/ui/Card';
import StatCard from '@/components/ui/StatCard';
import { Users, Briefcase, FileText, Calendar } from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';

const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export default function AnalyticsPage() {
  const { jobs, candidates, applications, interviews } = useAppContext();

  const stageData = applications.reduce((acc: Record<string, number>, a) => {
    acc[a.stage] = (acc[a.stage] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.entries(stageData).map(([name, value]) => ({ name, value }));

  const jobData = jobs.slice(0, 8).map((j) => ({
    name: j.title.length > 20 ? j.title.slice(0, 20) + '…' : j.title,
    applications: applications.filter((a) => a.job_id === j.id).length,
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Analytics</h1>
        <p className="text-slate-500 text-sm mt-0.5">Recruitment pipeline overview</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Jobs" value={jobs.length} icon={<Briefcase size={20} />} color="blue" />
        <StatCard label="Candidates" value={candidates.length} icon={<Users size={20} />} color="green" />
        <StatCard label="Applications" value={applications.length} icon={<FileText size={20} />} color="purple" />
        <StatCard label="Interviews" value={interviews.length} icon={<Calendar size={20} />} color="orange" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="font-semibold text-slate-800 mb-4">Applications by Job</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={jobData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="applications" fill="#6366f1" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h2 className="font-semibold text-slate-800 mb-4">Pipeline Stages</h2>
          {pieData.length === 0 ? (
            <p className="text-slate-500 text-sm">No application data yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          )}
        </Card>
      </div>
    </div>
  );
}
