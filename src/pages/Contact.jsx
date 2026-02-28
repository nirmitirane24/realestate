import { useState } from 'react'

export function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [intent, setIntent] = useState('Buy a home')
  const [message, setMessage] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setSaved(false)

    try {
      await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, intent, message }),
      })
      setSaved(true)
      setMessage('')
    } catch (error) {
      console.error('Failed to submit contact form', error)
    } finally {
      setSaving(false)
    }
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 md:py-12">
      <section className="grid gap-10 md:grid-cols-[3fr,2fr]">
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl">
            Let&apos;s talk about your next home.
          </h1>
          <p className="text-sm text-slate-600 md:text-base">
            Share a few details and our team will get in touch with tailored
            property suggestions, visit options, and guidance on pricing and
            paperwork.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-4 space-y-3 rounded-2xl bg-white p-5 shadow-sm"
          >
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700">
                Full name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">
                  Phone
                </label>
                <input
                  type="tel"
                  placeholder="+91"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700">
                What are you looking for?
              </label>
              <select
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                value={intent}
                onChange={(event) => setIntent(event.target.value)}
              >
                <option>Buy a home</option>
                <option>Rent a home</option>
                <option>Sell my property</option>
                <option>Investment advice</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Share location, budget, timelines, or anything that matters to you."
                className="w-full resize-none rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="mt-1 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-600"
            >
              {saving ? 'Submitting...' : 'Submit enquiry'}
            </button>

            <p className="text-[11px] text-slate-500">
              We usually respond within a few hours. Your details are safe with
              us.
            </p>
            {saved ? (
              <p className="mt-1 text-[11px] text-emerald-700">
                Thanks for reaching out. Your enquiry has been saved.
              </p>
            ) : null}
          </form>
        </div>

        <aside className="space-y-5">
          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.pexels.com/photos/3965540/pexels-photo-3965540.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Client meeting"
              className="h-56 w-full object-cover md:h-72"
            />
          </div>
          <div className="space-y-3 rounded-2xl bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">
              Visit our experience center
            </h2>
            <p className="text-xs text-slate-600">
              3rd Floor, Skyline Towers, Outer Ring Road, Bangalore.
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs text-slate-600">
              <div>
                <p className="font-semibold text-slate-900">Hours</p>
                <p>Mon–Sat, 10am–7pm</p>
              </div>
              <div>
                <p className="font-semibold text-slate-900">Phone</p>
                <p>+91 12345 67890</p>
              </div>
            </div>
          </div>
        </aside>
      </section>
    </main>
  )
}

