import { useState } from 'react'
import { Github, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react'
import { profile } from '../data/profile'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'

const empty = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    const er = {}
    if (!form.name.trim()) er.name = 'Enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = 'Enter a valid email address.'
    if (form.message.trim().length < 10) er.message = 'Write a message of at least 10 characters.'
    setErrors(er)
    if (Object.keys(er).length) return
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n${form.name}\n${form.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const field = 'mt-2 w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-slate-500 focus:border-cyan focus:outline-none'

  return (
    <section id="contact" className="py-24">
      <div className="container-x">
        <SectionHeading title="Contact" sub={profile.closing} />
        <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
          <Reveal>
            <ul className="space-y-4">
              {[
                { Icon: Mail, label: 'Email', text: profile.email, href: `mailto:${profile.email}` },
                { Icon: Phone, label: 'Phone', text: profile.phone, href: profile.phoneHref },
                { Icon: MapPin, label: 'Location', text: profile.location },
              ].map(({ Icon, label, text, href }) => (
                <li key={label} className="glass flex items-center gap-4 p-5">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan/10 text-cyan"><Icon size={20} aria-hidden="true" /></span>
                  <div>
                    <p className="text-sm text-slate-400">{label}</p>
                    {href ? <a href={href} className="font-semibold text-white hover:text-cyan">{text}</a> : <p className="font-semibold text-white">{text}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn btn-primary"><Mail size={16} aria-hidden="true" /> Email me</a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Linkedin size={16} aria-hidden="true" /> Connect on LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><Github size={16} aria-hidden="true" /> GitHub</a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={submit} noValidate className="glass p-7" aria-label="Contact form">
              <div>
                <label htmlFor="name" className="text-sm font-semibold text-slate-200">Name</label>
                <input id="name" value={form.name} onChange={set('name')} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-err' : undefined} className={field} placeholder="Your name" />
                {errors.name && <p id="name-err" className="mt-1 text-sm text-red-400">{errors.name}</p>}
              </div>
              <div className="mt-5">
                <label htmlFor="email" className="text-sm font-semibold text-slate-200">Email</label>
                <input id="email" type="email" value={form.email} onChange={set('email')} autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-err' : undefined} className={field} placeholder="you@example.com" />
                {errors.email && <p id="email-err" className="mt-1 text-sm text-red-400">{errors.email}</p>}
              </div>
              <div className="mt-5">
                <label htmlFor="message" className="text-sm font-semibold text-slate-200">Message</label>
                <textarea id="message" rows={5} value={form.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} className={field} placeholder="Tell me about your idea, opportunity or project" />
                {errors.message && <p id="message-err" className="mt-1 text-sm text-red-400">{errors.message}</p>}
              </div>
              <button type="submit" className="btn btn-primary mt-6"><Send size={16} aria-hidden="true" /> Send message</button>
              <p role="status" className="mt-4 text-sm text-slate-400">
                {sent && <>Your email app should open with the message ready to send. If it does not, write to <a className="text-cyan underline" href={`mailto:${profile.email}`}>{profile.email}</a>.</>}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
