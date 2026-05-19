import { Outlet, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Sidebar } from "../components/Sidebar";
import { useSidebar } from "../hooks/useSidebar";

const HomeLayout = () => {
    const { isOpen, toggle, close } = useSidebar();

    return (
        <div className="h-dvh flex flex-col">
            <Navbar isOpen={isOpen} toggle={toggle} />
            <Sidebar isOpen={isOpen} onClose={close} />
            <main className="flex-1 mt-10">
                <Outlet />
            </main>
            <Footer />
        </div>
    )
}

export default HomeLayout;