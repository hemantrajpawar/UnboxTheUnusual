import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CatalogueStatus } from "@/context/CatalogueContext";

export default function Layout() {
  const { pathname: path } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "instant" }); }, [path]);
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <CatalogueStatus />
      <motion.main key={path} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="flex-1">
        <Outlet />
      </motion.main>
      <Footer />
    </div>
  );
}