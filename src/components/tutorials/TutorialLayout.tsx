import React from 'react'
import { NavLink, Outlet } from 'react-router-dom'

const NAV_ITEMS = [
  { path: 'ohms-law', label: 'Ley de Ohm', icon: '⚡' },
  { path: 'measure-voltage', label: 'Medir Voltaje', icon: '🔵' },
  { path: 'measure-current', label: 'Medir Corriente', icon: '🟡' },
  { path: 'measure-resistance', label: 'Medir Resistencia', icon: '⬜' },
  { path: 'multimeter-warnings', label: 'Cuidado con el Multímetro', icon: '⚠️' },
]

export const TutorialLayout: React.FC = () => {
  return (
    <div className="flex h-screen bg-gray-950 text-gray-200">
      {/* Sidebar */}
      <aside className="w-60 flex-shrink-0 border-r border-gray-800 flex flex-col">
        <div className="p-4 border-b border-gray-800">
          <div className="text-xs font-bold text-green-400 uppercase tracking-widest">Tutoriales</div>
          <div className="text-xs text-gray-600 mt-1">Electrónica básica</div>
        </div>
        <nav className="flex-1 p-2 space-y-0.5">
          {NAV_ITEMS.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors
                ${isActive
                  ? 'bg-green-950/60 text-green-300 border border-green-800/50'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800/40'
                }
              `}
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Content */}
      <main className="flex-1 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  )
}
