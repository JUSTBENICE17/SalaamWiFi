import  Navbar  from "../../Components/Navbar.jsx"
import Fatures from "../../Components/home/Features.jsx"
import HowItWorks from "../../Components/home/HowItWorks.jsx"
import Button from "../../Components/Button.jsx"

export default function Home(){
    return(
        <>
            <Navbar/>
            <section className="hero">
                <div className="hero-descr">
                    <h1>Monetize your WiFi business easily and efficiently</h1>
                    <p>Turn your internet connection into a businness with SalaamWiFi. Create daily
                        ,weekly, and monthly packages, accept mobile payments and manage your customers
                        from one simple dashboard.
                    </p>
                    <button>All in One</button>
                </div>
                <div className="somequicks">
                    <Button variant="primary">
                        Start Your 3-day Trial
                    </Button>

                    <Button variant="Login">
                        View Live Demo
                    </Button>
                </div>
            </section>
            <Fatures/>
            <HowItWorks/>
        </>
    )
}