import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MobileBottomNav from "./MobileBottomNav";
import { useCart } from "@/context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout = ({ children }: MainLayoutProps) => {
    const { totalItems } = useCart();
    const location = useLocation();

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <Navbar cartCount={totalItems} />
            <AnimatePresence mode="wait">
                <motion.main
                    key={location.pathname}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="flex-grow pt-16 md:pt-20"
                >
                    {children}
                </motion.main>
            </AnimatePresence>
            <Footer />
            <MobileBottomNav />
        </div>
    );
};

export default MainLayout;
