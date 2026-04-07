"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterSimple from '@/components/sections/footer/FooterSimple';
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
          name: "Inicial",
          id: "hero",
        },
        {
          name: "Residencial",
          id: "services",
        },
        {
          name: "Automotiva",
          id: "services",
        },
        {
          name: "Avaliações",
          id: "testimonials",
        },
      ]}
      brandName="Belo Estética"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "gradient-bars",
      }}
      title="Especialistas em Limpeza e Higienização de Estofados no DF"
      description="Deixe seu estofado novo de novo. Lavagem a seco com higienização profunda inclusa: eliminamos ácaros, fungos e bactérias. ⭐⭐⭐⭐⭐ 4,9/5 Avaliações no Google"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/man-doing-professional-home-cleaning-service_23-2150359019.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pillow-sofa_74190-444.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/comfortable-leather-seats-add-elegance-driving-generated-by-ai_188544-27222.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/white-pillow-bed_74190-6234.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-vacuum-cleaner-living-room_181624-51417.jpg",
          alt: "Client 5",
        },
      ]}
      buttons={[
        {
          text: "Solicitar Orçamento no WhatsApp",
          href: "https://wa.me/5561982406011",
        },
      ]}
      buttonAnimation="slide-up"
      marqueeItems={[
        {
          type: "text",
          text: "Higienização Profunda",
        },
        {
          type: "text",
          text: "Secagem Rápida",
        },
        {
          type: "text",
          text: "Eliminação de Ácaros",
        },
        {
          type: "text",
          text: "Atendimento Domiciliar",
        },
        {
          type: "text",
          text: "Qualidade Garantida",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Sofás e Poltronas",
          description: "Limpeza profunda que remove manchas e sujeiras encrustadas.",
          imageSrc: "http://img.b2bpic.net/free-photo/pillow-sofa_74190-444.jpg",
          imageAlt: "Limpeza de sofá",
        },
        {
          title: "Bancos Automotivos",
          description: "Higienização interna completa para seu carro.",
          imageSrc: "http://img.b2bpic.net/free-photo/comfortable-leather-seats-add-elegance-driving-generated-by-ai_188544-27222.jpg",
          imageAlt: "Limpeza de bancos automotivos",
        },
        {
          title: "Colchões",
          description: "Eliminação de ácaros e bactérias para sua saúde.",
          imageSrc: "http://img.b2bpic.net/free-photo/white-pillow-bed_74190-6234.jpg",
          imageAlt: "Higienização de colchões",
        },
        {
          title: "Tapetes",
          description: "Cuidado especializado para fibras delicadas.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-vacuum-cleaner-living-room_181624-51417.jpg",
          imageAlt: "Limpeza de tapetes",
        },
      ]}
      title="Nossos Serviços"
      description="Soluções completas para ambientes limpos e saudáveis."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFifteen
      useInvertedBackground={false}
      testimonial="O melhor de Brasília, sem dúvidas. Confio no Damião há mais de 15 anos. Indico e assino embaixo."
      rating={5}
      author="Míriam Andrade"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-smiling-young-woman-cleaning-house-singing_23-2147916473.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/pillow-sofa_74190-444.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/comfortable-leather-seats-add-elegance-driving-generated-by-ai_188544-27222.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/white-pillow-bed_74190-6234.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-vacuum-cleaner-living-room_181624-51417.jpg",
          alt: "Client 5",
        },
      ]}
      ratingAnimation="slide-up"
      avatarsAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Cuidando do seu conforto e saúde"
      description="Fundada em 2019 e liderada pelo especialista Damião, a Belo Estética entrega pontualidade e um serviço altamente qualificado. Cuidamos da sua casa e do seu carro com a máxima dedicação."
      bulletPoints={[
        {
          title: "Pontualidade",
          description: "Respeitamos seu tempo e agenda.",
        },
        {
          title: "Qualidade",
          description: "Serviços qualificados e profissionais.",
        },
        {
          title: "Confiança",
          description: "Mais de 15 anos de experiência comprovada.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/beautiful-smiling-young-woman-cleaning-house-singing_23-2147916473.jpg"
      imageAlt="Damião trabalhando"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      title="Agende sua Limpeza"
      description="Atendimento rápido via WhatsApp: (61) 98240-6011"
      buttonText="Falar no WhatsApp"
      tag="Contato"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Localização",
          items: [
            {
              label: "Quadra 32 conjunto A - Paranoá, 71573-201",
              href: "#",
            },
            {
              label: "Atendemos Paranoá, Brasília - DF",
              href: "#",
            },
          ],
        },
        {
          title: "Horário",
          items: [
            {
              label: "Segunda a Sexta, 08h às 18h",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Belo Estética"
      bottomRightText="Desenvolvido por Webild"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
