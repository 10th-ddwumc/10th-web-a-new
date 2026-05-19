import { useEffect } from "react";
import { Link } from "react-router-dom";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

export const Sidebar = ({ isOpen, onClose }: SidebarProps) => {

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape" && isOpen) {
                onClose();
            }
        }
        document.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        }
    }, [isOpen, onClose]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }

        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    return (
        <div
            className={`fixed inset-0 bg-black/30 backdrop-blur-[2px] 
            transition-opacity duration-300 z-[60] 
            ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            onClick={onClose}
        >
            <aside className={`fixed top-0 left-0 h-full w-80 bg-[#121212] shadow-2xl 
                transform transition-transform duration-300 ease-in-out z-[61] border-r border-gray-800 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
                onClick={(e) => e.stopPropagation()}
                role="dialog">
                <div className="flex flex-col h-full text-white" >
                    <div className="p-6 border-b border-gray-800">
                        <h2 className="text-2xl font-bold text-pink-500">
                            돌려돌려 LP판
                        </h2>
                    </div>
                    <nav className="flex-1 overflow-y-auto p-4">
                        <ul className="space-y-2">
                            <li>
                                <Link to="/"
                                    onClick={onClose}
                                    className="flex items-center px-4 py-3 text-gray-300
                            rounded-lg hover:bg-gray-800 hover:text-pink-500 transition-colors">
                                    <span>🏠</span>
                                    <span className="ml-3 font-medium">홈</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/search"
                                    onClick={onClose}
                                    className="flex items-center px-4 py-3 text-gray-300
                            rounded-lg hover:bg-gray-800 hover:text-pink-500 transition-colors">
                                    <span>🔎</span>
                                    <span className="ml-3 font-medium">찾기</span>
                                </Link>
                            </li>
                            <li>
                                <Link to="/my"
                                    onClick={onClose}
                                    className="flex items-center px-4 py-3 text-gray-300 rounded-lg hover:bg-gray-800 hover:text-pink-500 transition-colors">
                                    <span>🙋‍♀️</span>
                                    <span className="ml-3 font-medium">마이페이지</span>
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>
            </aside>
        </div>
    );
};

