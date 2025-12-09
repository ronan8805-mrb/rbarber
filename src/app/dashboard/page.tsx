"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, LogOut, Loader2 } from "lucide-react";
import type { Booking } from "@/lib/storage";

const SERVICE_NAMES: Record<number, string> = {
    1: "Dry Cut (€18)",
    2: "Wash, Cut & Style (€22)",
    3: "Skin Fade (€20)",
    4: "Beard Trim (€12)",
    5: "Hot Towel Shave (€25)"
};

export default function Dashboard() {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        try {
            const res = await fetch("/api/bookings");
            if (res.ok) {
                const data = await res.json();
                setBookings(data);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const deleteBooking = async (id: string) => {
        if (!confirm("Are you sure you want to cancel this booking?")) return;

        const res = await fetch(`/api/bookings?id=${id}`, { method: "DELETE" });
        if (res.ok) {
            setBookings(bookings.filter(b => b.id !== id));
        }
    };

    const handleLogout = async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        router.push("/");
    };

    if (loading) return <div className="section text-center"><Loader2 className="animate-spin" /> Loading...</div>;

    return (
        <div className="container section" style={{ minHeight: '80vh' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1>Admin Dashboard</h1>
                <button onClick={handleLogout} className="btn btn-outline" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <LogOut size={16} /> Logout
                </button>
            </div>

            <div style={{ background: '#1a1a1a', borderRadius: '8px', border: '1px solid #333', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ background: '#222', borderBottom: '1px solid #333' }}>
                        <tr>
                            <th style={{ padding: '1rem' }}>Date/Time</th>
                            <th style={{ padding: '1rem' }}>Customer</th>
                            <th style={{ padding: '1rem' }}>Service</th>
                            <th style={{ padding: '1rem' }}>Contact</th>
                            <th style={{ padding: '1rem' }}>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.length === 0 ? (
                            <tr>
                                <td colSpan={5} style={{ padding: '2rem', textAlign: 'center', color: '#666' }}>No bookings found</td>
                            </tr>
                        ) : (
                            bookings.map((b) => (
                                <tr key={b.id} style={{ borderBottom: '1px solid #333' }}>
                                    <td style={{ padding: '1rem' }}>
                                        <div style={{ fontWeight: 'bold' }}>{b.date}</div>
                                        <div style={{ color: 'var(--accent)', fontSize: '0.9rem' }}>{b.time}</div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>{b.name}</td>
                                    <td style={{ padding: '1rem' }}>{SERVICE_NAMES[b.serviceId] || b.serviceId}</td>
                                    <td style={{ padding: '1rem' }}>
                                        <div>{b.phone}</div>
                                        <div style={{ fontSize: '0.85rem', color: '#888' }}>{b.email}</div>
                                    </td>
                                    <td style={{ padding: '1rem' }}>
                                        <button
                                            onClick={() => deleteBooking(b.id)}
                                            style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer' }}
                                            title="Cancel Booking"
                                        >
                                            <Trash2 size={20} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
