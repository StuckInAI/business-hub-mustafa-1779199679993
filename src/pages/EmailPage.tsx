import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { useAppContext } from '@/hooks/useAppContext';
import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import EmptyState from '@/components/ui/EmptyState';
import { generateId } from '@/lib/utils';
import type { EmailLog } from '@/types';

export default function EmailPage() {
  const { emailLogs, candidates, updateEmailLogs, addNotification, currentUser } = useAppContext();
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [sending, setSending] = useState(false);

  const send = () => {
    if (!to || !subject || !body) return;
    setSending(true);
    setTimeout(() => {
      const log: EmailLog = {
        id: generateId(),
        to,
        subject,
        body,
        sent_by: currentUser.id,
        sent_at: new Date().toISOString(),
        status: 'sent',
      };
      updateEmailLogs([log, ...emailLogs]);
      addNotification('Email Sent', `Email sent to ${to}`, 'success');
      setTo('');
      setSubject('');
      setBody('');
      setSending(false);
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Email</h1>
        <p className="text-slate-500 text-sm mt-0.5">Send emails to candidates</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h2 className="font-semibold text-slate-800 mb-4">Compose Email</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">To</label>
              <select
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                value={to}
                onChange={(e) => setTo(e.target.value)}
              >
                <option value="">Select candidate...</option>
                {candidates.map((c) => (
                  <option key={c.id} value={c.email}>{c.name} ({c.email})</option>
                ))}
              </select>
            </div>
            <Input label="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
            <div>
              <label className="text-sm font-medium text-slate-700 block mb-1">Body</label>
              <textarea
                className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500 resize-y"
                rows={6}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write your email..."
              />
            </div>
            <Button onClick={send} loading={sending} className="w-full">
              <Send size={16} /> Send Email
            </Button>
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold text-slate-800 mb-4">Sent Emails ({emailLogs.length})</h2>
          {emailLogs.length === 0 ? (
            <EmptyState icon={<Mail size={28} />} title="No emails sent yet" />
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {emailLogs.map((log) => (
                <div key={log.id} className="p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-slate-800">{log.subject}</p>
                    <span className="text-xs text-green-600 font-medium">{log.status}</span>
                  </div>
                  <p className="text-xs text-slate-500">To: {log.to}</p>
                  <p className="text-xs text-slate-400">{new Date(log.sent_at).toLocaleString()}</p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
