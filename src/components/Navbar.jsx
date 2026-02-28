import { Link, NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/properties', label: 'Properties' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export function Navbar({ onTalkToAgent }) {
  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-200">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-9 w-9 overflow-hidden rounded-full border border-slate-200">
            <img
              src="https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=400"
              alt="RealEstate Logo"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-base font-semibold text-slate-900">
              RealEstateApp
            </span>
            <span className="text-xs text-slate-500">
              Find your perfect home
            </span>
          </div>
        </Link>

        <div className="flex items-center gap-8">
          <ul className="hidden gap-6 text-sm font-medium text-slate-600 md:flex">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    [
                      'transition-colors hover:text-slate-900',
                      isActive ? 'text-slate-900' : '',
                    ]
                      .filter(Boolean)
                      .join(' ')
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={onTalkToAgent}
            className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-slate-800"
          >
            <span className="h-6 w-6 overflow-hidden rounded-full border border-white/30">
              <img
                src="https://images.pexels.com/photos/3760852/pexels-photo-3760852.jpeg?auto=compress&cs=tinysrgb&w=200"
                alt="Agent"
                className="h-full w-full object-cover"
              />
            </span>
            Talk to an agent
          </button>
        </div>
      </nav>
    </header>
  )
}

