import React from "react";
import { motion } from "framer-motion";
import ImageWithFallback from "./ImageWithFallback";

export default function Hero() {
  return (
    <section className="relative h-[680px] md:h-[700px] bg-[#044BD9] overflow-visible blue-grain-bg">
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/71500f8c-e458-400d-aa78-d58c394e1b37"
          className="absolute left-1/2 -translate-x-1/2 top-[120px] w-[980px] h-[560px] object-cover"
          alt="Hero"
          style={{ filter: "saturate(115%) contrast(105%)" }}
        />
      </div>
      <div className="relative mx-auto max-w-[1440px] px-6 pt-16">
        <header className="relative flex items-center justify-between mb-8 md:mb-12">
          <div className="flex flex-col items-start z-20">
            <div className="w-6 h-6 mb-1 bg-[#F2CB05] transform rotate-45"></div>
            <div className="flex flex-col">
              <span className="text-white text-2xl md:text-3xl lg:text-4xl font-bold font-anton">LAB</span>
              <span className="text-white text-2xl md:text-3xl lg:text-4xl font-bold font-anton">77</span>
            </div>
            <span className="text-white text-[9px] md:text-[10px] tracking-widest uppercase font-normal">agency</span>
          </div>
          <nav className="hidden lg:flex items-center gap-6 md:gap-8 absolute left-1/2 -translate-x-1/2 z-20">
            <a href="#" className="text-[#F2CB05] text-xs md:text-sm font-bold uppercase hover:text-white transition">ACCUEIL</a>
            <a href="#" className="text-white text-xs md:text-sm font-bold uppercase hover:text-[#F2CB05] transition">NOS SERVICES</a>
            <a href="#" className="text-white text-xs md:text-sm font-bold uppercase hover:text-[#F2CB05] transition">BLOG</a>
            <a href="#" className="text-white text-xs md:text-sm font-bold uppercase hover:text-[#F2CB05] transition">PORTFOLIO</a>
            <a href="#" className="text-white text-xs md:text-sm font-bold uppercase hover:text-[#F2CB05] transition">CONTACT</a>
          </nav>
          <div className="hidden md:flex items-center ml-auto gap-2 z-20">
            <span className="text-white text-sm font-bold">(+216) 29 444 077</span>
          </div>
        </header>
        <div className="relative w-full pb-0">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-anton text-[#F2CB05] text-[180px] sm:text-[200px] md:text-[220px] leading-[0.85] text-center"
          >
            CREATIVE
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-anton text-outline-yellow-blue text-[180px] sm:text-[200px] md:text-[220px] leading-[0.85] text-center"
          >
            AGENCY
          </motion.h2>
          <div className="absolute left-6 top-[160px]">
            <div className="flex flex-col gap-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-white text-[42px] font-bold">100</span>
                  <span className="text-[#F2CB05] text-[42px] font-bold">+</span>
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <div className="w-10 h-[2px] bg-white"></div>
                  <span className="text-white text-[11px] tracking-widest">CLIENTS SATISFAITS</span>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-white text-[42px] font-bold">50</span>
                  <span className="text-[#F2CB05] text-[42px] font-bold">+</span>
                </div>
                <div className="flex items-center gap-3 mt-1">
                  <div className="w-10 h-[2px] bg-white"></div>
                  <span className="text-white text-[11px] tracking-widest">PROJETS ACCOMPLIS</span>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute right-6 top-[210px] flex items-center gap-3">
            <a className="text-white text-sm font-bold py-2 px-4 border-2 border-white flex items-center gap-2">
              <span>DEMANDER UN DEVIS</span>
              <span className="w-2.5 h-2.5 rounded-full bg-[#F2CB05] inline-block"></span>
            </a>
            <button className="w-10 h-10 rounded-full bg-[#F2CB05] text-[#044BD9] text-base">►</button>
          </div>
          <div className="absolute right-6 top-[140px] max-w-[260px] text-white text-xs">
            La performance naît de la bienveillance, la stratégie vibre avec l’émotion.
          </div>
          <div className="absolute right-10 top-10 flex flex-col items-end gap-1">
            <div className="w-10 h-1 bg-white"></div>
            <div className="w-6 h-1 bg-white"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
