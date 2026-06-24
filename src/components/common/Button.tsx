import clsx from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
}

const Button = ({
    children,
    className,
    ...props
}: ButtonProps) => {
    return (
        <button
            className={clsx(
                "rounded-lg bg-primary px-5 py-2 text-white transition-all duration-200 hover:opacity-90 active:scale-95",
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;