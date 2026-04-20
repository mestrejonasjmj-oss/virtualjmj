/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import React, { SVGProps } from "react";
import { 
  Coffee, 
  Layout, 
  ShoppingCart, 
  Heart, 
  CheckCircle2, 
  ArrowRight,
  ExternalLink,
  Smartphone,
  Gift
} from "lucide-react";

export default function App() {
  const products = [
    {
      id: 1,
      name: "Canecas Personalizadas",
      price: "R$ 35,00",
      description: "Alta qualidade, artes exclusivas e durabilidade garantida. O presente perfeito para qualquer ocasião.",
      icon: <Coffee className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 2,
      name: "Imãs de Geladeira",
      price: "R$ 5,00",
      description: "Personalize sua cozinha ou presenteie quem você ama com recordações que duram para sempre.",
      icon: <Gift className="w-8 h-8" />,
      image: "https://images.unsplash.com/photo-1589118949245-7d38baf380d6?auto=format&fit=crop&w=400&q=80"
    },
  ];

  const recommendations = [
    {
      name: "Mercado Livre",
      url: "https://www.mercadolivre.com.br",
      color: "bg-[#FFE600] text-[#333]",
      brand: "M",
      tag: "Parceiro Oficial"
    },
    {
      name: "Shopee",
      url: "https://shopee.com.br",
      color: "bg-[#EE4D2D] text-white",
      brand: "S",
      tag: "Ofertas do Dia"
    },
  ];

  return (
    <div className="min-h-screen selection:bg-acai-light selection:text-white flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-acai text-white h-20 shadow-[0_2px_10px_rgba(0,0,0,0.1)]">
        <div className="max-w-7xl mx-auto px-12 h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Virtual JMJ Logo" className="h-12 w-auto" referrerPolicy="no-referrer" />
            <span className="font-extrabold text-2xl tracking-[1px] uppercase hidden sm:block">Virtual JMJ</span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-semibold text-sm uppercase tracking-wider">
            <a href="#home" className="hover:text-acai-light transition-colors">Home</a>
            <a href="#produtos" className="hover:text-acai-light transition-colors">Canecas</a>
            <a href="#indicacoes" className="hover:text-acai-light transition-colors">Indicações</a>
            <a 
              href="#contato" 
              className="hover:text-acai-light transition-colors"
            >
              Contato
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header id="home" className="pt-20 min-h-[600px] flex items-center bg-[linear-gradient(135deg,#fdfdfd_0%,#f0e6ef_100%)] overflow-hidden">
        <div className="max-w-7xl mx-auto px-12 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-start"
          >
            <h1 className="text-5xl md:text-[48px] font-extrabold leading-[1.1] text-acai mb-6">
              Personalização <br />com Identidade.
            </h1>
            <p className="text-lg text-gray-500 mb-8 max-w-[400px]">
              Canecas exclusivas, imãs criativos e as melhores seleções de produtos online em um só lugar.
            </p>
            <a 
              href="#produtos" 
              className="bg-acai text-white px-10 py-4 rounded-[4px] font-bold uppercase text-sm tracking-wider hover:bg-acai-light transition-all"
            >
              Ver Catálogo
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative flex justify-center items-center py-20"
          >
            <div className="w-[350px] h-[350px] bg-acai rounded-full opacity-[0.05] absolute animate-pulse"></div>
            <div className="relative z-10 w-[300px] h-[300px] bg-white border-8 border-acai rounded-[20px] overflow-hidden flex flex-col justify-center items-center geometric-shadow">
              <img 
                src="https://images.unsplash.com/photo-1544003484-3ce69c52091c?auto=format&fit=crop&w=800&q=80" 
                alt="Caneca Personalizada Virtual JMJ" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        </div>
      </header>

      {/* Main Content Areas */}
      <main className="flex-grow">
        {/* Features / Icons Stripe */}
        <section className="bg-white border-y border-gray-100 py-10">
          <div className="max-w-7xl mx-auto px-12 grid md:grid-cols-3 gap-8">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-acai/10 rounded-lg text-acai">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-sm uppercase tracking-tight">Qualidade Premium</h3>
                <p className="text-xs text-gray-400">Artes impecáveis</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-acai/10 rounded-lg text-acai">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-sm uppercase tracking-tight">Compre Online</h3>
                <p className="text-xs text-gray-400">Rápido e prático</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-acai/10 rounded-lg text-acai">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-sm uppercase tracking-tight">Parceria Confiável</h3>
                <p className="text-xs text-gray-400">Melhores plataformas</p>
              </div>
            </div>
          </div>
        </section>

        {/* Product Cards Grid */}
        <section id="produtos" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div 
                key={product.id}
                className="bg-geometric-gray rounded-[12px] border border-gray-200 text-center flex flex-col transition-all hover:-translate-y-1 hover:shadow-md overflow-hidden"
              >
                <div className="h-48 overflow-hidden bg-white border-b border-gray-100 flex items-center justify-center">
                   <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="p-6 flex flex-col justify-center flex-grow">
                  <div className="text-acai text-[12px] uppercase font-bold mb-2 tracking-wider">
                    {product.name}
                  </div>
                  <div className="text-2xl font-extrabold text-[#333] mb-1">
                    {product.price}
                  </div>
                  <div className="text-[10px] text-gray-400 font-medium">
                    {product.id === 1 ? "Cerâmica de alta qualidade" : "Diversos tamanhos e artes"}
                  </div>
                </div>
              </div>
            ))}

            {recommendations.map((rec) => (
              <a 
                key={rec.name}
                href={rec.url}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-geometric-gray rounded-[12px] border border-gray-200 text-center flex flex-col transition-all hover:-translate-y-1 hover:shadow-md overflow-hidden group"
              >
                <div className="h-48 overflow-hidden bg-white border-b border-gray-100 flex items-center justify-center relative">
                   <img 
                    src={rec.name === "Mercado Livre" 
                      ? "https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&w=400&q=80" 
                      : "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=400&q=80"} 
                    alt={rec.name} 
                    className="w-full h-full object-cover opacity-20 grayscale group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 flex items-center justify-center text-4xl font-black text-acai opacity-80 group-hover:opacity-0 transition-opacity">
                    {rec.brand}
                  </div>
                </div>
                <div className="p-6 flex flex-col justify-center flex-grow">
                  <div className="text-acai text-[12px] uppercase font-bold mb-2 tracking-wider">
                    Indicação Premium
                  </div>
                  <div className="text-2xl font-extrabold text-[#333] mb-3">
                    {rec.name}
                  </div>
                  <div className={`inline-block py-1.5 px-4 rounded-full text-[10px] uppercase font-bold self-center shadow-sm ${rec.color}`}>
                    {rec.tag}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Brand Story / Detailed Info */}
        <section className="py-24 px-12 bg-white flex justify-center">
          <div className="max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-acai mb-6 uppercase tracking-tight italic">Excelência em cada detalhe</h2>
            <p className="text-gray-500 leading-relaxed mb-10">
              Na Virtual JMJ, acreditamos que pequenos gestos criam grandes lembranças. Nossas canecas personalizadas e imãs de geladeira são feitos com os melhores materiais do mercado para garantir que seu presente dure por muito tempo. Além disso, selecionamos as melhores ofertas nas plataformas que você já confia.
            </p>
            <a 
              href="https://wa.me/something" 
              className="inline-flex items-center gap-3 bg-acai text-white px-10 py-4 rounded-[4px] font-bold uppercase tracking-widest text-sm hover:bg-acai-light transition-all"
            >
              <ShoppingCart className="w-5 h-5" /> Iniciar Pedido
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="h-[80px] bg-acai flex flex-col justify-center items-center text-white/60 text-[12px] uppercase tracking-[1px] font-semibold text-center px-4 gap-2">
        <img src="/logo.png" alt="Logo" className="h-6 w-auto opacity-50 grayscale brightness-200" referrerPolicy="no-referrer" />
        <div>&copy; 2023 Virtual JMJ Infoprodutos - Excelência em cada detalhe</div>
      </footer>

      {/* Floating WhatsApp Button */}
      <motion.a 
        href="https://wa.me/5592985037423"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 font-bold hover:bg-[#128C7E] transition-colors"
      >
        <Smartphone className="w-6 h-6" />
        <span className="hidden sm:inline">Fale Conosco</span>
        <span className="sm:hidden">WhatsApp</span>
      </motion.a>
    </div>
  );
}

function StarIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg 
      {...props} 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
