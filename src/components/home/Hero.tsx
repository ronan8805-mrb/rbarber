import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.css";

// Using the first uploaded image as hero, assuming it's suitable.
// In a real scenario, we'd check filenames.
const HERO_IMAGE = "/images/hero-bg-v2.jpg";

export default function Hero() {
    return (
        <section className={styles.hero}>
            <div className={styles.bgImage}>
                <Image
                    src={HERO_IMAGE}
                    alt="Ridgeway's Barber Shop Interior"
                    fill
                    priority
                    quality={90}
                />
            </div>

            <div className={styles.content}>
                <h1 className={styles.title}>Ridgeway&apos;s<br />Barber Shop</h1>
                <p className={styles.tagline}>Classic Cuts, Modern Style</p>

                <div className={styles.history}>
                    <p style={{ margin: 0 }}>Family Run Since 1984</p>
                </div>

                <Link href="/book" className="btn" style={{ fontSize: "1.2rem", padding: "1rem 2.5rem" }}>
                    Book Appointment
                </Link>
            </div>
        </section>
    );
}
