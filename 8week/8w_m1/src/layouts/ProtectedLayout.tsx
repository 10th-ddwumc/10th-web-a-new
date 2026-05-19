import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Sidebar } from "../components/Sidebar";
import { useSidebar } from "../hooks/useSidebar";

const ProtectedLayout = () => {
    const { accessToken } = useAuth();
    const { isOpen, toggle, close } = useSidebar();

    if (!accessToken) {
        return <Navigate to="/login" replace />;
    }

    return (
        <div className="h-dvh flex flex-col">
            <Navbar isOpen={isOpen} toggle={toggle} />
            <Sidebar isOpen={isOpen} onClose={close} />
            <main className="flex-1 mt-10">
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default ProtectedLayout;