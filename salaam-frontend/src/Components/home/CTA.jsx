import Button from "../../Components/Button.jsx";

export default function CTA() {
    return (
        <section className="cta">
            <div className="cta-box">
                <span className="cta-tag">Get started with SalaamWiFi</span>
                <h2>Ready to Take Your WiFi Business to the Next Level?</h2>
                <p>
                    Simplify your WiFi management, automate customer payments and take
                    control of your network, all from one platform.
                </p>
                <Button className="cta-button">Get Started Today →</Button>
                <small>Simple management. Smarter connectivity. Better business.</small>
            </div>
        </section>
    );
}
