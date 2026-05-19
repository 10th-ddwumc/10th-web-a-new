import { useState } from "react";


export const useSidebar = () => {
    const [isOpen, setIsOpen] = useState(false);

    //setIsOpen의 세가지 true false toggle

    const toggle = () => {
        setIsOpen((prev) => !prev)
    };
    const open = () => {
        setIsOpen(true);
    };
    const close = () => {
        setIsOpen(false);
    };

    return {
        isOpen,
        open,
        toggle,
        close,
    };
};