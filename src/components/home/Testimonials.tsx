import { Star } from "lucide-react";
import styles from "./Testimonials.module.css";

const reviews = [
    {
        text: "Best barbershop around. Great quality haircuts and shaves at affordable rates.",
        author: "Local Customer",
        source: "Yelp",
        rating: 5,
    },
    {
        text: "Fantastic service, all the lads are very warm, friendly, and great craic. Highly recommend.",
        author: "Jackie B.",
        source: "Google",
        rating: 5,
    },
    {
        text: "Really satisfied with the haircut, staff super friendly.",
        author: "Shan N.",
        source: "Google",
        rating: 5,
    },
    {
        text: "Excellent barber shop—razor or scissor cuts, hot towel shaves. Very professional.",
        author: "Gerry R.",
        source: "Google",
        rating: 5,
    },
];

export default function Testimonials() {
    return (
        <section id="reviews" className={styles.section}>
            <div className="container">
                <div className={styles.heading}>
                    <h2>What Our Customers Say</h2>
                    <div className={styles.stats}>
                        <span>4.5/5 on Google</span>
                        <span>94% Recommended on Facebook</span>
                    </div>
                </div>

                <div className={styles.grid}>
                    {reviews.map((review, i) => (
                        <div key={i} className={styles.card}>
                            <div className={styles.stars}>
                                {[...Array(review.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" style={{ display: "inline" }} />
                                ))}
                            </div>
                            <p className={styles.text}>&ldquo;{review.text}&rdquo;</p>
                            <div>
                                <span className={styles.author}>{review.author}</span>
                                <span className={styles.source}>- {review.source}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
