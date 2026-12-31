import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, MapPin, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import { profile, socials } from '@/data/portfolio';
import SectionHeading from '@/components/SectionHeading';

type Status = 'idle' | 'success' | 'error';

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus('error');
      return;
    }
    // The site has no backend, so hand the message to the visitor's own email app.
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('success');
  };

  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-6 pt-10 pb-20 sm:pt-14 sm:pb-24">
      <SectionHeading
        eyebrow="Contact"
        align="center"
        title={
          <>
            Let's build something <span className="text-gradient">extraordinary</span>
          </>
        }
        subtitle="Have a project in mind, or just want to say hi? My inbox is always open."
      />

      <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-5">
        {/* info panel */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-2 glass rounded-3xl p-7"
        >
          <h3 className="font-display text-xl font-semibold text-white">Get in touch</h3>
          <p className="mt-3 text-sm text-white/60">
            I'm currently {profile.available ? 'available' : 'booked'} for freelance and full-time opportunities.
          </p>

          <div className="mt-7 space-y-4">
            <a href={`mailto:${profile.email}`} className="group flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-400/10 ring-1 ring-accent-400/20 transition-all group-hover:bg-accent-400/20">
                <Mail className="text-accent-300" size={18} />
              </span>
              <span>
                <span className="block text-xs text-white/45">Email</span>
                <span className="text-sm font-medium text-white/90">{profile.email}</span>
              </span>
            </a>
            <a href={`tel:${profile.phone}`} className="group flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-400/10 ring-1 ring-accent-400/20 transition-all group-hover:bg-accent-400/20">
                <Phone className="text-accent-300" size={18} />
              </span>
              <span>
                <span className="block text-xs text-white/45">Phone</span>
                <span className="text-sm font-medium text-white/90">{profile.phone}</span>
              </span>
            </a>
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-400/10 ring-1 ring-accent-400/20">
                <MapPin className="text-accent-300" size={18} />
              </span>
              <span>
                <span className="block text-xs text-white/45">Location</span>
                <span className="text-sm font-medium text-white/90">{profile.location}</span>
              </span>
            </div>
          </div>

          <div className="mt-8 border-t border-white/5 pt-6">
            <p className="text-xs uppercase tracking-widest text-white/40">Follow</p>
            <div className="mt-3 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-white/70 transition-all hover:bg-accent-400/15 hover:text-accent-300 hover:scale-110"
                >
                  <s.icon size={17} />
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-3 glass rounded-3xl p-7"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Name">
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Doe"
                className="input"
              />
            </Field>
            <Field label="Email">
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="jane@example.com"
                className="input"
              />
            </Field>
          </div>
          <div className="mt-5">
            <Field label="Message">
              <textarea
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="input resize-none"
              />
            </Field>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent-400 to-accent-600 px-6 py-3.5 text-sm font-semibold text-ink-950 transition-transform hover:scale-[1.02]"
          >
            Write email
            <Send size={15} />
          </button>

          {status === 'success' && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 inline-flex items-center gap-2 text-sm text-emerald-400"
            >
              <CheckCircle2 size={16} className="shrink-0" /> Your email app should now be open. Press send there, or write to {profile.email}.
            </motion.p>
          )}
          {status === 'error' && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 inline-flex items-center gap-2 text-sm text-rose-400"
            >
              <AlertCircle size={16} /> Please fill in all fields.
            </motion.p>
          )}
        </motion.form>
      </div>
    </section>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/50">{label}</span>
      {children}
    </label>
  );
}
