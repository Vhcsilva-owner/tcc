import { useState } from 'react'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Stats from './components/Stats/Stats'
import About from './components/About/About'
import Services from './components/Services/Services'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import UserArea from './components/UserArea/UserArea'
import AdminPainel from './components/AdminPainel/AdminPainel'

function App() {
  const [showUserArea, setShowUserArea] = useState(false)
  const [isAdmin, setIsAdmin] = useState(false)

  const handleAdminLogin = () => {
    setIsAdmin(true)
  }

  const handleAdminLogout = () => {
    setIsAdmin(false)
  }

  // Se o admin está logado, mostra apenas o painel administrativo
  if (isAdmin) {
    return <AdminPainel onLogout={handleAdminLogout} />
  }

  // Site normal para usuários comuns
  return (
    <div className="App">
      <Header onUserAreaClick={() => setShowUserArea(true)} />
      <main>
        <Hero />
        <Stats />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
      
      {showUserArea && (
        <UserArea 
          onClose={() => setShowUserArea(false)} 
          onAdminLogin={handleAdminLogin}
        />
      )}
    </div>
  )
}

export default App