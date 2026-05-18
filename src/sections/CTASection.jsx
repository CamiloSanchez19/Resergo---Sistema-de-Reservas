import { motion } from "motion/react";

export default function CTASection() {
    return (
        <motion.div className="surface-panel relative mx-4 mt-40 max-w-6xl overflow-hidden px-6 py-12 text-left md:mx-auto md:flex md:flex-row md:items-center md:justify-between md:px-10"
            initial={{ y: 150, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
        >
            <div className="pointer-events-none absolute -left-10 top-0 size-40 rounded-full bg-emerald-500/20 blur-3xl"></div>
            <div className="pointer-events-none absolute -right-8 bottom-0 size-40 rounded-full bg-emerald-400/10 blur-3xl"></div>
            <div>
                <motion.p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-200"
                    initial={{ y: 80, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
                >
                    Reserva más limpia
                </motion.p>
                <motion.h1 className="font-display max-w-2xl text-4xl font-semibold tracking-tight text-white md:text-[46px] md:leading-[56px]"
                    initial={{ y: 80, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
                >
                    ¿Listo para transformar tu negocio?
                </motion.h1>
                <motion.p className="mt-3 max-w-xl text-base leading-7 text-slate-400"
                    initial={{ y: 80, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, damping: 70, mass: 1 }}
                >
                    Tu sistema de reservas 24/7 está a un clic de distancia.
                </motion.p>
            </div>
            <motion.button className="mt-6 rounded-full bg-emerald-500 px-12 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-18px_rgba(16,185,129,.85)] transition hover:-translate-y-0.5 hover:bg-emerald-400 md:mt-0"
                initial={{ y: 80, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
            >
                Comienza
            </motion.button>
        </motion.div>
    );
}