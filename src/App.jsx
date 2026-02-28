import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { AgentChat } from './components/AgentChat'

function App() {
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar onTalkToAgent={() => setChatOpen(true)} />
      <div className="pb-10 pt-2">
        <Outlet />
      </div>
      <Footer />
      <AgentChat open={chatOpen} onClose={() => setChatOpen(false)} />
    </div>
  )
}

export default App
