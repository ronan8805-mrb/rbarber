import { MapPin, Phone, Mail, Clock } from "lucide-react";
import styles from "./Location.module.css";

export default function Location() {
    return (
        <section id="location" className={styles.section}>
            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.info}>
                        <h2>Visit Us</h2>
                        <p className={styles.subhead}>Unit B, Northside Shopping Centre</p>

                        <div className={styles.detailItem}>
                            <MapPin className={styles.icon} />
                            <div>
                                <p>Oscar Traynor Road</p>
                                <p>Dublin 17, D17 CC43</p>
                            </div>
                        </div>

                        <div className={styles.detailItem}>
                            <Clock className={styles.icon} />
                            <div>
                                <p><strong>Mon-Fri:</strong> 9:00 AM - 7:00 PM</p>
                                <p><strong>Sat:</strong> 9:00 AM - 5:00 PM</p>
                                <p><strong>Sun:</strong> Closed</p>
                            </div>
                        </div>

                        <div className={styles.contact}>
                            <a href="tel:+35318494125" className="btn btn-outline" style={{ width: '100%' }}>
                                Call Us: (01) 849 4125
                            </a>
                        </div>
                    </div>

                    <div className={styles.mapContainer}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2379.866578026162!2d-6.205562099999999!3d53.3932789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48670fa0950392ad%3A0xc310034a74205763!2sRidgeway&#39;s%20Barber%20Shop!5e0!3m2!1sen!2sie!4v1700000000000!5m2!1sen!2sie"
                            width="100%"
                            height="100%"
                            style={{ border: 0, minHeight: "400px" }}
                            allowFullScreen={true}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
}
