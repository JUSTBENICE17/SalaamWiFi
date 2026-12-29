const features = [
    {
        title: "Router Management",
        text: "Register, monitor and manage your MikroTik routers from one central dashboard.",
        color: "#3b82f6",
        icon: "M3 14h18v6H3z M7 17h.01 M11 17h.01 M16 14v-3 M13 8a4 4 0 0 1 6 0",
    },
    {
        title: "Customer Management",
        text: "Monitor connected customers, their sessions and internet usage.",
        color: "#f59e0b",
        icon: "M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z M3 20a6 6 0 0 1 12 0 M16 4.500a3.500 3.500 0 0 1 0 6.500 M18 14.500a6 6 0 0 1 3 5.500",
    },
    {
        title: "Internet Packages",
        text: "Create flexible internet packages based on duration, speed and pricing.",
        color: "#10b981",
        icon: "M12 3l8 4.500v9L12 21l-8-4.500v-9z M4 7.500l8 4.500 8-4.500 M12 12v9",
    },
    {
        title: "Payment Management",
        text: "Automate payment verification and track customer transactions.",
        color: "#8b5cf6",
        icon: "M3 6h18v12H3z M3 10h18 M7 15h3",
    },
    {
        title: "Automated Access Control",
        text: "Grant internet access after successful payment and manage expired sessions.",
        color: "#ec4899",
        icon: "M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6z M8.500 12l2.500 2.500 4.500-5",
    },
    {
        title: "Business Analytics",
        text: "Track revenue, customer activity and network performance.",
        color: "#06b6d4",
        icon: "M4 20v-5 M9 20v-8 M14 20v-6 M19 20V9 M4 10l5-4 5 3 6-5",
    },
];

// 0 = left, 1 = shifted right
const positions = [0, 1, 1, 0, 1, 1];

const paths = {
    right: "M0 0 C0 70 100 30 100 100",
    left: "M100 0 C100 70 0 30 0 100",
    down: "M50 0 Q100 50 50 100",
};

export default function Features() {
    return (
        <section className="features" id="features">
            <h2>Everything you need to run your WiFi business</h2>

            <ul>
                {features.map(({ title, text, color, icon }, i) => {
                    const here = positions[i];
                    const next = positions[i + 1];
                    const direction = next > here ? "right" : next < here ? "left" : "down";

                    return (
                        <li key={title} style={{ "--pos": here }}>
                            <div className="feature">
                                <span className="feature-icon" style={{ background: color }}>
                                    <svg viewBox="0 0 24 24" aria-hidden="true">
                                        <path d={icon} />
                                    </svg>
                                </span>
                                <div>
                                    <h3>{title}</h3>
                                    <p>{text}</p>
                                </div>
                            </div>

                            {i < features.length - 1 && (
                                <svg
                                    className={`connector ${direction}`}
                                    style={{ "--from": Math.min(here, next) }}
                                    viewBox="0 0 100 100"
                                    preserveAspectRatio="none"
                                    aria-hidden="true"
                                >
                                    <path d={paths[direction]} />
                                </svg>
                            )}
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}