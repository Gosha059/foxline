import React from 'react';

interface LogoProps {
    width?: number;
    height?: number;
    className?: string;
}

export const MainLogo: React.FC<LogoProps> = ({ 
    width = 40, 
    height = 40, 
    className = '' 
}) => {
    return (
        <div className={`flex items-center justify-center ${className}`}>
            <img
                src="/logo.png"
                alt="Logo"
                width={width}
                height={height}
                className="object-contain"
            />
        </div>
    );
};

export default MainLogo;