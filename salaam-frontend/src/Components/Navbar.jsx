import logo from '../assets/logo.svg'
import Button from './Button.jsx'
export default function Navbar(){

    const navlinks = [ 'Home', 'Features', 'How It Works', 'Pricing']
    const quickactions = ['Login', 'Get Started']

    const navigations = navlinks.map((link) => (
        <li key={link}>{link}</li>
    ))

    const actions = quickactions.map((action) => (
        <Button key={action} variant={action === 'Login' ? 'ghost' : 'primary'}>
            {action}
        </Button>
    ))

    return(
        <header className="navigation-container">
            <div className="introduction">
                <img src={logo} alt="" width='36' height='36'/>
                <h1>SalaamWiFi</h1>
            </div>

            <nav className="nav-bar">
                <ul>{navigations}</ul>
                <div className="quicklinks">{actions}</div>
            </nav>
        </header>
    )
}