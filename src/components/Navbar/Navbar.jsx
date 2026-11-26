// Step 8: Navbar - shown on every screen.
import styles from './Navbar.module.css'

/**
 * @param {object} props
 * @param {(screen: string) => void} props.onNavigate - call it with the screen to show ("home" / "create")
 */
export default function Navbar({ onNavigate }) {
  return (
    <nav>
<p>News App</p>
<button onClick={()=>onNavigate("home")}>Home</button>
<button onClick={()=>onNavigate("create")}>Create Story</button>      
    </nav>
  )
}
