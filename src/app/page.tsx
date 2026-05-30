"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FeatureCardSix from '@/components/sections/feature/FeatureCardSix';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import TextAbout from '@/components/sections/about/TextAbout';
import { Diamond, Headphones, Instagram, MessageCircle, Sparkles, Tag, Truck } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="medium"
        sizing="largeSmall"
        background="blurBottom"
        cardStyle="inset"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "Destaques",
          id: "#highlights",
        },
        {
          name: "Benefícios",
          id: "#benefits",
        },
        {
          name: "Produtos",
          id: "#products",
        },
        {
          name: "Sobre Nós",
          id: "#about",
        },
        {
          name: "Depoimentos",
          id: "#testimonials",
        },
        {
          name: "Contato",
          id: "#contact",
        },
      ]}
      button={{
        text: "Falar no WhatsApp",
        href: "https://wa.me/XXXXXXXXXXX",
      }}
      logoSrc="http://img.b2bpic.net/free-photo/modern-workspace-featuring-usb-stick_58702-17212.jpg"
      logoAlt="MG Celulares Logo"
      brandName="MG Celulares"
    />
  </div>

  <div id="home" data-section="home">
      <HeroCentered
      background={{
        variant: "downward-rays-animated-grid",
      }}
      title="Os Melhores Smartphones e Acessórios com Qualidade Garantida"
      description="Encontre celulares, acessórios, assistência especializada e as melhores ofertas em tecnologia para atender todas as suas necessidades."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/business-concept-portrait-handsome-business-man-playing-digital-notebook-with-smiling-confident-face-white-backgroundcopy-space_1258-103939.jpg",
          alt: "Cliente satisfeito 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/black-bearded-male-dressed-fleece-shirt-jacket-using-smart-phone_613910-1283.jpg",
          alt: "Cliente satisfeito 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-portrait-happy-charming-african-guy-smiling-boyfriend-waiting-date-head-hunter-dream-standing-white-wall_176420-12540.jpg",
          alt: "Cliente satisfeito 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/smiling-young-man-looking-camera-winking_1262-18708.jpg",
          alt: "Cliente satisfeito 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/male-dj-grey-suit-listening-headphones-enjoying-music_114579-15960.jpg",
          alt: "Cliente satisfeito 5",
        },
      ]}
      avatarText="+100 Clientes Satisfeitos"
      buttons={[
        {
          text: "Ver Produtos",
          href: "#products",
        },
        {
          text: "Falar no WhatsApp",
          href: "https://wa.me/XXXXXXXXXXX",
        },
      ]}
      buttonAnimation="slide-up"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Qualidade Premium",
          icon: Diamond,
        },
        {
          type: "text-icon",
          text: "Entrega Rápida",
          icon: Truck,
        },
        {
          type: "text-icon",
          text: "Suporte 24/7",
          icon: Headphones,
        },
        {
          type: "text-icon",
          text: "Melhores Ofertas",
          icon: Tag,
        },
        {
          type: "text-icon",
          text: "Tecnologia de Ponta",
          icon: Sparkles,
        },
      ]}
    />
  </div>

  <div id="highlights" data-section="highlights">
      <FeatureCardSix
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Smartphones Avançados",
          description: "Desempenho e inovação para o seu dia a dia.",
          imageSrc: "http://img.b2bpic.net/free-photo/minimal-tech-setup-with-earbuds_58702-17243.jpg",
          imageAlt: "Smartphone avançado",
        },
        {
          title: "iPhones de Última Geração",
          description: "A experiência Apple que você merece.",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-businesswoman-having-video-call_23-2148452681.jpg",
          imageAlt: "iPhone de última geração",
        },
        {
          title: "Capinhas Protetoras",
          description: "Estilo e segurança para seu aparelho.",
          imageSrc: "http://img.b2bpic.net/free-photo/wireless-earbuds-with-neon-cyberpunk-style-lighting_23-2151074279.jpg",
          imageAlt: "Capinhas protetoras",
        },
        {
          title: "Películas de Alta Resistência",
          description: "Proteção invisível contra arranhões.",
          imageSrc: "http://img.b2bpic.net/free-photo/new-cellphone-with-transparent-cover-isolated-white-background_58702-4617.jpg",
          imageAlt: "Películas de alta resistência",
        },
        {
          title: "Fones Bluetooth Premium",
          description: "Liberdade sonora e alta fidelidade.",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-tech-device_23-2150722621.jpg",
          imageAlt: "Fones Bluetooth premium",
        },
        {
          title: "Carregadores Rápidos",
          description: "Energia para seu dia, em menos tempo.",
          imageSrc: "http://img.b2bpic.net/free-photo/charger-usb-cable-type-c-pink-background_58702-4517.jpg",
          imageAlt: "Carregadores rápidos",
        },
        {
          title: "Smartwatches Inteligentes",
          description: "Conectividade e saúde no seu pulso.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-checking-pulse-after-running-bali_72229-1589.jpg",
          imageAlt: "Smartwatches inteligentes",
        },
      ]}
      title="Descubra Nossos Destaques"
      description="Explore nossa curadoria de produtos e encontre a tecnologia perfeita para você. Qualidade e inovação ao seu alcance."
    />
  </div>

  <div id="benefits" data-section="benefits">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="Por Que Escolher a MG Celulares?"
      tag="Nossos Diferenciais"
      metrics={[
        {
          id: "b1",
          value: "100%",
          description: "Produtos Originais e de Procedência",
        },
        {
          id: "b2",
          value: "Garantia",
          description: "Certificação de Qualidade em Todo Item",
        },
        {
          id: "b3",
          value: "Suporte",
          description: "Atendimento Especializado e Personalizado",
        },
        {
          id: "b4",
          value: "Ofertas",
          description: "Os Melhores Preços do Mercado",
        },
        {
          id: "b5",
          value: "Pós-Venda",
          description: "Apoio Completo Após Sua Compra",
        },
        {
          id: "b6",
          value: "Ágil",
          description: "Entrega Rápida e Segura para Você",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={false}
      carouselMode="buttons"
      products={[
        {
          id: "p1",
          name: "Smartphone Gamer XZ Pro",
          price: "Solicitar Orçamento",
          imageSrc: "http://img.b2bpic.net/free-photo/gradient-glass-phone-16-pro-max_187299-47449.jpg",
          imageAlt: "Smartphone Gamer XZ Pro",
        },
        {
          id: "p2",
          name: "iPhone 15 Ultra",
          price: "Solicitar Orçamento",
          imageSrc: "http://img.b2bpic.net/free-photo/tilt-vintage-camera-against-pink-background_23-2148084293.jpg",
          imageAlt: "iPhone 15 Ultra",
        },
        {
          id: "p3",
          name: "Smartphone Robusto Titanium",
          price: "Solicitar Orçamento",
          imageSrc: "http://img.b2bpic.net/free-photo/destruction-smartphone-scene_23-2151500123.jpg",
          imageAlt: "Smartphone Robusto Titanium",
        },
        {
          id: "p4",
          name: "Fone Bluetooth ANC Supreme",
          price: "Solicitar Orçamento",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-portrait-young-woman-with-long-curly-hair-enjoying-lovely-music-through-blue-headphones-walking-seafront-smiling-with-closed-eyes-cheerful-mood_197531-2951.jpg",
          imageAlt: "Fone Bluetooth ANC Supreme",
        },
        {
          id: "p5",
          name: "Power Bank Ultracompacto 20000mAh",
          price: "Solicitar Orçamento",
          imageSrc: "http://img.b2bpic.net/free-photo/disc-disk-port-copy-data_1232-4119.jpg",
          imageAlt: "Power Bank Ultracompacto",
        },
        {
          id: "p6",
          name: "Carregador Wireless Ultra Rápido",
          price: "Solicitar Orçamento",
          imageSrc: "http://img.b2bpic.net/free-photo/innovative-smartphone-charger-advanced-technology-concept_53876-30409.jpg",
          imageAlt: "Carregador Wireless Ultra Rápido",
        },
      ]}
      title="Produtos em Destaque"
      description="Conheça alguns dos nossos produtos mais procurados e aproveite as melhores ofertas."
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="Nossa História: Paixão por Tecnologia e Compromisso com Você"
      description="Na MG Celulares, nossa jornada começou com a paixão por conectar pessoas ao mundo através da tecnologia. Desde o início, buscamos oferecer não apenas produtos, mas soluções completas em smartphones e acessórios eletrônicos. Com anos de experiência no mercado, construímos uma reputação de confiança e credibilidade, pautada na qualidade dos nossos produtos e no atendimento especializado. Nosso compromisso é garantir a sua satisfação, proporcionando uma experiência de compra transparente e um suporte pós-venda que faz toda a diferença. Venha fazer parte da família MG Celulares e descubra um universo de tecnologia ao seu alcance."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      carouselMode="buttons"
      testimonials={[
        {
          id: "t1",
          name: "Ana Clara",
          role: "Designer Gráfica",
          company: "Criativa Soluções",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/hispanic-woman-with-curly-hair-standing-pink-background-smiling-with-hands-palms-together-receiving-giving-gesture-hold-protection_839833-25847.jpg",
          imageAlt: "Foto de Ana Clara",
        },
        {
          id: "t2",
          name: "Pedro Henrique",
          role: "Desenvolvedor de Software",
          company: "Tech Inovação",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-angry-man-cafe-holding-laptop-staring-screen-showing-clenched-fist_1258-245262.jpg",
          imageAlt: "Foto de Pedro Henrique",
        },
        {
          id: "t3",
          name: "Mariana Santos",
          role: "Empreendedora",
          company: "Estilo & Cia",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/confident-young-man-walking-european-city-street_158595-4722.jpg",
          imageAlt: "Foto de Mariana Santos",
        },
        {
          id: "t4",
          name: "Lucas Fernandes",
          role: "Estudante Universitário",
          company: "Universidade XYZ",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/successful-businessman-imagines-great-career_1163-5478.jpg",
          imageAlt: "Foto de Lucas Fernandes",
        },
        {
          id: "t5",
          name: "Julia Costa",
          role: "Consultora de Vendas",
          company: "Vendas Pro",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-unknown-man-posing-yellow-light_23-2149417614.jpg",
          imageAlt: "Foto de Julia Costa",
        },
      ]}
      kpiItems={[
        {
          value: "5 Estrelas",
          label: "Média de Avaliações",
        },
        {
          value: "+200",
          label: "Clientes Satisfeitos",
        },
        {
          value: "100%",
          label: "Qualidade Aprovada",
        },
      ]}
      title="O Que Nossos Clientes Dizem"
      description="Veja as avaliações de quem já experimentou a qualidade e o atendimento da MG Celulares."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "downward-rays-animated-grid",
      }}
      tag="Entre em Contato"
      title="Pronto para Trocar de Celular ou Encontrar o Acessório Perfeito?"
      description="Nossa equipe está pronta para te ajudar a encontrar o que você precisa. Fale conosco agora mesmo e receba um atendimento personalizado!"
      imageSrc="http://img.b2bpic.net/free-photo/smartphone-child-hands-with-incoming-mommy-call-screen_169016-43113.jpg"
      imageAlt="Fale com um especialista via WhatsApp"
      mediaAnimation="slide-up"
      mediaPosition="right"
      inputPlaceholder="Seu nome ou email (opcional)"
      buttonText="Falar com um Especialista"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoSrc="http://img.b2bpic.net/free-photo/modern-workspace-featuring-usb-stick_58702-17212.jpg"
      logoAlt="MG Celulares Logo"
      logoText="MG Celulares"
      copyrightText="© 2024 MG Celulares | Todos os direitos reservados."
      socialLinks={[
        {
          icon: Instagram,
          href: "https://instagram.com/mgacessorios",
          ariaLabel: "Instagram da MG Celulares",
        },
        {
          icon: MessageCircle,
          href: "https://wa.me/XXXXXXXXXXX",
          ariaLabel: "WhatsApp da MG Celulares",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
