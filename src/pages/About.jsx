export function About() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 md:py-12">
      <section className="grid gap-10 md:grid-cols-[3fr,2fr]">
        <div className="space-y-4">
          <h1 className="text-2xl font-semibold text-slate-900 md:text-3xl">
            A simpler way to find a home you actually love.
          </h1>
          <p className="text-sm text-slate-600 md:text-base">
            RealEstateApp was created for people who care about the feel of a
            home just as much as the number of bedrooms. We combine curated
            listings, verified data, and thoughtful design to make your search
            more human and less stressful.
          </p>
          <p className="text-sm text-slate-600 md:text-base">
            Our local experts walk every project we list, so when you schedule
            a visit, you&apos;re not walking into surprises. Just spaces you
            can actually imagine yourself in.
          </p>

          <div className="grid gap-4 text-sm md:grid-cols-3">
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-2xl font-semibold text-slate-900">200+</p>
              <p className="mt-1 text-xs text-slate-600">
                Verified properties across India
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-2xl font-semibold text-slate-900">4.9★</p>
              <p className="mt-1 text-xs text-slate-600">
                Average customer satisfaction rating
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm">
              <p className="text-2xl font-semibold text-slate-900">24/7</p>
              <p className="mt-1 text-xs text-slate-600">
                Support for your property journey
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="overflow-hidden rounded-3xl">
            <img
              src="https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Team meeting"
              className="h-56 w-full object-cover md:h-72"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img
              src="https://images.pexels.com/photos/3075993/pexels-photo-3075993.jpeg?auto=compress&cs=tinysrgb&w=400"
              alt="Happy family"
              className="h-28 w-full rounded-2xl object-cover"
            />
            <img
              src="https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=400"
              alt="Real estate agents"
              className="h-28 w-full rounded-2xl object-cover"
            />
          </div>
        </div>
      </section>
    </main>
  )
}

