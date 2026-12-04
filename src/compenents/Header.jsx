import './Header.css'
import DarkModeButton from './DarkModeButton'

function Header({ darkMode, onToggleDarkMode }) {
  return (
    <div className="app-header">
      <h1 className="app-title">My Calender</h1>
      <DarkModeButton darkMode={darkMode} onToggle={onToggleDarkMode} />
    </div>
  )
}

export default Header