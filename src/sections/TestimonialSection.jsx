import Marquee from "react-fast-marquee";
import SectionTitle from "../components/SectionTitle";
import TestimonialCard from "../components/TestimonialCard";
import { testimonialsData } from "../data/testimonial";

export default function TestimonialSection() {
    return (
        <div id="testimonials" className="px-4 md:px-16 lg:px-24 xl:px-32">
            <SectionTitle text1="Testimonios" text2="No se fíen solo de nuestras palabras." text3="Escucha lo que dicen nuestros usuarios. Siempre buscamos maneras de mejorar. Si tu experiencia con nosotros ha sido positiva, déjanos una reseña." />

            <Marquee className="mx-auto mt-11 max-w-5xl" gradient={true} speed={25} gradientColor="#020617">
                <div className="flex items-stretch justify-center overflow-hidden py-5">
                    {[...testimonialsData, ...testimonialsData].map((testimonial, index) => (
                        <TestimonialCard key={index} index={index} testimonial={testimonial} />
                    ))}
                </div>
            </Marquee>
            <Marquee className="mx-auto max-w-5xl" gradient={true} speed={25} direction="right" gradientColor="#020617">
                <div className="flex items-stretch justify-center overflow-hidden py-5">
                    {[...testimonialsData, ...testimonialsData].map((testimonial, index) => (
                        <TestimonialCard key={index} index={index} testimonial={testimonial} />
                    ))}
                </div>
            </Marquee>

        </div>
    );
}