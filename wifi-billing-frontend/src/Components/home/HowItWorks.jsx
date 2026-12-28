const steps = [
    {
        title: "Register",
        text: "Create your SalaamWiFi account and add your business details.",
        icon: "M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M3 21a7 7 0 0 1 14 0 M19 8v6 M16 11h6",
    },
    {
        title: "Connect",
        text: "Link your MikroTik router to your SalaamWiFi dashboard.",
        icon: "M3 14h18v6H3z M7 17h.01 M11 17h.01 M16 14v-3 M13 8a4 4 0 0 1 6 0",
    },
    {
        title: "Configure",
        text: "Set your packages, prices and payment options.",
        icon: "M4 6h9 M17 6h3 M15 4v4 M4 12h3 M11 12h9 M9 10v4 M4 18h11 M19 18h1 M17 16v4",
    },
    {
        title: "Start Earning",
        text: "Customers pay, get connected and you track your income.",
        icon: "M3 6h18v12H3z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M6 12h.01 M18 12h.01",
    },
];

export default function HowItWorks() {
    return (
        <section className="how" id="how-it-works">
            <h2>How SalaamWiFi Works</h2>
            <p className="how-intro">Start your WiFi business in four simple steps.</p>

            <ol>
                {steps.map(({ title, text, icon }, i) => (
                    <li key={title}>
                        <span className="step-number">Step {i + 1}</span>
                        <span className="step-icon">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d={icon} />
                            </svg>
                        </span>
                        <h3>{title}</h3>
                        <p>{text}</p>
                    </li>
                ))}
            </ol>
        </section>
    );
}
