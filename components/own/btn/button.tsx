import React from 'react';

interface ButtonProps {
    children: React.ReactNode;
    onClick?: () => void;
    variant?: 'primary' | 'secondary' | 'danger';
    disabled?: boolean;
    className?: string;
}



export const Button = () => (
    <button
        type="button"
        className="
            inline-flex items-center justify-center
            px-5 py-2
            text-base font-semibold
            rounded-xl
            bg-[#7E30E1] text-white
            shadow-[0_4px_12px_rgba(126,48,225,0.25)]
            whitespace-nowrap
        "
        >
        Get Demo
    </button>
);
