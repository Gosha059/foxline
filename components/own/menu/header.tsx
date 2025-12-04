import React from 'react';
import MainLogo from './logo/main-logo';
import { MainMenu } from './main/main-menu';
import { Button } from '../btn/button';

export const Header: React.FC = () => {
    const menuItems = [
        { label: 'Solutions', href: '/solutions' },
        { label: 'Pricing', href: '/about' },
        { label: 'Contact', href: '/contact' },
    ];

    return (
        <header >
            <div className="container mx-auto flex items-center justify-between py-4 px-6">
                <MainLogo width={100} height={0} />
                <MainMenu items={menuItems} />
                <Button/>
            </div>
        </header>
    );
};

export default Header;