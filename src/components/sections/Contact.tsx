import { useState } from 'react'
import { PERSONAL_INFO } from '@/constants/data'

interface FormData { name: string; email: string; message: string }
interface FormErrors { name?: string; email?: string; message?: string }

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function Contact() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  function validate() {
    const e: FormErrors = {}
    if (!form.name.trim()) e.name = 'Nome é obrigatório'
    if (!form.email.trim()) e.email = 'E-mail é obrigatório'
    else if (!validateEmail(form.email)) e.email = 'Informe um e-mail válido'
    if (!form.message.trim()) e.message = 'Mensagem é obrigatória'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setStatus('sending')
    await new Promise((r) => setTimeout(r, 1500))
    setStatus('success')
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setStatus('idle'), 4000)
  }

  const inputStyle = {
    backgroundColor: '#0e0e0e',
    border: '1px solid #3c4a3c',
    borderRadius: '0.5rem',
    padding: '12px 16px',
    color: '#e5e2e1',
    width: '100%',
    outline: 'none',
    fontFamily: "'Inter', sans-serif",
    fontSize: '16px',
    transition: 'border-color 0.2s',
  }

  return (
    <section id="contato" className="py-32 px-6" style={{ backgroundColor: '#131313' }}>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span
            className="text-xs font-bold tracking-widest uppercase block mb-3"
            style={{ color: '#4cf479', fontFamily: "'Space Grotesk', sans-serif" }}
          >
            ENTRE EM CONTATO
          </span>
          <h2
            className="text-4xl font-extrabold text-white mb-4"
            style={{ fontFamily: "'Be Vietnam Pro', sans-serif", letterSpacing: '-0.04em' }}
          >
            Vamos começar um projeto
          </h2>
          <p className="text-lg" style={{ color: '#bbcbb8', fontFamily: "'Inter', sans-serif" }}>
            Disponível para oportunidades freelance.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="p-8 md:p-12 rounded-2xl space-y-6"
          style={{
            background: 'rgba(24,24,24,0.6)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label
                className="block text-xs font-bold tracking-widest uppercase"
                style={{ color: '#bbcbb8', fontFamily: "'Space Grotesk', sans-serif" }}
              >
                NOME
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                style={{ ...inputStyle, borderColor: errors.name ? '#ffb4ab' : '#3c4a3c' }}
                onFocus={(e) => (e.target.style.borderColor = '#4cf479')}
                onBlur={(e) => (e.target.style.borderColor = errors.name ? '#ffb4ab' : '#3c4a3c')}
                placeholder="Douglas Mateus"
              />
              {errors.name && <p className="text-xs" style={{ color: '#ffb4ab' }}>{errors.name}</p>}
            </div>
            <div className="space-y-2">
              <label
                className="block text-xs font-bold tracking-widest uppercase"
                style={{ color: '#bbcbb8', fontFamily: "'Space Grotesk', sans-serif" }}
              >
                E-MAIL
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                style={{ ...inputStyle, borderColor: errors.email ? '#ffb4ab' : '#3c4a3c' }}
                onFocus={(e) => (e.target.style.borderColor = '#4cf479')}
                onBlur={(e) => (e.target.style.borderColor = errors.email ? '#ffb4ab' : '#3c4a3c')}
                placeholder="seu@email.com"
              />
              {errors.email && <p className="text-xs" style={{ color: '#ffb4ab' }}>{errors.email}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label
              className="block text-xs font-bold tracking-widest uppercase"
              style={{ color: '#bbcbb8', fontFamily: "'Space Grotesk', sans-serif" }}
            >
              DEIXE UMA MENSAGEM
            </label>
            <textarea
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              style={{ ...inputStyle, borderColor: errors.message ? '#ffb4ab' : '#3c4a3c', resize: 'none' }}
              onFocus={(e) => (e.target.style.borderColor = '#4cf479')}
              onBlur={(e) => (e.target.style.borderColor = errors.message ? '#ffb4ab' : '#3c4a3c')}
              placeholder="Conte sobre seu projeto..."
            />
            {errors.message && <p className="text-xs" style={{ color: '#ffb4ab' }}>{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full py-4 rounded-full font-bold text-base hover:scale-[1.02] transition-transform active:scale-95 disabled:opacity-60"
            style={{
              background: 'linear-gradient(135deg, #1ed760 0%, #4cf479 100%)',
              color: '#003913',
              fontFamily: "'Be Vietnam Pro', sans-serif",
            }}
          >
            {status === 'sending' ? 'Enviando...' : 'Enviar Mensagem'}
          </button>

          {status === 'success' && (
            <p className="text-center text-sm" style={{ color: '#4cf479' }}>
              ✅ Message sent! I'll get back to you soon.
            </p>
          )}
        </form>

        {/* Alternative links */}
        <div className="flex justify-center gap-8 mt-10">
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium hover:text-white transition-colors"
            style={{ color: '#bbcbb8', fontFamily: "'Be Vietnam Pro', sans-serif" }}
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium hover:text-white transition-colors"
            style={{ color: '#bbcbb8', fontFamily: "'Be Vietnam Pro', sans-serif" }}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}
