import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import type { ReactNode } from "react";

interface GalleryModalProps {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: ReactNode;
}

export default function GalleryModal({ isOpen, onClose, title, children }: GalleryModalProps) {
    return (
        <Dialog
            open={isOpen}
            as="div"
            className="relative z-10 focus:outline-none"
            onClose={onClose}
        >
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-10 w-screen overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4">

                    <DialogPanel
                        transition
                        className="w-full max-w-md rounded-xl bg-[#1a1a1a]/80 p-6 backdrop-blur-xl 
            duration-500 ease-out data-closed:transform-[scale(95%)] 
            data-closed:opacity-0"
                    >
                        {title && (
                            <DialogTitle as="h3" className="text-lg font-semibold text-white mb-3 underline cursor-default">
                                {title}
                            </DialogTitle>
                        )}

                        <div className="mt-2 text-white/80">
                            {children}
                        </div>

                        <button
                            onClick={onClose}
                            className="mt-4 rounded-md bg-gray-700 px-4 py-2 text-white hover:bg-gray-600 cursor-pointer transition-all duration-500"
                        >
                            Close
                        </button>
                    </DialogPanel>

                </div>
            </div>
        </Dialog>
    );
}
