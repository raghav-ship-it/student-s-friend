'use client'
import { useRouter } from 'next/navigation'
export default function Home() {
    const router = useRouter()
    return (
        <div style={{ padding: '2rem', fontFamily: 'system-ui, Arial', backgroundColor: 'pink' }}>
            <h1>Welcome to habit tracker</h1>
            <p>Track your habits and make them a part of your daily routine</p>
            <nav style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', color: 'black' }}>
                <button onClick={() => { router.push('/frontend') }}
                    style={{
                        color: 'gold',
                        fontFamily: 'system-ui, Arial',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        backgroundColor: 'pink',
                        padding: '0.5rem 1rem',
                        borderRadius: '5px'
                    }}>
                    Let's get started
                </button>
            </nav>
        </div>
    )
}
