import { Link } from 'react-router-dom'

export function PropertyCard({ property }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-52 w-full">
        <img
          src={property.image}
          alt={property.title}
          className="h-full w-full object-cover"
        />
        <span className="absolute left-3 top-3 rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white shadow-sm">
          {property.type}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-base font-semibold text-slate-900">
          {property.title}
        </h3>
        <p className="mt-1 text-sm text-slate-500">{property.location}</p>

        <dl className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600">
          <div className="flex items-center gap-1">
            <dt className="font-medium">Beds</dt>
            <dd>{property.beds}</dd>
          </div>
          <div className="flex items-center gap-1">
            <dt className="font-medium">Baths</dt>
            <dd>{property.baths}</dd>
          </div>
          <div className="flex items-center gap-1">
            <dt className="font-medium">Area</dt>
            <dd>{property.area}</dd>
          </div>
        </dl>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg font-semibold text-slate-900">
            {property.price}
          </p>
          <Link
            to={`/properties/${property.id}`}
            className="text-sm font-semibold text-emerald-700 hover:text-emerald-800"
          >
            View details
          </Link>
        </div>
      </div>
    </article>
  )
}

