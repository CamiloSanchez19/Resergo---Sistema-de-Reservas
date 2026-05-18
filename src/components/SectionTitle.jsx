import { motion } from "motion/react";

export default function SectionTitle({ text1, text2, text3 }) {
    return (
        <>
            <motion.p className="mt-28 mx-auto w-max rounded-full border border-emerald-400/20 bg-emerald-400/10 px-5 py-2 text-center text-xs font-semibold uppercase tracking-[0.22em] text-emerald-100 shadow-[0_12px_30px_-20px_rgba(16,185,129,.6)]"
                initial={{ y: 120, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
            >
                {text1}
            </motion.p>
            <motion.h3 className="font-display text-3xl font-semibold tracking-tight text-center mx-auto mt-4 text-slate-50 md:text-4xl"
                initial={{ y: 120, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
            >
                {text2}
            </motion.h3>
            <motion.p className="mx-auto mt-3 max-w-2xl text-center text-base leading-7 text-slate-400"
                initial={{ y: 120, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
            >
                {text3}
            </motion.p>
        </>
    );
}