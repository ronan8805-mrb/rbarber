import styles from "./Services.module.css";

const services = [
    { name: "Dry Cut", price: "€18", desc: "Classic scissor or clipper cut" },
    { name: "Wash, Cut & Style", price: "€22", desc: "Includes shampoo and styling" },
    { name: "Skin Fade", price: "€20", desc: "Precision fade to skin" },
    { name: "Beard Trim", price: "€12", desc: "Shape up and trim" },
    { name: "Hot Towel Shave", price: "€25", desc: "Traditional razor shave with hot towels" },
    { name: "Father & Son", price: "€32", desc: "Combo package" },
    { name: "OAP (Mon-Wed)", price: "€12", desc: "Senior citizen discount" },
    { name: "Students", price: "€16", desc: "Valid ID required" },
];

export default function Services() {
    return (
        <section id="services" className={styles.section}>
            <div className={styles.intro}>
                <h2>Our Services</h2>
                <p>
                    We offer a full range of barbering services for men and boys.
                    From classic cuts to modern styling and hot towel shaves.
                </p>
            </div>

            <div className={styles.grid}>
                {services.map((service) => (
                    <div key={service.name} className={styles.card}>
                        <div className={styles.serviceInfo}>
                            <h3>{service.name}</h3>
                            <p>{service.desc}</p>
                        </div>
                        <span className={styles.price}>{service.price}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}
