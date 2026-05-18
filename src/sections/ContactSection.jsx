import { ArrowRightIcon, MailIcon, UserIcon } from "lucide-react";
import { motion } from "motion/react";
import SectionTitle from "../components/SectionTitle";

export default function ContactSection() {
    return (
        <div className="px-4 md:px-16 lg:px-24 xl:px-32">
            <SectionTitle text1="Contacto" text2="Llega a nosotros" text3="¿Listo para hacer crecer tu marca? Conectemos y construyamos algo excepcional juntos." />
            <form onSubmit={(e) => e.preventDefault()} className='surface-panel mx-auto mt-16 grid w-full max-w-3xl gap-4 p-5 text-slate-300 sm:grid-cols-2 sm:gap-5 sm:p-8' >
                <motion.div
                    initial={{ y: 150, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    <p className='mb-2 font-medium text-slate-200'>Tu nombre</p>
                    <div className='flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] pl-4 transition focus-within:border-emerald-400/35 focus-within:bg-white/[0.05]'>
                        <UserIcon className='size-5 text-slate-400' />
                        <input name='name' type="text" placeholder='Escribe tu nombre' className='w-full bg-transparent p-4 outline-none placeholder:text-slate-500' />
                    </div>
                </motion.div>

                <motion.div
                    initial={{ y: 150, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
                >
                    <p className='mb-2 font-medium text-slate-200'>Email</p>
                    <div className='flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] pl-4 transition focus-within:border-emerald-400/35 focus-within:bg-white/[0.05]'>
                        <MailIcon className='size-5 text-slate-400' />
                        <input name='email' type="email" placeholder='Introduce tu correo electrónico' className='w-full bg-transparent p-4 outline-none placeholder:text-slate-500' />
                    </div>
                </motion.div>

                <motion.div className='sm:col-span-2'
                    initial={{ y: 150, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                >
                    <p className='mb-2 font-medium text-slate-200'>Mensaje</p>
                    <textarea name='message' rows={8} placeholder='Introduce tu mensaje' className='w-full resize-none rounded-2xl border border-white/10 bg-white/[0.03] p-4 outline-none transition placeholder:text-slate-500 focus:border-emerald-400/35 focus:bg-white/[0.05]' />
                </motion.div>

                <motion.button type='submit' className='w-max rounded-full bg-emerald-500 px-10 py-3 font-semibold text-white shadow-[0_14px_34px_-18px_rgba(16,185,129,.8)] transition hover:-translate-y-0.5 hover:bg-emerald-400'
                    initial={{ y: 150, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 280, damping: 70, mass: 1 }}
                >
                    <span className="flex items-center gap-2">
                        Enviar
                        <ArrowRightIcon className="size-5" />
                    </span>
                </motion.button>
            </form>
        </div>
    );
}