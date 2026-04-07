"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="reveal-blur"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="mediumLarge"
        background="blurBottom"
        cardStyle="gradient-bordered"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Inicial",          id: "hero"},
        {
          name: "Residencial",          id: "services"},
        {
          name: "Automotiva",          id: "services"},
        {
          name: "Avaliações",          id: "testimonials"},
      ]}
      brandName="Belo Estética"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "gradient-bars"}}
      title="Especialistas em Limpeza e Higienização de Estofados no DF"
      description="Deixe seu estofado novo de novo. Lavagem a seco com higienização profunda inclusa: eliminamos ácaros, fungos e bactérias. ⭐⭐⭐⭐⭐ 4,9/5 Avaliações no Google"
      avatars={[
        { src: "http://img.b2bpic.net/free-photo/man-doing-professional-home-cleaning-service_23-2150359019.jpg", alt: "Client 1" },
        { src: "http://img.b2bpic.net/free-photo/pillow-sofa_74190-444.jpg", alt: "Client 2" },
        { src: "http://img.b2bpic.net/free-photo/comfortable-leather-seats-add-elegance-driving-generated-by-ai_188544-27222.jpg", alt: "Client 3" },
        { src: "http://img.b2bpic.net/free-photo/white-pillow-bed_74190-6234.jpg", alt: "Client 4" },
        { src: "http://img.b2bpic.net/free-photo/closeup-vacuum-cleaner-living-room_181624-51417.jpg", alt: "Client 5" },
      ]}
      buttons={[
        { text: "Solicitar Orçamento no WhatsApp", href: "https://wa.me/5561982406011" },
      ]}
      buttonAnimation="slide-up"
      marqueeItems={[
        { type: "text", text: "Higienização Profunda" },
        { type: "text", text: "Secagem Rápida" },
        { type: "text", text: "Eliminação de Ácaros" },
        { type: "text", text: "Atendimento Domiciliar" },
        { type: "text", text: "Qualidade Garantida" },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        { title: "Sofás e Poltronas", description: "Limpeza profunda que remove manchas e sujeiras encrustadas.", imageSrc: "http://img.b2bpic.net/free-photo/pillow-sofa_74190-444.jpg", imageAlt: "Limpeza de sofá" },
        { title: "Bancos Automotivos", description: "Higienização interna completa para seu carro.", imageSrc: "http://img.b2bpic.net/free-photo/comfortable-leather-seats-add-elegance-driving-generated-by-ai_188544-27222.jpg", imageAlt: "Limpeza de bancos automotivos" },
        { title: "Colchões", description: "Eliminação de ácaros e bactérias para sua saúde.", imageSrc: "http://img.b2bpic.net/free-photo/white-pillow-bed_74190-6234.jpg", imageAlt: "Higienização de colchões" },
        { title: "Tapetes", description: "Cuidado especializado para fibras delicadas.", imageSrc: "http://img.b2bpic.net/free-photo/closeup-vacuum-cleaner-living-room_181624-51417.jpg", imageAlt: "Limpeza de tapetes" },
      ]}
      title="Nossos Serviços"
      description="Soluções completas para ambientes limpos e saudáveis."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TestimonialCardFifteen
          useInvertedBackground={false}
          testimonial="O serviço foi impecável! Sofá ficou como novo, cheiroso e sem manchas. Profissionalismo exemplar do início ao fim."
          rating={5}
          author="Míriam Andrade"
          avatars={[{ src: "http://img.b2bpic.net/free-photo/portrait-young-brunette-woman-sitting-with-coffee-using-smartphone-cafe-chatting_1258-199048.jpg", alt: "Client 1" }]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
        />
        <TestimonialCardFifteen
          useInvertedBackground={false}
          testimonial="Atendimento pontual e extremamente cuidadoso. Recomendo fortemente para quem busca qualidade no DF!"
          rating={5}
          author="Ricardo Santos"
          avatars={[{ src: "http://img.b2bpic.net/free-photo/closeup-charming-delighted-cute-female-customer-give-positive-feedback-show-thumbsup-like-gesture-smiling-broadly-agree-recommend-perfect-product-skincare-standing-satisfied-orange-background_1258-308855.jpg", alt: "Client 2" }]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
        />
        <TestimonialCardFifteen
          useInvertedBackground={false}
          testimonial="Meus bancos automotivos ficaram impecáveis. Profissional muito atencioso e o resultado é surpreendente."
          rating={5}
          author="Ana Souza"
          avatars={[{ src: "http://img.b2bpic.net/free-photo/portrait-modern-woman-home_23-2148115589.jpg", alt: "Client 3" }]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
        />
      </div>
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Cuidando do seu conforto e saúde"
      description="Fundada em 2019 e liderada pelo especialista Damião, a Belo Estética entrega pontualidade e um serviço altamente qualificado. Cuidamos da sua casa e do seu carro com a máxima dedicação."
      bulletPoints={[
        { title: "Pontualidade", description: "Respeitamos seu tempo e agenda." },
        { title: "Qualidade", description: "Serviços qualificados e profissionais." },
        { title: "Confiança", description: "Mais de 15 anos de experiência comprovada." },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-smiling-young-woman-cleaning-house-singing_23-2147916473.jpg"
      imageAlt="Damião trabalhando"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{ variant: "gradient-bars" }}
      title="Agende sua Limpeza"
      description="Entre em contato conosco hoje para um orçamento personalizado e garanta um ambiente mais limpo e saudável."
      buttonText="Falar no WhatsApp"
      tag="Solicite Orçamento"
      imageSrc="http://img.b2bpic.net/free-photo/man-doing-professional-home-cleaning-service_23-2150359019.jpg"
      mediaAnimation="slide-up"
      onSubmit={(email) => console.log("Form submitted", email)}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="Belo Estética"
      leftLink={{ text: "Termos de Serviço", href: "#" }}
      rightLink={{ text: "© 2024 Belo Estética", href: "#" }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}