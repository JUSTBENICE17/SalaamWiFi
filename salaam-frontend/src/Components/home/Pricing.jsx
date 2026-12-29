import Button from "../../Components/Button.jsx";

const plans = [
    {
        name: "Starter",
        price: "TZS 20,000",
        period: "/ month",
        text: "For individuals and small WiFi business owners who are just getting started.",
        features: [
            "Up to 1 MikroTik router",
            "Customer management",
            "Internet package creation and management",
            "Automated payment verification",
            "Basic transaction history",
            "SalaamWiFi management dashboard",
        ],
        action: "Get Started",
    },
    {
        name: "Professional",
        price: "TZS 50,000",
        period: "/ month",
        text: "For growing WiFi businesses that need more control, flexibility and insights.",
        features: [
            "Up to 5 MikroTik routers",
            "Everything in Starter",
            "Advanced customer management",
            "Revenue and business analytics",
            "Detailed transaction reports",
            "Network performance monitoring",
            "Priority customer support",
        ],
        action: "Get Started",
        featured: true,
    },
    {
        name: "Enterprise",
        price: "Custom Pricing",
        text: "For large WiFi operators, businesses with multiple locations and ISPs.",
        features: [
            "Multiple routers and locations",
            "Everything in Professional",
            "Advanced network monitoring and management",
            "Custom integrations",
            "Dedicated technical support",
            "Flexible subscription arrangements",
            "Solutions based on your business requirements",
        ],
        action: "Contact Us",
    },
];

export default function Pricing() {
    return (
        <section className="pricing" id="pricing">
            <h2>Simple Pricing</h2>
            <p className="pricing-intro">Choose the plan that fits your WiFi business.</p>

            <div className="plans">
                {plans.map((plan) => (
                    <article key={plan.name} className={plan.featured ? "plan featured" : "plan"}>
                        {plan.featured && <span className="badge">Recommended</span>}
                        <h3>{plan.name}</h3>
                        <p className="price">
                            {plan.price} {plan.period && <span>{plan.period}</span>}
                        </p>
                        <p className="plan-text">{plan.text}</p>
                        <ul>
                            {plan.features.map((feature) => (
                                <li key={feature}>{feature}</li>
                            ))}
                        </ul>
                        <Button variant={plan.featured ? "primary" : "ghost"}>{plan.action}</Button>
                    </article>
                ))}
            </div>
        </section>
    );
}
