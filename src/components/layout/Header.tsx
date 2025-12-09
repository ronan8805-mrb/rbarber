"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import styles from "./Header.module.css";

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const navItems = [
        { label: "Home", href: "/" },
        { label: "Services", href: "#services" },
        { label: "Location", href: "#location" },
        { label: "Reviews", href: "#reviews" },
    ];

    return (
        <header className={styles.header}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    <Image
                        src="/images/logo.png"
                        alt="Ridgeway's Barbers Logo"
                        width={250}
                        height={85}
                        style={{ objectFit: 'contain' }}
                        priority
                    />
                </Link>

                {/* Desktop Nav */}
                <nav className={styles.desktopNav}>
                    {navItems.map((item) => (
                        <Link key={item.label} href={item.href} className={styles.navLink}>
                            {item.label}
                        </Link>
                    ))}
                    <Link href="/book" className="btn">
                        Book Now
                    </Link>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    className={styles.mobileMenuBtn}
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                >
                    {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

                {/* Mobile Nav */}
                <nav className={styles.mobileNav} data-open={isMenuOpen}>
                    {navItems.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={styles.navLink}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Link href="/book" className="btn" onClick={() => setIsMenuOpen(false)}>
                        Book Now
                    </Link>
                </nav>
            </div>
        </header>
    );
}
