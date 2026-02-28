import { useState } from 'react'
import { Link } from 'react-router-dom'
import { BannerSlider } from '../components/BannerSlider'
import { PropertyCard } from '../components/PropertyCard'
import { properties } from '../data/properties'

export function Home() {
  const featured = properties.slice(0, 3)

  const [location, setLocation] = useState('')
  const [minBudget, setMinBudget] = useState('')
  const [maxBudget, setMaxBudget] = useState('')
  const [bedrooms, setBedrooms] = useState('Any')
  const [propertyType, setPropertyType] = useState('Any')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSearchSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)
    setSaved(false)

    try {
      await fetch('http://localhost:5000/api/searches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location,
          minBudget,
          maxBudget,
          bedrooms,
          propertyType,
        }),
      })
      setSaved(true)
    } catch (error) {
      console.error('Failed to save search query', error)
    } finally {
      setSaving(false)
    }
  }

  return (
    <main>
      <BannerSlider />

      <section className="mx-auto mt-10 max-w-6xl px-4">
        <div className="grid gap-8 md:grid-cols-[2fr,1.3fr]">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-900">
              Browse homes made for how you live today.
            </h2>
            <p className="text-sm text-slate-600 md:text-base">
              Whether you&apos;re upgrading, investing, or finding your very
              first home, discover properties with natural light, smart layouts,
              and neighborhoods that feel like you.
            </p>
            <div className="flex gap-3">
              <img
                src="https://images.pexels.com/photos/1457841/pexels-photo-1457841.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Modern neighborhood"
                className="h-20 w-28 rounded-2xl object-cover"
              />
              <img
                src="https://images.pexels.com/photos/208745/pexels-photo-208745.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Cozy living room"
                className="h-20 w-28 rounded-2xl object-cover"
              />
              <img
                src="https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=400"
                alt="Apartment interior"
                className="h-20 w-28 rounded-2xl object-cover"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900">
              Quick search
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Start with what matters most to you.
            </p>

            <form onSubmit={handleSearchSubmit} className="mt-4 space-y-3">
              <div className="space-y-1">
                <label className="text-xs font-medium text-slate-700">
                  Location
                </label>
                <input
                  type="text"
                  placeholder="Bangalore, Mumbai, Goa..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-0 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                  value={location}
                  onChange={(event) => setLocation(event.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">
                    Min budget
                  </label>
                  <input
                    type="text"
                    placeholder="₹75L"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-0 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    value={minBudget}
                    onChange={(event) => setMinBudget(event.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">
                    Max budget
                  </label>
                  <input
                    type="text"
                    placeholder="₹3Cr"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-0 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    value={maxBudget}
                    onChange={(event) => setMaxBudget(event.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">
                    Bedrooms
                  </label>
                  <select
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-0 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    value={bedrooms}
                    onChange={(event) => setBedrooms(event.target.value)}
                  >
                    <option>Any</option>
                    <option>1+</option>
                    <option>2+</option>
                    <option>3+</option>
                    <option>4+</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-slate-700">
                    Property type
                  </label>
                  <select
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none ring-0 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    value={propertyType}
                    onChange={(event) => setPropertyType(event.target.value)}
                  >
                    <option>Any</option>
                    <option>Apartment</option>
                    <option>Villa</option>
                    <option>Independent house</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                disabled={saving}
                className="mt-1 w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-600"
              >
                {saving ? 'Saving your search...' : 'Search properties'}
              </button>
            </form>

            <p className="mt-3 text-[11px] text-slate-500">
              No spam ever. Our agents will only contact you for shortlisted
              homes.
            </p>
            {saved ? (
              <p className="mt-1 text-[11px] text-emerald-700">
                Saved. Our team will use this to find better matches for you.
              </p>
            ) : null}
          </div>
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-6xl px-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Featured homes
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Handpicked listings with great locations and natural light.
            </p>
          </div>
          <Link
            to="/properties"
            className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            View all properties
          </Link>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>
    </main>
  )
}

