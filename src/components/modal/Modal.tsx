import { useEffect } from 'react'
import type { ModalProps } from './Modal.types'

export const Modal = ({
    open,
    onClose,
    title,
    children,
}: ModalProps) => {

    useEffect(() => {
        if (!open) return

        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }

        window.addEventListener('keydown', handleEsc)
        return () => window.removeEventListener('keydown', handleEsc)
    }, [open, onClose])

    if (!open) return null

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
                onClick={onClose}
                className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            />

            <div className="relative w-full max-w-md rounded-2xl bg-[#FFF7F2] p-6 shadow-xl animate-fadeIn">
                {title && (
                    <>
                        <div className="mb-4 flex items-center justify-between gap-3">
                            <h2 className="text-lg font-semibold text-[#4f6b69]">
                                {title}
                            </h2>
                            <button
                                onClick={onClose}
                                className="rounded-full p-1 text-[#4f6b69] hover:bg-[#F3E8E2] min-w-8 w-8 h-8"
                            >
                                ✕
                            </button>
                        </div>
                        <div className="w-full h-px bg-slate-200 my-4" />
                    </>
                )}

                <div className="text-sm text-[#4f6b69]">
                    {children}
                </div>
            </div>
        </div>
    )
}
