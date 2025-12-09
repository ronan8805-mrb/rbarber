import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const FILE_PATH = path.join(DATA_DIR, 'bookings.json');

export interface Booking {
    id: string;
    serviceId: number;
    date: string;
    time: string;
    name: string;
    email: string;
    phone: string;
    createdAt: string;
}

const ensureFile = () => {
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(FILE_PATH)) {
        fs.writeFileSync(FILE_PATH, JSON.stringify([]));
    }
};

export const getBookings = (): Booking[] => {
    ensureFile();
    const data = fs.readFileSync(FILE_PATH, 'utf-8');
    try {
        return JSON.parse(data);
    } catch (e) {
        return [];
    }
};

export const addBooking = (bookingData: Omit<Booking, 'id' | 'createdAt'>) => {
    const bookings = getBookings();
    const newBooking: Booking = {
        ...bookingData,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
    };
    bookings.push(newBooking);
    fs.writeFileSync(FILE_PATH, JSON.stringify(bookings, null, 2));
    return newBooking;
};

export const deleteBooking = (id: string) => {
    const bookings = getBookings();
    const filtered = bookings.filter(b => b.id !== id);
    fs.writeFileSync(FILE_PATH, JSON.stringify(filtered, null, 2));
};
