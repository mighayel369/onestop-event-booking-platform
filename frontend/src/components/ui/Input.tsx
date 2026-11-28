import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

const Input = ({ label, error, id, ...props }: InputProps) => {
    const inputId = id ?? props.name;

    return (
        <div className="flex flex-col gap-1">
            <label htmlFor={inputId} className="font-medium text-sm">
                {label}
            </label>

            <input
                id={inputId}
                className="border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                {...props}
            />

            {error && (
                <p className="text-sm text-red-600">{error}</p>
            )}
        </div>
    );
};

export default Input;