type NavItem = {
    name: string;
    href: string;
    icon: string;
    isImage: boolean;
};

const navItems: NavItem[] = [
    {
        name: "Antigravity",
        href: "https://antigravity.ai/",
        icon: "antigravity_icon_1766475229586.png",
        isImage: true,
    },
    {
        name: "GitHub",
        href: "https://github.com/",
        icon: "github_icon_1766475254348.png",
        isImage: true,
    },
    {
        name: "LinkedIn",
        href: "https://www.linkedin.com/",
        icon: "linkedin_icon_1766475278345.png",
        isImage: true,
    },
    {
        name: "YouTube",
        href: "https://www.youtube.com/",
        icon: "youtube_icon_1766475306403.png",
        isImage: true,
    },
    {
        name: "Google",
        href: "https://www.google.com/",
        icon: "search",
        isImage: false,
    },
    {
        name: "Coursera",
        href: "https://www.coursera.org/",
        icon: "school",
        isImage: false,
    },
];


export default function IconNavbar() {
    return (
        <div className="icon-navbar">
            {navItems.map((item) => (
                <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="icon-nav-button"
                >
                    {item.isImage ? (
                        <img
                            className="nav-icon-img"
                            src={`/icons/${item.icon}`}
                            alt={item.name}
                        />
                    ) : (
                        <span className="material-icons icon">
                            {item.icon}
                        </span>
                    )}
                    <span className="label">{item.name}</span>
                </a>
            ))}
        </div>
    );
}

