import { SidebarProps } from "./sidebar.types";
import "./sidebar.css";
import { useRouter } from "next/navigation";

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    const router = useRouter()
    return (
        <>
            {isOpen && <div className="overlay" onClick={onClose} />}

            <aside className={`sidebar ${isOpen ? "open" : ""}`}>
                <h2>Menu</h2>
                <ul>
                    <li onClick={() => router.push('/frontend/routine')}>routine</li>
                    <li onClick={() => router.push('/frontend/academic')}>academic</li>
                    <li onClick={() => router.push('/frontend/builder')}>builder</li>
                </ul>
            </aside>
        </>
    );
}
