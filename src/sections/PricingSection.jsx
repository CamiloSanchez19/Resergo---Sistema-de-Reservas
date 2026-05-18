import { CheckIcon } from "lucide-react";
import { motion } from "motion/react";
import { pricingData } from "../data/pricing";
import SectionTitle from "../components/SectionTitle";

export default function PricingSection() {
    return (
        <div id="pricing" className="px-4 md:px-16 lg:px-24 xl:px-32">
            <SectionTitle text1="Precios" text2="Nuestros planes de precios" text3="Opciones de precios flexibles diseñadas para satisfacer sus necesidades, tanto si está empezando como si está ampliando su negocio." />

            <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-3">
                {pricingData.map((plan, index) => (
                    <motion.div key={index} className={`relative h-full rounded-[28px] border p-6 pb-8 text-left ${plan.mostPopular ? 'border-emerald-400/30 bg-white/[0.05] shadow-[0_20px_80px_-42px_rgba(16,185,129,.7)]' : 'border-white/10 bg-white/[0.03]'}`}
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: `${index * 0.15}`, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        {plan.mostPopular && (
                            <p className="absolute left-5 top-0 -translate-y-1/2 rounded-full border border-emerald-300/30 bg-emerald-300/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-100">Más Popular</p>
                        )}
                        <p className="font-display text-lg font-semibold text-slate-100">{plan.name}</p>
                        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white">${plan.price}<span className="ml-2 text-sm font-medium text-slate-500">/{plan.period}</span></h1>
                        <ul className="mt-6 space-y-3 text-slate-300">
                            {plan.features.map((feature, index) => (
                                <li key={index} className="flex items-center gap-2">
                                    <CheckIcon className="size-4 text-emerald-300" />
                                    <p className="leading-6">{feature}</p>
                                </li>
                            ))}
                        </ul>
                        <button type="button" className={`mt-8 w-full rounded-full px-5 py-3 font-semibold transition-all ${plan.mostPopular ? 'bg-emerald-500 text-white shadow-[0_14px_34px_-18px_rgba(16,185,129,.9)] hover:-translate-y-0.5 hover:bg-emerald-400' : 'border border-white/10 bg-white/[0.04] text-slate-100 hover:-translate-y-0.5 hover:bg-emerald-400/10 hover:text-emerald-100'}`}>
                            Comienza
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}