import BookingWidget from "@/components/booking/BookingWidget";

export default function BookingPage() {
    return (
        <main className="container section">
            <div style={{ textAlign: "center", marginBottom: "3rem" }}>
                <h1>Book Appointment</h1>
                <p>Choose your service and time below</p>
            </div>
            <BookingWidget />
        </main>
    );
}
