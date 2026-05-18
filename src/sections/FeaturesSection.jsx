import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { featuresData } from "../data/features";
import SectionTitle from "../components/SectionTitle";

export default function FeaturesSection() {
    return (
        <div id="features" className="relative px-4 md:px-16 lg:px-24 xl:px-32">
            <SectionTitle text1="Características" text2="Lo que obtienes" text3="Sistema completo de reservas — todo lo necesario para automatizar tu negocio." />
            <div className="mt-16 flex flex-wrap items-stretch justify-center gap-6 px-6 md:gap-4">
                {featuresData.map((feature, index) => (
                    <motion.div key={index} className={`${index === 1 ? 'rounded-[28px] p-px bg-gradient-to-br from-emerald-400/60 via-emerald-600/30 to-slate-700/30' : ''}`}
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: `${index * 0.15}`, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <div className="surface-panel h-full max-w-80 w-full space-y-4 p-6 transition duration-300 hover:-translate-y-1 hover:border-white/15 hover:bg-white/[0.05]">
                            <img className="size-12" src={feature.icon} alt={feature.title} />
                            <h3 className="font-display text-lg font-semibold text-white">
                                {feature.title}
                            </h3>
                            <p className="text-slate-400 line-clamp-2 pb-2 leading-7">
                                {feature.description}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>
            <div className="relative mx-auto mt-40 max-w-5xl">
                <div className="absolute -left-20 -top-10 -z-50 size-[26rem] rounded-full bg-emerald-500/16 blur-3xl"></div>
                <motion.p className="text-slate-300 text-lg text-left max-w-3xl"
                    initial={{ y: 150, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    ReserGo convierte cada click en una reserva confirmada, 24 horas al día, 7 días a la semana.
                </motion.p>
                <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-3">
                    <motion.div className="md:col-span-2"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                    >
                        <div className="surface-panel overflow-hidden p-2">
                            <img src="/assets/Presentación-de-características-1.jpg" alt="features showcase" width={1000} height={500} className="w-full rounded-[22px]" />
                        </div>

                    </motion.div>
                    <motion.div className="md:col-span-1"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <div className="surface-panel overflow-hidden p-2">
                            <img src="/assets/Presentación-de-características-2.jpg" alt="features showcase" width={1000} height={500} className="w-full rounded-[22px] transition duration-300 hover:-translate-y-0.5" />
                        </div>
                        <h3 className="font-display mt-6 text-[24px]/[1.35] font-semibold text-slate-100">Recupera tu tiempo y multiplica tus ingresos en piloto automático </h3>
                        <p className="mt-3 text-slate-400 leading-7">Mientras tú te enfocas en lo que más importa, nosotros convertimos visitantes en clientes leales.</p>
                        <a href="" className="group mt-4 flex items-center gap-2 text-emerald-300 transition hover:text-emerald-200">
                            Descubre cómo lo logramos
                            <ArrowUpRight className="size-5 group-hover:translate-x-0.5 transition duration-300" />
                        </a>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}