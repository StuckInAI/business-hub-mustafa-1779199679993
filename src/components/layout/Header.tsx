import { useState } from 'react';
import { Bell, Search, ChevronDown, Check } from 'lucide-react';
import { useAppContext } from '@/hooks/useAppContext';
import { SAMPLE_USERS } from '@/lib/data';
import { cn, ROLE_LABELS, timeAgo } from '@/lib/utils';

export default function Header() {
  const { notifications, currentUser, switchUser, markNotificationRead, markAllNotificationsRead } = useAppContext();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserSwitch, setShowUserSwitch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const unread = notifications.filter((n) => !n.read && n.user_id === currentUser.id);

  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search jobs, candidates..."
            value={searchQuery}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setShowNotifications(!showNotifications); setShowUserSwitch(false); }}
            className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <Bell size={20} className="text-slate-600" />
            {unread.length > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-white text-xs flex items-center justify-center">
                {unread.length}
              </span>
            )}
          </button>
          {showNotifications && (
            <div className="absolute right-0 top-12 w-80 bg-white rounded-xl shadow-xl border border-slate-200 z-50">
              <div className="flex items-center justify-between p-4 border-b border-slate-100">
                <p className="font-semibold text-slate-800">Notifications</p>
                {unread.length > 0 && (
                  <button onClick={markAllNotificationsRead} className="text-xs text-brand-600 hover:text-brand-700">
                    Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.filter((n) => n.user_id === currentUser.id).length === 0 ? (
                  <p className="p-4 text-sm text-slate-500 text-center">No notifications</p>
                ) : (
                  notifications
                    .filter((n) => n.user_id === currentUser.id)
                    .slice(0, 10)
                    .map((n) => (
                      <button
                        key={n.id}
                        onClick={() => markNotificationRead(n.id)}
                        className={cn(
                          'w-full text-left p-3 hover:bg-slate-50 transition-colors border-b border-slate-50',
                          !n.read && 'bg-blue-50'
                        )}
                      >
                        <div className="flex items-start gap-2">
                          <div className={cn(
                            'w-2 h-2 rounded-full mt-1.5 shrink-0',
                            n.type === 'success' ? 'bg-green-500' :
                            n.type === 'warning' ? 'bg-yellow-500' :
                            n.type === 'error' ? 'bg-red-500' : 'bg-blue-500'
                          )} />
                          <div>
                            <p className="text-sm font-medium text-slate-800">{n.title}</p>
                            <p className="text-xs text-slate-500">{n.message}</p>
                            <p className="text-xs text-slate-400 mt-0.5">{timeAgo(n.created_at)}</p>
                          </div>
                          {n.read && <Check size={12} className="ml-auto text-green-500 shrink-0" />}
                        </div>
                      </button>
                    ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User switcher */}
        <div className="relative">
          <button
            onClick={() => { setShowUserSwitch(!showUserSwitch); setShowNotifications(false); }}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-semibold">
              {currentUser.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
            </div>
            <span className="text-sm font-medium text-slate-700">{currentUser.name}</span>
            <ChevronDown size={14} className="text-slate-400" />
          </button>
          {showUserSwitch && (
            <div className="absolute right-0 top-12 w-64 bg-white rounded-xl shadow-xl border border-slate-200 z-50">
              <p className="px-4 py-2 text-xs font-semibold text-slate-400 uppercase tracking-wide">Switch User</p>
              {SAMPLE_USERS.map((u) => (
                <button
                  key={u.id}
                  onClick={() => { switchUser(u); setShowUserSwitch(false); }}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-2.5 hover:bg-slate-50 transition-colors text-left',
                    u.id === currentUser.id && 'bg-blue-50'
                  )}
                >
                  <div className="w-8 h-8 rounded-full bg-brand-600 flex items-center justify-center text-white text-xs font-semibold">
                    {u.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-800">{u.name}</p>
                    <p className="text-xs text-slate-500">{ROLE_LABELS[u.role]}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
