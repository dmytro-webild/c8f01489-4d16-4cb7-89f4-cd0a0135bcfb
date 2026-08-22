import AboutText from '@/components/sections/about/AboutText';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTwoColumn from '@/components/sections/faq/FaqTwoColumn';
import FeaturesBorderGlow from '@/components/sections/features/FeaturesBorderGlow';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import HeroSplitVerticalMarquee from '@/components/sections/hero/HeroSplitVerticalMarquee';
import MetricsFeatureCards from '@/components/sections/metrics/MetricsFeatureCards';
import PricingLayeredCards from '@/components/sections/pricing/PricingLayeredCards';
import TestimonialMarqueeCards from '@/components/sections/testimonial/TestimonialMarqueeCards';
import { ShieldCheck, Wrench, Zap } from "lucide-react";
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroSplitVerticalMarquee
      tag="Expertos en movilidad"
      title="Tu patinete eléctrico, siempre a punto"
      description="Dominiscoot: Servicio técnico profesional, reparaciones rápidas y mantenimiento preventivo para que nada te pare."
      primaryButton={{
        text: "Reparar ahora",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Conócenos",
        href: "#about",
      }}
      leftItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/man-with-his-scooter-parking-lot-indoors_23-2149019573.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-male-courier-blue-uniform-mask-pink-service-fast-food-covid-delivery-job-virus-bike_179666-40498.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/road-parking_1127-2028.jpg",
        },
      ]}
      rightItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-repairing-bicycle_23-2148138565.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-female-bicycle-mechanic-tool-stand-background_613910-2971.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/pretty-woman-using-eco-scooter_23-2149015876.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutText
      title="Tu taller de confianza"
      primaryButton={{
        text: "Ver precios",
        href: "#pricing",
      }}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesBorderGlow
      tag="Nuestros servicios"
      title="Todo lo que tu patinete necesita"
      description="Soluciones integrales para alargar la vida útil de tu vehículo personal."
      features={[
        {
          icon: Wrench,
          title: "Reparación completa",
          description: "Diagnóstico y arreglo de cualquier avería técnica.",
        },
        {
          icon: Zap,
          title: "Revisión de batería",
          description: "Test de carga y reemplazo de celdas dañadas.",
        },
        {
          icon: ShieldCheck,
          title: "Seguridad total",
          description: "Puesta a punto de frenos, luces y neumáticos.",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="product" data-section="product">
    <SectionErrorBoundary name="product">
          <FeaturesImageBento
      tag="Galería técnica"
      title="Calidad en cada intervención"
      description="Utilizamos recambios certificados para garantizar un rendimiento óptimo."
      items={[
        {
          title: "Modelos premium",
          description: "Stock disponible",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-checking-smartphone-bike_23-2149405875.jpg",
        },
        {
          title: "Motor",
          description: "Potencia pura",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-beautiful-brunette-female-wearing-working-clothes-apron-goggles-working-sharpening-machine-workshop_613910-19743.jpg",
        },
        {
          title: "Carga",
          description: "Eficiencia total",
          imageSrc: "http://img.b2bpic.net/free-photo/man-repairing-karting-car_1157-24729.jpg",
        },
        {
          title: "Neumáticos",
          description: "Agarre firme",
          imageSrc: "http://img.b2bpic.net/free-photo/mechanic-ringing-bicycle-bell_1170-2368.jpg",
        },
        {
          title: "Herramientas",
          description: "Precisión máxima",
          imageSrc: "http://img.b2bpic.net/free-photo/carpentry-concept-with-various-tools_23-2147773335.jpg",
        },
        {
          title: "Control",
          description: "Interfaz inteligente",
          imageSrc: "http://img.b2bpic.net/free-photo/young-adult-traveling-using-sustainable-mobility_23-2149292755.jpg",
        },
        {
          title: "Frenos",
          description: "Seguridad ante todo",
          imageSrc: "http://img.b2bpic.net/free-photo/man-fixing-motorcycle-modern-workshop_158595-8105.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="metrics" data-section="metrics">
    <SectionErrorBoundary name="metrics">
          <MetricsFeatureCards
      tag="Nuestros números"
      title="Expertos en reparaciones"
      description="Más de 5 años devolviendo patinetes a la carretera."
      metrics={[
        {
          value: "1500+",
          title: "Patinetes reparados",
          features: [
            "Satisfacción total",
            "Garantía oficial",
          ],
        },
        {
          value: "24h",
          title: "Tiempo promedio",
          features: [
            "Diagnóstico rápido",
            "Reparación express",
          ],
        },
        {
          value: "99%",
          title: "Clientes felices",
          features: [
            "Recomendación garantizada",
            "Atención humana",
          ],
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="pricing" data-section="pricing">
    <SectionErrorBoundary name="pricing">
          <PricingLayeredCards
      tag="Tarifas claras"
      title="Planes de mantenimiento"
      description="Elige el plan que mejor se adapte al uso diario de tu patinete."
      plans={[
        {
          tag: "Básico",
          price: "29€",
          description: "Ajustes rápidos",
          primaryButton: {
            text: "Elegir",
            href: "#contact",
          },
          features: [
            "Presión neumáticos",
            "Apriete tornillería",
            "Engrase",
          ],
        },
        {
          tag: "Completo",
          price: "59€",
          description: "Revisión profunda",
          primaryButton: {
            text: "Elegir",
            href: "#contact",
          },
          features: [
            "Revisión frenos",
            "Limpieza motor",
            "Test batería",
            "Ajuste luces",
          ],
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonials" data-section="testimonials">
    <SectionErrorBoundary name="testimonials">
          <TestimonialMarqueeCards
      tag="Opiniones reales"
      title="Confianza de nuestros usuarios"
      description="Esto dicen quienes ya han pasado por el taller de Dominiscoot."
      testimonials={[
        {
          name: "Marc L.",
          role: "Usuario diario",
          quote: "Increíble servicio. Mi patinete vuelve a correr como el primer día.",
          imageSrc: "http://img.b2bpic.net/free-photo/succesful-businesswomen-giving-high-five_53876-15136.jpg",
        },
        {
          name: "Elena P.",
          role: "Estudiante",
          quote: "Rapidez y muy buen trato. Totalmente recomendados.",
          imageSrc: "http://img.b2bpic.net/free-photo/business-people-working-together_23-2148826968.jpg",
        },
        {
          name: "Jordi B.",
          role: "Freelance",
          quote: "La mejor opción para mantener mi herramienta de trabajo.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-happy-colleagues-sitting-cafe-break_1262-17973.jpg",
        },
        {
          name: "Carla S.",
          role: "Cliente habitual",
          quote: "Sinceros, rápidos y profesionales. Un taller 10.",
          imageSrc: "http://img.b2bpic.net/free-photo/corporate-business-people_23-2148827022.jpg",
        },
        {
          name: "David R.",
          role: "Usuario técnico",
          quote: "Saben lo que hacen. Diagnósticos precisos en poco tiempo.",
          imageSrc: "http://img.b2bpic.net/free-photo/businesspeople-discussing-digital-tablet_107420-95913.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTwoColumn
      tag="Dudas frecuentes"
      title="Todo sobre nuestras reparaciones"
      description="Resolvemos las preguntas más comunes sobre el mantenimiento de tu vehículo."
      items={[
        {
          question: "¿Cuánto tardáis en reparar?",
          answer: "La mayoría de averías simples se gestionan en 24-48 horas.",
        },
        {
          question: "¿Tenéis garantía?",
          answer: "Ofrecemos 3 meses de garantía en todas nuestras reparaciones.",
        },
        {
          question: "¿Trabajáis con todas las marcas?",
          answer: "Sí, somos expertos en los modelos más comunes del mercado.",
        },
        {
          question: "¿Debo pedir cita previa?",
          answer: "Es recomendable para asegurar una atención más rápida.",
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Contacto"
      text="¡Trae tu patinete a Dominiscoot y vuelve a rodar!"
      primaryButton={{
        text: "WhatsApp",
        href: "https://wa.me/34600000000",
      }}
      secondaryButton={{
        text: "Email",
        href: "mailto:info@dominiscoot.com",
      }}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
