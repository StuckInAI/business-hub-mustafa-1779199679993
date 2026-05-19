import { useState } from 'react';
import { useAppContext } from '@/hooks/useAppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import { ROLE_LABELS } from '@/lib/utils';

export default function SettingsPage() {
  const { currentUser, users, switchUser } = useAppContext();
  const [companyName, setCompanyName] = useState('TalentFlow Inc.');
  const [saved, setSaved] = useState(false);

  const save = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
        <p className="text-slate-500 text-sm mt-0.5">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="font-semibold text-slate-800 mb-4">Company Settings</h2>
          <div className="space-y-4">
            <Input
              label="Company Name"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
            />
            <Button onClick={save}>{saved ? 'Saved!' : 'Save Changes'}</Button>
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold text-slate-800 mb-4">Team Members</h2>
          <div className="space-y-3">
            {users.map((u) => (
              <div key={u.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50">
                <Avatar name={u.name} />
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-800">{u.name}</p>
                  <p className="text-xs text-slate-500">{u.email}</p>
                </div>
                <Badge variant="info">{ROLE_LABELS[u.role]}</Badge>
                {u.id !== currentUser.id && (
                  <Button size="sm" variant="secondary" onClick={() => switchUser(u)}>Switch</Button>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
