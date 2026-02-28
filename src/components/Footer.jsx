export function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-12">
        <div className="grid gap-10 md:grid-cols-[2fr,1fr,1fr]">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-10 w-10 overflow-hidden rounded-full border border-slate-200">
                <img
                  src="https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=400"
                  alt="RealEstate Office"
                  className="h-full w-full object-cover"
                />
              </div>
              <span className="text-lg font-semibold text-slate-900">
                RealEstateApp
              </span>
            </div>
            <p className="mt-3 max-w-md text-sm text-slate-600">
              Discover handpicked properties across India with verified agents,
              transparent pricing, and a smooth buying or renting experience.
            </p>
            <div className="mt-4 flex gap-3">
              <img
                src="https://images.pexels.com/photos/3075993/pexels-photo-3075993.jpeg?auto=compress&cs=tinysrgb&w=200"
                alt="Happy customers"
                className="h-16 w-16 rounded-lg object-cover"
              />
              <img
                src="https://images.pexels.com/photos/3965545/pexels-photo-3965545.jpeg?auto=compress&cs=tinysrgb&w=200"
                alt="Smart living room"
                className="h-16 w-16 rounded-lg object-cover"
              />
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Company</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>About us</li>
              <li>Careers</li>
              <li>Blog</li>
              <li>Press</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Contact</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>+91 12345 67890</li>
              <li>support@realestateapp.com</li>
              <li>Bangalore, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-4 text-xs text-slate-500 md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} RealEstateApp. All rights reserved.</p>
          <p>Made with care for modern living.</p>
        </div>
      </div>
    </footer>
  )
}

