export default function FrontendLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div style={{ padding: '2rem', backgroundColor: 'pink' }}>
            <h1>100x performance manager</h1>
            <div style={{ marginTop: '1rem', backgroundColor: 'pink' }}>
                {children}
            </div>
        </div>
    )
}