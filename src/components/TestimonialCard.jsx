import { motion } from "motion/react";

export default function TestimonialCard({ testimonial, index }) {
    return (
        <motion.div className="group relative mx-4 w-80 shrink-0 overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.03] p-5 shadow-[0_20px_80px_-50px_rgba(15,23,42,.9)] backdrop-blur-xl"
            initial={{ y: 150, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: `${index * 0.15}`, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
        >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.08),transparent_35%)] opacity-0 transition group-hover:opacity-100"></div>
            <div className="relative flex items-start gap-3">
                <img className="size-12 rounded-full border border-white/10 object-cover" src={testimonial.image} alt={testimonial.name} />
                <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                        <p className="font-display text-base font-semibold text-slate-50">{testimonial.name}</p>
                        <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-100">Verificado</span>
                    </div>
                    <p className="text-sm text-slate-400">{testimonial.role}</p>
                    <p className="mt-1 text-xs text-slate-500">{testimonial.business} · {testimonial.location}</p>
                </div>
            </div>
            <p className="relative pt-5 text-sm leading-6 text-slate-300 line-clamp-3">
                {testimonial.quote}
            </p>
            <p className="relative mt-4 text-xs uppercase tracking-[0.18em] text-slate-500">{testimonial.date}</p>
        </motion.div>
    );
}