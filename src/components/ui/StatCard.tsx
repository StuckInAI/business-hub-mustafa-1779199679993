import { cn } from '@/lib/utils';

type StatCardProps = {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  trendUp?: boolean;
  color?: string;
};

export default function StatCard({ label, value, icon, trend, trendUp, color = 'blue' }: StatCardProps) {
  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
    orange: 'bg-orange-50 text-orange-600',
    teal: 'bg-teal-50 text-teal-600',
  };
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center', colorMap[color] || colorMap.blue)}>
          {icon}
        </div>
        {trend && (
          <span className={cn('text-xs font-medium px-2 py-1 rounded-full', trendUp ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700')}>
            {trend}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-slate-800">{value}</p>
      <p className="text-sm text-slate-500 mt-1">{label}</p>
    </div>
  );
}
