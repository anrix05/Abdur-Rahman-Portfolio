import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { SITE_CONFIG } from '../config/site';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
  onToast: (msg: string) => void;
}

const SERVICES = [
  'Full-Stack Web Development',
  'Frontend & Mobile App Development',
  'Full-Stack Architecture & Supabase',
  'AI Vision & IoT Prototyping',
  'UI/UX Design & Motion Direction',
  'Full-Time / Internship Role',
];

const ContactModal = ({
  isOpen,
  onClose,
  defaultService = 'Full-Stack Web Development',
  onToast,
}: ContactModalProps) => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    service: defaultService,
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setForm((prev) => ({ ...prev, service: defaultService }));
  }, [defaultService]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
    if (endpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        });
        if (res.ok) {
          onToast(`Thank you, ${form.name}! Your inquiry has been sent.`);
          setForm({ name: '', email: '', service: defaultService, message: '' });
          onClose();
          return;
        }
      } catch {
        // Fallback to mailto below
      } finally {
        setSubmitting(false);
      }
    }

    const subject = encodeURIComponent(`[${form.service}] Inquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nTopic: ${form.service}\n\n${form.message}`
    );
    const mailto = `mailto:${SITE_CONFIG.email}?subject=${subject}&body=${body}`;
    const win = window.open(mailto, '_blank');
    if (!win) window.location.href = mailto;
    onToast(`Email draft opened for ${SITE_CONFIG.email}`);
    onClose();
  };

  const content = (
    <div
      className="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white text-neutral-900 rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl border border-neutral-200">
        <div className="flex justify-between items-center border-b border-neutral-200 pb-4 mb-6">
          <div>
            <span className="text-[10px] font-bold tracking-widest uppercase text-neutral-400">
              START A CONVERSATION
            </span>
            <h3 id="contact-modal-title" className="text-xl font-black uppercase text-neutral-900">
              LET&apos;S BUILD SOMETHING
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact modal"
            className="w-8 h-8 rounded-full border border-neutral-300 flex items-center justify-center text-neutral-600 hover:border-black hover:text-black cursor-pointer"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="modal-name" className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
              Your Name
            </label>
            <input
              id="modal-name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Jane Doe"
              className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 focus:outline-none focus:border-black text-sm"
            />
          </div>

          <div>
            <label htmlFor="modal-email" className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
              Email Address
            </label>
            <input
              id="modal-email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="jane@company.com"
              className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 focus:outline-none focus:border-black text-sm"
            />
          </div>

          <div>
            <label htmlFor="modal-service" className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
              Focus / Role
            </label>
            <select
              id="modal-service"
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="w-full px-4 py-2.5 rounded-xl border border-neutral-300 focus:outline-none focus:border-black text-sm bg-white"
            >
              {SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="modal-message" className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
              Message
            </label>
            <textarea
              id="modal-message"
              rows={3}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Tell me about your project, goals, and timeline..."
              className="w-full px-4 py-2 rounded-xl border border-neutral-300 focus:outline-none focus:border-black text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-black text-white rounded-xl text-xs font-bold tracking-widest uppercase hover:bg-neutral-800 transition cursor-pointer disabled:opacity-50"
          >
            {submitting ? 'SENDING...' : 'SEND MESSAGE'}
          </button>
        </form>
      </div>
    </div>
  );

  return typeof document !== 'undefined' ? createPortal(content, document.body) : null;
};

export default ContactModal;

