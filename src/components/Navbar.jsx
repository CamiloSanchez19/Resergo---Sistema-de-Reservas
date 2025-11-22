import { MenuIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { navlinks } from "../data/navlinks";
import { Link } from "react-router-dom";



export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <motion.nav className="fixed top-0 z-50 flex items-center justify-between w-full py-4 px-6 md:px-16 lg:px-24 xl:px-32 backdrop-blur"
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
            >
                <Link to="/" onClick={() => window.scrollTo(0, 0)}>
                    <img className="h-12 w-auto cursor-pointer" src="/assets/logo.png" alt="logo" />
                </Link>
                <div className="hidden md:flex items-center gap-8 transition duration-500">
                    {navlinks.map((link) => (
                        <a key={link.name} href={link.href} className="hover:text-emerald-500 transition">
                            {link.name}
                        </a>
                    ))}
                </div>

                <button className="hidden md:block px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 transition-all rounded-full">
                    Comienza tu prueba gratuita
                </button>
                <button onClick={() => setIsOpen(true)} className="md:hidden">
                    <MenuIcon size={26} className="active:scale-90 transition" />
                </button>
            </motion.nav>

<div className={`fixed inset-0 z-100 bg-black/40 backdrop-blur flex flex-col items-center justify-center text-lg gap-8 md:hidden transition-transform duration-400 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>

    {navlinks.map((link) => (
        link.href.startsWith("#") ? (
            // Si es una sección de la misma página (#pricing)
            <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="hover:text-emerald-500 transition"
            >
                {link.name}
            </a>
        ) : (
            // Si es una ruta real
            <Link
                key={link.name}
                to={link.href}
                onClick={() => {
                    setIsOpen(false);
                    window.scrollTo(0, 0); // sube al inicio si vas a /
                }}
                className="hover:text-emerald-500 transition"
            >
                {link.name}
            </Link>
        )
    ))}

    <button
        onClick={() => setIsOpen(false)}
        className="active:ring-3 active:ring-white aspect-square size-10 p-1 items-center justify-center bg-emerald-600 hover:bg-emerald-700 transition text-white rounded-md flex"
    >
        <XIcon />
    </button>
</div>        </>
    );
}