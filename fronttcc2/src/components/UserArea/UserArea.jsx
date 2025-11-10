import { useState } from 'react'

const UserArea = ({ onClose, onAdminLogin }) => {
  const [activeTab, setActiveTab] = useState('login')
  const [loginData, setLoginData] = useState({ 
    email: '', 
    password: '', 
    remember: false 
  })

  console.log('UserArea renderizado') // Debug

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    console.log('Tentando login com:', loginData) // Debug
    
    // Credenciais de admin
    if (loginData.email === 'admin@estacaoaconchego.org' && loginData.password === 'admin123') {
      console.log('Credenciais de admin corretas') // Debug
      onAdminLogin()
      alert('Login administrativo realizado com sucesso!')
      onClose()
    } else if (loginData.email && loginData.password) {
      alert('Login de usuário realizado com sucesso!')
      onClose()
    } else {
      alert('Por favor, preencha todos os campos!')
    }
  }

  return (
    <div className="user-modal">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Área do Usuário</h2>
          <button className="close-btn" onClick={onClose} type="button">
            ×
          </button>
        </div>

        <div className="form-tabs">
          <button 
            className={`tab ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
            type="button"
          >
            Login
          </button>
          <button 
            className={`tab ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
            type="button"
          >
            Cadastro
          </button>
        </div>

        {activeTab === 'login' && (
          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label htmlFor="login-email">Email</label>
              <input
                type="email"
                id="login-email"
                name="email"
                value={loginData.email}
                onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                placeholder="seu@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Senha</label>
              <input
                type="password"
                id="login-password"
                name="password"
                value={loginData.password}
                onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                placeholder="Sua senha"
                required
              />
            </div>

            <div className="admin-info">
              <p><strong>Login de teste para Admin:</strong></p>
              <p>Email: admin@estacaoaconchego.org</p>
              <p>Senha: admin123</p>
            </div>

            <div className="remember-forgot">
              <label className="remember">
                <input
                  type="checkbox"
                  name="remember"
                  checked={loginData.remember}
                  onChange={(e) => setLoginData({...loginData, remember: e.target.checked})}
                />
                Lembrar-me
              </label>
            </div>

            <button type="submit" className="submit-btn">Entrar</button>
          </form>
        )}

        {activeTab === 'register' && (
          <div style={{ textAlign: 'center', padding: '20px' }}>
            <p>Cadastro de usuários em desenvolvimento...</p>
            <button 
              type="button" 
              className="submit-btn"
              onClick={() => setActiveTab('login')}
            >
              Voltar para Login
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default UserArea