import { MenuIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";
import { navlinks } from "../data/navlinks";
import { Link } from "react-router-dom";



export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <motion.nav className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-16 lg:px-24 xl:px-32"
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 250, damping: 70, mass: 1 }}
            >
                <div className="mx-auto flex w-full max-w-7xl items-center justify-between rounded-full border border-white/10 bg-slate-950/72 px-4 py-3 shadow-[0_20px_60px_-30px_rgba(15,23,42,.92)] backdrop-blur-xl">
                    <Link to="/" onClick={() => window.scrollTo(0, 0)}>
                        <img className="h-11 w-auto cursor-pointer" src="/assets/logo.png" alt="logo" />
                    </Link>
                    <div className="hidden md:flex items-center gap-8 text-sm text-slate-300 transition duration-500">
                        {navlinks.map((link) => (
                            <a key={link.name} href={link.href} className="transition hover:text-emerald-300">
                                {link.name}
                            </a>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        <button className="hidden md:inline-flex rounded-full border border-emerald-400/25 bg-emerald-400/10 px-6 py-2.5 text-emerald-50 shadow-[0_12px_34px_-18px_rgba(16,185,129,.8)] transition-all hover:-translate-y-0.5 hover:bg-emerald-400/15">
                            Comienza tu prueba gratuita
                        </button>
                        <button onClick={() => setIsOpen(true)} className="md:hidden rounded-full border border-white/10 bg-white/5 p-2 text-slate-100 transition hover:bg-white/10">
                            <MenuIcon size={22} className="active:scale-90 transition" />
                        </button>
                    </div>
                </div>
            </motion.nav>

            <div className={`fixed inset-0 z-[100] bg-slate-950/80 backdrop-blur-md flex flex-col items-center justify-center text-lg gap-8 md:hidden transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>

                <div className="flex flex-col items-center gap-6 rounded-[28px] border border-white/10 bg-slate-950/82 px-8 py-10 shadow-[0_30px_80px_-40px_rgba(15,23,42,.95)]">
                    {navlinks.map((link) => (
                        link.href.startsWith("#") ? (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="text-slate-200 transition hover:text-emerald-300"
                            >
                                {link.name}
                            </a>
                        ) : (
                            <Link
                                key={link.name}
                                to={link.href}
                                onClick={() => {
                                    setIsOpen(false);
                                    window.scrollTo(0, 0);
                                }}
                                className="text-slate-200 transition hover:text-emerald-300"
                            >
                                {link.name}
                            </Link>
                        )
                    ))}

                    <button
                        onClick={() => setIsOpen(false)}
                        className="mt-2 flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 active:scale-95"
                    >
                        <XIcon size={20} />
                    </button>
                </div>
            </div>
        </>
    );
}