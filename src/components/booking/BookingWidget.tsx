"use client";

import { useState } from "react";
import styles from "./BookingWidget.module.css";
import { Loader2 } from "lucide-react";

const SERVICES = [
    { id: 1, name: "Dry Cut", price: "€18" },
    { id: 2, name: "Wash, Cut & Style", price: "€22" },
    { id: 3, name: "Skin Fade", price: "€20" },
    { id: 4, name: "Beard Trim", price: "€12" },
    { id: 5, name: "Hot Towel Shave", price: "€25" },
];

const TIME_SLOTS = [
    "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
    "12:00", "13:00", "13:30", "14:00", "14:30", "15:00",
    "15:30", "16:00", "16:30", "17:00", "17:30", "18:00"
];

// Simple helper to get next 7 days
const getNextDays = () => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() + i);
        // Skip Sundays (0)
        if (d.getDay() !== 0) {
            days.push(d);
        }
    }
    return days;
};

export default function BookingWidget() {
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [booking, setBooking] = useState({
        serviceId: null as number | null,
        date: null as string | null,
        time: null as string | null,
        name: "",
        email: "",
        phone: ""
    });

    const handleNext = () => setStep(step + 1);
    const handleBack = () => setStep(step - 1);

    const submitBooking = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/bookings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(booking),
            });

            if (!res.ok) throw new Error("Failed to book");

            setStep(4); // Success
        } catch (err) {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const selectedService = SERVICES.find(s => s.id === booking.serviceId);
    const days = getNextDays();

    return (
        <div className={styles.container}>
            {step === 1 && (
                <>
                    <h2 className={styles.stepTitle}>Select Service</h2>
                    <div className={styles.grid}>
                        {SERVICES.map((s) => (
                            <button
                                key={s.id}
                                className={`${styles.optionBtn} ${booking.serviceId === s.id ? styles.selected : ""}`}
                                onClick={() => setBooking({ ...booking, serviceId: s.id })}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span>{s.name}</span>
                                    <span>{s.price}</span>
                                </div>
                            </button>
                        ))}
                    </div>
                    {booking.serviceId && (
                        <div className={styles.actions} style={{ justifyContent: 'flex-end' }}>
                            <button onClick={handleNext} className={styles.nextBtn}>Next</button>
                        </div>
                    )}
                </>
            )}

            {step === 2 && (
                <>
                    <h2 className={styles.stepTitle}>Select Date & Time</h2>
                    <div style={{ marginBottom: '1.5rem' }}>
                        <label className={styles.label}>Date</label>
                        <div className={styles.calendarGrid}>
                            {days.map((d) => {
                                const dateStr = d.toISOString().split('T')[0];
                                const isSelected = booking.date === dateStr;
                                return (
                                    <button
                                        key={dateStr}
                                        className={`${styles.dayBtn} ${isSelected ? styles.selected : ""}`}
                                        onClick={() => setBooking({ ...booking, date: dateStr, time: null })}
                                    >
                                        <div>{d.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                                        <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{d.getDate()}</div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {booking.date && (
                        <div>
                            <label className={styles.label}>Time</label>
                            <div className={styles.timeGrid}>
                                {TIME_SLOTS.map(time => (
                                    <button
                                        key={time}
                                        className={`${styles.optionBtn} ${booking.time === time ? styles.selected : ""}`}
                                        style={{ textAlign: 'center', padding: '0.5rem' }}
                                        onClick={() => setBooking({ ...booking, time })}
                                    >
                                        {time}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className={styles.actions}>
                        <button onClick={handleBack} className={styles.backBtn}>Back</button>
                        {booking.time && <button onClick={handleNext} className={styles.nextBtn}>Next</button>}
                    </div>
                </>
            )}

            {step === 3 && (
                <form onSubmit={submitBooking}>
                    <h2 className={styles.stepTitle}>Your Details</h2>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>Full Name</label>
                        <input
                            required
                            className={styles.input}
                            value={booking.name}
                            onChange={e => setBooking({ ...booking, name: e.target.value })}
                        />
                    </div>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>Email</label>
                        <input
                            required
                            type="email"
                            className={styles.input}
                            value={booking.email}
                            onChange={e => setBooking({ ...booking, email: e.target.value })}
                        />
                    </div>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>Phone</label>
                        <input
                            required
                            type="tel"
                            className={styles.input}
                            value={booking.phone}
                            onChange={e => setBooking({ ...booking, phone: e.target.value })}
                        />
                    </div>

                    <div style={{ background: '#222', padding: '1rem', borderRadius: '4px', marginBottom: '1rem' }}>
                        <h4 style={{ color: 'var(--accent)', marginBottom: '0.5rem' }}>Summary</h4>
                        <p style={{ margin: 0 }}>{selectedService?.name} ({selectedService?.price})</p>
                        <p style={{ margin: 0 }}>{new Date(booking.date!).toDateString()} at {booking.time}</p>
                    </div>

                    {error && <p style={{ color: 'red', marginBottom: '1rem' }}>{error}</p>}

                    <div className={styles.actions}>
                        <button type="button" onClick={handleBack} className={styles.backBtn}>Back</button>
                        <button type="submit" className={styles.nextBtn} disabled={loading}>
                            {loading ? <Loader2 className="animate-spin" /> : "Confirm Booking"}
                        </button>
                    </div>
                </form>
            )}

            {step === 4 && (
                <div style={{ textAlign: "center" }}>
                    <h2 className={styles.stepTitle}>Booking Confirmed!</h2>
                    <p>Thanks {booking.name}, we&apos;ll see you on {new Date(booking.date!).toDateString()} at {booking.time}.</p>
                    <p>A confirmation has been sent to {booking.email}.</p>
                    <div style={{ marginTop: '2rem' }}>
                        <button onClick={() => window.location.href = '/'} className={styles.nextBtn}>Return Home</button>
                    </div>
                </div>
            )}
        </div>
    );
}
