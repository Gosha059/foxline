import React from 'react';
import Link from 'next/link';

interface MenuItem {
    label: string;
    href: string;
}

interface MainMenuProps {
    items: MenuItem[];
}

export const MainMenu: React.FC<MainMenuProps> = ({ items }) => {
    return (
        <nav className="flex gap-7 text-lg font-medium">
            {items.map((item) => (
                <Link key={item.href} href={item.href} style={{ textDecoration: 'none', color: 'inherit' }}>
                    {item.label}
                </Link>
            ))}
        </nav>
    );
};