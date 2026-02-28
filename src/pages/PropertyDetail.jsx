import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { properties } from '../data/properties'

export function PropertyDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const property = properties.find((item) => item.id === id)

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [visitPreference, setVisitPreference] = useState('In-person visit')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleCallbackSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setSaved(false)

    try {
      await fetch('http://localhost:5000/api/callbacks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          propertyId: property.id,
          propertyTitle: property.title,
          name,
          phone,
          visitPreference,
        }),
      })
      setSaved(true)
    } catch (error) {
      console.error('Failed to submit callback request', error)
    } finally {
      setSaving(false)
    }
  }

  if (!property) {
    return (
      <main className="mx-auto max-w-3xl px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">
          Property not found
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          The property you&apos;re looking for may have been moved or is no
          longer available.
        </p>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mt-5 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Go back
        </button>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 md:py-10">
      <div className="mb-4 flex items-center justify-between gap-4 text-xs text-slate-500">
        <div className="flex items-center gap-2">
          <Link to="/" className="hover:text-slate-800">
            Home
          </Link>
          <span>/</span>
          <Link to="/properties" className="hover:text-slate-800">
            Properties
          </Link>
          <span>/</span>
          <span className="text-slate-700">{property.title}</span>
        </div>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="rounded-full border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-slate-300 hover:text-slate-900"
        >
          Back
        </button>
      </div>

      <div className="grid gap-8 md:grid-cols-[3fr,2fr]">
        <section>
          <div className="grid gap-3 md:grid-cols-[2fr,1fr]">
            <div className="relative h-64 w-full overflow-hidden rounded-2xl md:h-80">
              <img
                src={property.image}
                alt={property.title}
                className="h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white shadow-sm">
                {property.type}
              </span>
            </div>
            <div className="grid gap-3">
              {property.gallery.map((url) => (
                <div
                  key={url}
                  className="h-24 w-full overflow-hidden rounded-2xl"
                >
                  <img
                    src={url}
                    alt={property.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 space-y-3">
            <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl">
              {property.title}
            </h1>
            <p className="text-sm font-medium text-slate-600">
              {property.location}
            </p>
            <div className="flex flex-wrap gap-4 text-xs text-slate-600">
              <span>
                <span className="font-medium">Beds:</span> {property.beds}
              </span>
              <span>
                <span className="font-medium">Baths:</span> {property.baths}
              </span>
              <span>
                <span className="font-medium">Area:</span> {property.area}
              </span>
            </div>
          </div>

          <section className="mt-6 space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
              About this home
            </h2>
            <p className="text-sm leading-relaxed text-slate-700">
              {property.description}
            </p>
          </section>

          <section className="mt-6 space-y-3">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-700">
              Highlights
            </h2>
            <ul className="grid gap-2 text-sm text-slate-700 md:grid-cols-2">
              {property.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 rounded-xl bg-slate-50 px-3 py-2"
                >
                  <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </section>

        <aside className="space-y-5 rounded-2xl bg-white p-5 shadow-sm">
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Listed price
            </p>
            <p className="text-2xl font-semibold text-slate-900">
              {property.price}
            </p>
            <p className="text-xs text-slate-500">
              Taxes, registration, and other charges extra.
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
            <img
              src="https://images.pexels.com/photos/3760852/pexels-photo-3760852.jpeg?auto=compress&cs=tinysrgb&w=200"
              alt="Agent"
              className="h-12 w-12 rounded-full object-cover"
            />
            <div className="space-y-1">
              <p className="text-sm font-semibold text-slate-900">
                Neha, Lead Property Expert
              </p>
              <p className="text-xs text-slate-600">
                200+ successful closings · 4.9★ rating
              </p>
            </div>
          </div>

          <form onSubmit={handleCallbackSubmit} className="space-y-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700">
                Your name
              </label>
              <input
                type="text"
                placeholder="Full name"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700">
                Phone number
              </label>
              <input
                type="tel"
                placeholder="+91"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700">
                Visit preference
              </label>
              <select
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                value={visitPreference}
                onChange={(event) => setVisitPreference(event.target.value)}
              >
                <option>In-person visit</option>
                <option>Virtual tour</option>
                <option>Just want more details</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-600"
            >
              {saving ? 'Requesting...' : 'Request callback'}
            </button>
            <p className="text-[11px] text-slate-500">
              By clicking request, you agree to be contacted by our verified
              partner agents. No spam calls.
            </p>
            {saved ? (
              <p className="mt-1 text-[11px] text-emerald-700">
                Request saved. An agent will contact you soon.
              </p>
            ) : null}
          </form>
        </aside>
      </div>
    </main>
  )
}

