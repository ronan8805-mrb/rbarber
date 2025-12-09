"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        const res = await fetch("/api/auth/login", {
            method: "POST",
            body: JSON.stringify({ username, password }),
        });

        if (res.ok) {
            router.push("/dashboard");
        } else {
            setError("Invalid Username or Password");
        }
    };

    return (
        <div style={{
            height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: '#0a0a0a', color: 'white'
        }}>
            <form onSubmit={handleLogin} style={{
                background: '#1a1a1a', padding: '2rem', borderRadius: '8px',
                border: '1px solid #333', width: '300px'
            }}>
                <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Admin Login</h2>

                {error && <p style={{ color: 'red', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</p>}

                <div style={{ marginBottom: '1rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Username</label>
                    <input
                        value={username} onChange={e => setUsername(e.target.value)}
                        style={{ width: '100%', padding: '0.5rem', background: '#222', border: '1px solid #333', color: 'white' }}
                    />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Password</label>
                    <input
                        type="password"
                        value={password} onChange={e => setPassword(e.target.value)}
                        style={{ width: '100%', padding: '0.5rem', background: '#222', border: '1px solid #333', color: 'white' }}
                    />
                </div>

                <button type="submit" className="btn" style={{ width: '100%' }}>Login</button>
            </form>
        </div>
    );
}
