const faqs = [
    ["What is SalaamWiFi?", "SalaamWiFi is a WiFi management platform that helps WiFi business owners manage their routers, customers, internet packages and payments from one centralized dashboard."],
    ["Who can use SalaamWiFi?", "SalaamWiFi is designed for individuals, WiFi business owners, hotspot operators and Internet Service Providers (ISPs) who want to simplify the management of their internet services."],
    ["Which routers are supported by SalaamWiFi?", "SalaamWiFi is initially designed to support MikroTik routers running RouterOS with compatible HotSpot functionality. Additional router support may be introduced in the future."],
    ["How do I register my router?", "After creating your SalaamWiFi account, you can access your dashboard, register your router and follow the configuration instructions to establish a connection with our platform."],
    ["How do my customers purchase internet access?", "Customers connect to your WiFi network and are redirected to a captive portal. They select their preferred internet package, make payment and receive internet access after successful payment verification."],
    ["How do I receive payments from customers?", "You configure a supported payment collection method for your business. Customer payments are processed through the integrated payment provider, and successful transactions are recorded in your dashboard."],
    ["Can I manage multiple routers?", "Yes. You can register and manage multiple routers depending on your subscription plan."],
    ["Can I create my own internet packages?", "Yes. You can customize internet packages by setting prices, connection speeds and access durations according to your business needs."],
    ["Can I monitor my business revenue?", "Yes. SalaamWiFi provides transaction records and business analytics to help you monitor payments and understand your business performance."],
    ["Do I need technical knowledge to use SalaamWiFi?", "Basic networking knowledge is helpful, especially when configuring your MikroTik router. However, SalaamWiFi aims to simplify daily WiFi management through an easy-to-use dashboard and configuration guidance."],
];

export default function FAQ() {
    return (
        <section className="faq" id="faq">
            <h2>Frequently Asked Questions</h2>
            <p className="faq-intro">Everything you need to know about SalaamWiFi.</p>

            {faqs.map(([question, answer]) => (
                <details key={question} name="faq">
                    <summary>{question}</summary>
                    <p>{answer}</p>
                </details>
            ))}
        </section>
    );
}
