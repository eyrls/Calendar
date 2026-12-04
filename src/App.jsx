import './App.css'
    import CalendarPage from './page/calendarpage1'
    import Header from './compenents/Header'
    import { useState } from 'react'

    function App() {
      const [darkMode, setDarkMode] = useState(false)

      const toggleDarkMode = () => {
        setDarkMode((currentMode) => !currentMode)
      }

      return (
        <div className={`app-container ${darkMode ? 'dark-mode' : ''}`}>
          <Header darkMode={darkMode} onToggleDarkMode={toggleDarkMode} />
          <CalendarPage darkMode={darkMode} />
        </div>
      )
    }

    export default App