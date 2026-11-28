import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    children: ReactNode;
    variant?: "primary" | "secondary" | "danger";
    block?: boolean;
}

const styles = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    danger: "bg-red-600 text-white hover:bg-red-700",
};

const Button = ({
    children,
    variant = "primary",
    block = false,
    className = "",
    ...props
}: ButtonProps) => {
    return (
        <button
            className={`px-4 py-2 rounded-lg font-medium transition disabled:opacity-50 ${styles[variant]
                } ${block ? "w-full" : ""} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button