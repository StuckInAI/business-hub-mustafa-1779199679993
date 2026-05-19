import { useState } from 'react';
import { Users, Plus, Search } from 'lucide-react';
import { useAppContext } from '@/hooks/useAppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Avatar from '@/components/ui/Avatar';
import Badge from '@/components/ui/Badge';
import EmptyState from '@/components/ui/EmptyState';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Select from '@/components/ui/Select';
import { generateId } from '@/lib/utils';
import type { Candidate } from '@/types';

export default function CandidatesPage() {
  const { candidates, updateCandidates, addActivity, addNotification } = useAppContext();
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', location: '', skills: '' });

  const filtered = candidates.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  const handle = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const save = () => {
    if (!form.name || !form.email) return;
    const c: Candidate = {
      id: generateId(),
      name: form.name,
      email: form.email,
      phone: form.phone,
      location: form.location,
      skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean),
      status: 'active',
      source: 'manual',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    updateCandidates([c, ...candidates]);
    addActivity('candidate_added', `Added candidate ${c.name}`, 'candidate', c.id);
    addNotification('Candidate Added', `${c.name} added successfully`, 'success');
    setShowModal(false);
    setForm({ name: '', email: '', phone: '', location: '', skills: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Candidates</h1>
          <p className="text-slate-500 text-sm mt-0.5">{candidates.length} total candidates</p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus size={16} /> Add Candidate
        </Button>
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search candidates..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Users size={28} />}
          title="No candidates found"
          description="Add your first candidate to get started."
          action={<Button onClick={() => setShowModal(true)}>Add Candidate</Button>}
        />
      ) : (
        <div className="grid gap-4">
          {filtered.map((c) => (
            <Card key={c.id}>
              <div className="flex items-center gap-4">
                <Avatar name={c.name} size="lg" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800">{c.name}</p>
                  <p className="text-sm text-slate-500">{c.email}</p>
                  {c.location && <p className="text-xs text-slate-400">{c.location}</p>}
                </div>
                <div className="flex flex-wrap gap-1">
                  {(c.skills || []).slice(0, 3).map((s) => (
                    <Badge key={s} variant="info">{s}</Badge>
                  ))}
                </div>
                <Badge variant={c.status === 'active' ? 'success' : 'default'}>{c.status}</Badge>
              </div>
            </Card>
          ))}
        </div>
      )}

      <Modal open={showModal} onClose={() => setShowModal(false)} title="Add Candidate">
        <div className="space-y-4">
          <Input label="Full Name *" value={form.name} onChange={(e) => handle('name', e.target.value)} />
          <Input label="Email *" type="email" value={form.email} onChange={(e) => handle('email', e.target.value)} />
          <Input label="Phone" value={form.phone} onChange={(e) => handle('phone', e.target.value)} />
          <Input label="Location" value={form.location} onChange={(e) => handle('location', e.target.value)} />
          <Input label="Skills (comma-separated)" value={form.skills} onChange={(e) => handle('skills', e.target.value)} />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button onClick={save}>Add Candidate</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
