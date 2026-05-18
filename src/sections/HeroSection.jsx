import { CheckIcon, ChevronRightIcon, VideoIcon } from "lucide-react";
import { motion } from "motion/react";
import TiltedImage from "../components/TiltImage";

export default function HeroSection() {
    const specialFeatures = [
        "Sin tarjeta de crédito",
        "30 días de prueba gratuita",
        "Instalación en 15 minutos",
    ];

    return (
        <div className="relative flex flex-col items-center justify-center px-4 pb-24 pt-36 md:px-16 lg:px-24 xl:px-32">
            <div className="pointer-events-none absolute left-1/4 top-24 -z-10 size-80 rounded-full bg-emerald-500/18 blur-[120px]"></div>
            <div className="pointer-events-none absolute right-0 top-40 -z-10 size-72 rounded-full bg-emerald-400/10 blur-[140px]"></div>
            <motion.a href="#features" className="group mt-8 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1 pr-3 text-slate-200 shadow-[0_20px_50px_-30px_rgba(15,23,42,.85)] backdrop-blur-sm"
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                <span className="rounded-full bg-emerald-400/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-100">
                    NUEVO
                </span>
                <p className="flex items-center gap-1">
                    <span>Prueba gratuita de 30 días </span>
                    <ChevronRightIcon size={16} className="transition duration-300 group-hover:translate-x-0.5" />
                </p>
            </motion.a>
            <motion.h1 className="font-display max-w-4xl text-center text-5xl font-semibold tracking-tight text-slate-50 md:text-7xl md:leading-[1.02]"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
            >
                 Sistema de Reservas que{" "}
                <span className="move-gradient rounded-2xl px-3 text-nowrap text-slate-950 shadow-[0_16px_40px_-24px_rgba(16,185,129,.65)]">Trabaja 24/7.</span>
            </motion.h1>
            <motion.p className="mt-6 max-w-2xl text-center text-base leading-7 text-slate-400 md:text-lg"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                Sin complicaciones. Sin estrés. Solo reservas automáticas que llenan tu negocio mientras descansas.</motion.p>
            <motion.div className="mt-8 flex flex-col items-center gap-4 sm:flex-row"
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                <button className="rounded-full bg-emerald-500 px-7 h-12 font-semibold text-white shadow-[0_14px_34px_-18px_rgba(16,185,129,.8)] transition hover:-translate-y-0.5 hover:bg-emerald-400">
                    Comienza
                </button>
                <button className="flex h-12 items-center gap-2 rounded-full border border-emerald-400/15 bg-white/[0.03] px-6 text-slate-200 transition hover:-translate-y-0.5 hover:bg-emerald-400/10 hover:text-emerald-100">
                    <VideoIcon strokeWidth={1} />
                    <span>Ver demostración</span>
                </button>
            </motion.div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-3 md:gap-4">
                {specialFeatures.map((feature, index) => (
                    <motion.p className="flex items-center gap-2" key={index}
                        initial={{ y: 30, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: `${index * 0.2}`, duration: 0.3 }}
                    >
                        <CheckIcon className="size-5 text-emerald-400" />
                        <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-slate-300">{feature}</span>
                    </motion.p>
                ))}
            </div>
            <TiltedImage />
        </div>
    );
}