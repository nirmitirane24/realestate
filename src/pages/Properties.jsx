import { properties } from '../data/properties'
import { PropertyCard } from '../components/PropertyCard'

export function Properties() {
  return (
    <main className="mx-auto max-w-6xl px-4">
      <section className="mt-8 flex flex-col gap-6 md:mt-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl space-y-3">
          <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl">
            Properties across India.
          </h1>
          <p className="text-sm text-slate-600 md:text-base">
            Explore verified homes in prime neighborhoods. All listings are
            checked by our in-house team, so you can focus on what feels right
            for you.
          </p>
          <div className="flex gap-3">
            <img
              src="https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&w=400"
              alt="City skyline"
              className="h-16 w-24 rounded-xl object-cover"
            />
            <img
              src="https://images.pexels.com/photos/1450353/pexels-photo-1450353.jpeg?auto=compress&cs=tinysrgb&w=400"
              alt="Beach view"
              className="h-16 w-24 rounded-xl object-cover"
            />
            <img
              src="https://images.pexels.com/photos/208745/pexels-photo-208745.jpeg?auto=compress&cs=tinysrgb&w=400"
              alt="Living room"
              className="h-16 w-24 rounded-xl object-cover"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
          <img
            src="https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt="Agent team"
            className="h-16 w-16 rounded-2xl object-cover"
          />
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-900">
              Talk to a local expert
            </p>
            <p className="text-xs text-slate-600">
              Get curated recommendations based on your budget and lifestyle.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div className="grid gap-6 md:grid-cols-3">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>
    </main>
  )
}

