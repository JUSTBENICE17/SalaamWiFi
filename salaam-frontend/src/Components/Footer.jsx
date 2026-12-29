const links = [
    ["Features", "#features"],
    ["How It Works", "#how-it-works"],
    ["Pricing", "#pricing"],
    ["FAQ", "#faq"],
];

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-top">
                <div className="footer-brand">
                    <h2>SalaamWiFi</h2>
                    <p>Simple management. Smarter connectivity. Better business.</p>
                </div>

                <nav aria-label="Footer">
                    {links.map(([label, href]) => (
                        <a key={href} href={href}>{label}</a>
                    ))}
                </nav>
            </div>

            <p className="footer-bottom">
                © {new Date().getFullYear()} SalaamWiFi. Dar es Salaam, Tanzania.
            </p>
        </footer>
    );
}
