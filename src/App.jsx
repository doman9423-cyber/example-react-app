import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('User')
  const [apiStatus, setApiStatus] = useState('Not connected')
  const [envVars, setEnvVars] = useState({})

  // Load environment variables
  useEffect(() => {
    const vars = {
      appTitle: import.meta.env.VITE_APP_TITLE || 'Example React App',
      apiUrl: import.meta.env.VITE_API_URL || 'https://api.example.com',
      appTheme: import.meta.env.VITE_APP_THEME || 'gradient',
      featureCounter: import.meta.env.VITE_FEATURE_COUNTER !== 'false',
      featureInput: import.meta.env.VITE_FEATURE_INPUT !== 'false'
    }
    setEnvVars(vars)

    // Test API connection
    testApiConnection(vars.apiUrl)
  }, [])

  const testApiConnection = async (apiUrl) => {
    try {
      // Simulate API call (would fail in browser due to CORS)
      setApiStatus(`API configured: ${apiUrl}`)
    } catch (err) {
      setApiStatus(`API unreachable: ${err.message}`)
    }
  }

  const getThemeClass = () => {
    switch(envVars.appTheme) {
      case 'dark':
        return 'theme-dark'
      case 'light':
        return 'theme-light'
      case 'neon':
        return 'theme-neon'
      default:
        return 'theme-gradient'
    }
  }

  return (
    <div className={`container ${getThemeClass()}`}>
      <header className="header">
        <h1>🚀 {envVars.appTitle}</h1>
        <p>Configured with Environment Variables!</p>
      </header>

      <main className="main">
        {/* Feature: Input Name */}
        {envVars.featureInput && (
          <section className="card">
            <h2>Welcome, {name}! 👋</h2>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input"
            />
          </section>
        )}

        {/* Feature: Counter */}
        {envVars.featureCounter && (
          <section className="card">
            <h2>Counter Demo</h2>
            <p className="count-display">{count}</p>
            <div className="button-group">
              <button onClick={() => setCount(count - 1)} className="btn btn-minus">
                − Decrease
              </button>
              <button onClick={() => setCount(count + 1)} className="btn btn-plus">
                + Increase
              </button>
              <button onClick={() => setCount(0)} className="btn btn-reset">
                Reset
              </button>
            </div>
          </section>
        )}

        {/* Environment Configuration */}
        <section className="card env-card">
          <h2>⚙️ Configuration</h2>
          <div className="env-display">
            <div className="env-item">
              <span className="env-label">App Title:</span>
              <span className="env-value">{envVars.appTitle}</span>
            </div>
            <div className="env-item">
              <span className="env-label">API URL:</span>
              <span className="env-value">{envVars.apiUrl}</span>
            </div>
            <div className="env-item">
              <span className="env-label">Theme:</span>
              <span className="env-value">{envVars.appTheme}</span>
            </div>
            <div className="env-item">
              <span className="env-label">API Status:</span>
              <span className="env-value">{apiStatus}</span>
            </div>
            <div className="env-item">
              <span className="env-label">Counter Enabled:</span>
              <span className="env-value">{envVars.featureCounter ? '✅ Yes' : '❌ No'}</span>
            </div>
            <div className="env-item">
              <span className="env-label">Input Enabled:</span>
              <span className="env-value">{envVars.featureInput ? '✅ Yes' : '❌ No'}</span>
            </div>
          </div>
        </section>

        <section className="card">
          <h2>📝 How Env Vars Work</h2>
          <ol className="steps">
            <li>
              Create <code>.env</code> file in project root:
              <pre>VITE_APP_TITLE=My App
VITE_API_URL=https://my-api.com
VITE_APP_THEME=dark
VITE_FEATURE_COUNTER=true</pre>
            </li>
            <li>
              Access in code: <code>import.meta.env.VITE_APP_TITLE</code>
            </li>
            <li>
              Build includes env vars: <code>npm run build</code>
            </li>
            <li>
              Each environment can have different .env file!
            </li>
          </ol>
        </section>

        <section className="card">
          <h2>🎯 Use Via Multi-App Launcher</h2>
          <ol className="steps">
            <li>Clone app via App Registry</li>
            <li>Create <code>.env</code> file with custom values</li>
            <li>Click Build (builds with your env vars)</li>
            <li>Each config can have different .env!</li>
            <li>QA and Staging use different API URLs ✅</li>
          </ol>
        </section>

        <section className="card footer-card">
          <h3>💡 Benefits</h3>
          <ul className="benefits-list">
            <li>✅ Same code, different environments</li>
            <li>✅ No code changes needed</li>
            <li>✅ Easy team collaboration</li>
            <li>✅ Feature flags for A/B testing</li>
            <li>✅ Multi-environment support</li>
          </ul>
        </section>
      </main>

      <footer className="footer">
        <p>Made with ❤️ for Multi-App Launcher Testing</p>
      </footer>
    </div>
  )
}

export default App
