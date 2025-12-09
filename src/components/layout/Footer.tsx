import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Facebook } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.column}>
                        <div style={{ marginBottom: '1rem' }}>
                            <Image
                                src="/images/logo.png"
                                alt="Ridgeway's Barbers"
                                width={200}
                                height={67}
                                style={{ objectFit: 'contain' }}
                            />
                        </div>
                        <p>Classic Cuts, Modern Style.</p>
                        <p>Family-run since 1984.</p>
                        <div className={styles.socials}>
                            <a
                                href="https://facebook.com/Anfield189"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                                aria-label="Facebook"
                            >
                                <Facebook />
                            </a>
                        </div>
                    </div>

                    <div className={styles.column}>
                        <h3>Contact</h3>
                        <div className="flex-center" style={{ justifyContent: "flex-start", marginBottom: "0.5rem" }}>
                            <MapPin size={18} style={{ marginRight: "0.5rem", color: "var(--accent)" }} />
                            <p style={{ margin: 0 }}>Unit B, Northside Shopping Centre</p>
                        </div>
                        <p style={{ marginLeft: "1.6rem" }}>Oscar Traynor Rd, Dublin 17</p>

                        <a href="tel:+35318494125" className={styles.contactLink}>
                            <Phone size={18} style={{ display: "inline", marginRight: "0.5rem", verticalAlign: "middle" }} />
                            +353 1 849 4125
                        </a>
                        <a href="mailto:ridgewaysbarbers@gmail.com" className={styles.contactLink}>
                            <Mail size={18} style={{ display: "inline", marginRight: "0.5rem", verticalAlign: "middle" }} />
                            ridgewaysbarbers@gmail.com
                        </a>
                    </div>

                    <div className={styles.column}>
                        <h3>Hours</h3>
                        <p>Mon - Fri: 9:00 AM - 7:00 PM</p>
                        <p>Saturday: 9:00 AM - 5:00 PM</p>
                        <p>Sunday: Closed</p>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>&copy; {new Date().getFullYear()} Ridgeway&apos;s Barber Shop. All rights reserved.</p>
                    <Link href="/dashboard/login" style={{ fontSize: '0.8rem', color: '#444', marginTop: '0.5rem', display: 'inline-block', textDecoration: 'none' }}>
                        Admin Panel
                    </Link>
                </div>
            </div>
        </footer>
    );
}
