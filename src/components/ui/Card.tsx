import React from "react";

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

export function Card({ children, className = "" }: CardProps) {
    return (
        <div className={`rounded-lg border border-slate-800 bg-slate-900/50 p-6 ${className}`}>
            {children}
        </div>
    );
}

interface CardTitleProps {
    children: React.ReactNode;
    className?: string;
}

export function CardTitle({ children, className = "" }: CardTitleProps) {
    return (
        <h3 className={`text-xl font-semibold text-slate-100 mb-2 ${className}`}>
            {children}
        </h3>
    );
}

interface CardDescriptionProps {
    children: React.ReactNode;
    className?: string;
}

export function CardDescription({ children, className = "" }: CardDescriptionProps) {
    return (
        <p className={`text-slate-400 ${className}`}>
            {children}
        </p>
    );
}
