import { useEffect, useState } from 'react'
import { properties } from '../data/properties'

const slides = [
  {
    id: 'hero-1',
    title: 'Live where life feels effortless.',
    subtitle: 'Modern homes with natural light, open layouts, and smart amenities.',
    image:
      'https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  {
    id: 'hero-2',
    title: 'Beach villas, city views, and green escapes.',
    subtitle: 'Carefully curated properties across India for every lifestyle.',
    image:
      'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
  {
    id: 'hero-3',
    title: 'Verified listings. Trusted agents. Zero guesswork.',
    subtitle:
      'From site visits to paperwork, experience a smooth buying journey.',
    image:
      'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1600',
  },
]

export function BannerSlider() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const featured = properties.slice(0, 3)

  return (
    <section className="relative mx-auto mt-4 max-w-6xl overflow-hidden rounded-3xl bg-slate-900 text-white shadow-xl">
      <div className="relative grid gap-6 md:grid-cols-[3fr,2fr]">
        {/* Slide image */}
        <div className="relative h-72 w-full md:h-[420px]">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                index === active ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-slate-900/40" />
            </div>
          ))}

          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between px-6 py-5 md:px-8 md:py-7">
            <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em] text-slate-200">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 backdrop-blur">
                <span className="h-6 w-6 overflow-hidden rounded-full border border-white/40">
                  <img
                    src="https://images.pexels.com/photos/3760852/pexels-photo-3760852.jpeg?auto=compress&cs=tinysrgb&w=200"
                    alt="Agent"
                    className="h-full w-full object-cover"
                  />
                </span>
                Top rated agents
              </span>
              <span className="hidden md:inline">|</span>
              <span className="hidden md:inline">
                Over 200+ verified listings
              </span>
            </div>

            <div className="max-w-xl space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-200">
                Find your next address
              </p>
              <h1 className="text-2xl font-semibold leading-tight md:text-3xl lg:text-4xl">
                {slides[active].title}
              </h1>
              <p className="max-w-md text-sm text-slate-200/90 md:text-base">
                {slides[active].subtitle}
              </p>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex gap-2">
                {slides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActive(index)}
                    className={`h-1.5 rounded-full transition-all ${
                      index === active ? 'w-8 bg-white' : 'w-3 bg-white/50'
                    }`}
                  />
                ))}
              </div>
              <p className="hidden text-slate-200/80 md:inline">
                Featured homes in{' '}
                <span className="font-semibold">Bangalore · Mumbai · Goa</span>
              </p>
            </div>
          </div>
        </div>

        {/* Quick featured strip */}
        <div className="relative hidden h-full flex-col justify-between bg-slate-900/95 px-6 py-6 md:flex">
          <div className="flex items-center gap-3">
            <img
              src="https://images.pexels.com/photos/1457841/pexels-photo-1457841.jpeg?auto=compress&cs=tinysrgb&w=400"
              alt="Neighborhood"
              className="h-14 w-14 rounded-2xl object-cover"
            />
            <div>
              <p className="text-xs font-medium text-emerald-300">
                Live where you feel at home
              </p>
              <p className="text-sm text-slate-100">
                Carefully selected neighborhoods with great schools, cafes, and
                parks.
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-3 text-sm">
            {featured.map((property) => (
              <div
                key={property.id}
                className="flex items-center gap-3 rounded-xl bg-slate-800/70 p-3"
              >
                <div className="h-12 w-12 overflow-hidden rounded-lg">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="line-clamp-1 text-xs font-semibold text-white">
                    {property.title}
                  </p>
                  <p className="text-xs text-slate-200/80">
                    {property.location}
                  </p>
                </div>
                <p className="text-xs font-semibold text-emerald-300">
                  {property.price}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-slate-300">
            <p>Schedule a free virtual tour with our agents.</p>
            <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-[11px] font-semibold text-emerald-300">
              New · 2026
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

