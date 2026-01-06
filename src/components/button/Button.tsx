
import { FaSpinner } from 'react-icons/fa';
import type { ButtonProps } from './Button.types';

const colorClasses = {
    primary:
        'bg-[oklch(74.6%_0.16_232.661)] text-white hover:bg-[oklch(70%_0.16_232.661)] focus:ring-[oklch(70%_0.16_232.661)]',

    success:
        'bg-[oklch(70.4%_0.14_182.503)] text-white hover:bg-[oklch(66%_0.14_182.503)] focus:ring-[oklch(66%_0.14_182.503)]',

    danger:
        'bg-[oklch(71.2%_0.194_13.428)] text-white hover:bg-[oklch(66%_0.194_13.428)] focus:ring-[oklch(66%_0.194_13.428)]',

    secondary:
        'bg-[oklch(78%_0.02_250)] text-white hover:bg-[oklch(72%_0.02_250)] focus:ring-[oklch(72%_0.02_250)]',

    'sky-nude':
        'bg-[oklch(80%_0.05_210)] text-white hover:bg-[oklch(74%_0.05_210)] focus:ring-[oklch(74%_0.05_210)]',
}


const sizeClasses = {
    sm: {
        iconOnly: 'w-8 h-8 p-1',
        withText: 'px-3 py-1.5 text-sm',
        iconSize: 'text-sm',
    },
    md: {
        iconOnly: 'w-10 h-10 p-2',
        withText: 'px-4 py-2 text-base',
        iconSize: 'text-base',
    },
    lg: {
        iconOnly: 'w-12 h-12 p-2.5',
        withText: 'px-6 py-3 text-lg',
        iconSize: 'text-lg',
    },
};

export const Button = ({
    title,
    Icon,
    colorStyle = 'primary',
    size = 'md',
    isLoading = false,
    className = '',
    disabled,
    ...rest
}: ButtonProps) => {

    const isIconOnly = Icon && !title;
    const sizeClass = isIconOnly
        ? sizeClasses[size].iconOnly
        : sizeClasses[size].withText;


    const baseClasses = `
    flex gap-1 items-center justify-center 
    font-medium rounded-lg 
    focus:outline-none focus:ring-2 focus:ring-opacity-50 
    transition duration-150 ease-in-out cursor-pointer
    ${colorClasses[colorStyle]} 
    ${sizeClass}
    ${className}
  `;

    const buttonDisabled = disabled || isLoading;
    const finalClasses = buttonDisabled
        ? `${baseClasses} opacity-50 cursor-not-allowed`
        : baseClasses;

    return (
        <button
            className={finalClasses}
            disabled={buttonDisabled}
            {...rest}
        >

            {isLoading && (
                <FaSpinner className={`animate-spin ${sizeClasses[size].iconSize} ${title ? 'ltr:mr-2 rtl:ml-2' : ''}`} />
            )}

            {!isLoading && Icon && (
                <Icon className={`${sizeClasses[size].iconSize} ${title ? 'ltr:mr-2 rtl:ml-2' : ''}`} />
            )}

            {title && <span>{title}</span>}
        </button>
    );
};
