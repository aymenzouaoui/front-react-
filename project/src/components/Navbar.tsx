import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed top-0 left-0 right-0 z-40">
      <div className="mx-auto max-w-[1440px] px-6">
        <div className="flex items-center py-4">
          <div className="flex items-center mr-auto gap-2">
            <span className="text-white text-3xl font-bold font-anton">LAB77</span>
            <span className="text-white text-xs tracking-widest">agency</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a className="text-[#F2CB05] text-sm font-bold">ACCUEIL</a>
            <a className="text-white text-sm font-bold">NOS SERVICES</a>
            <a className="text-white text-sm font-bold">BLOG</a>
            <a className="text-white text-sm font-bold">PORTFOLIO</a>
            <a className="text-white text-sm font-bold">CONTACT</a>
          </div>
          <div className="hidden md:flex items-center ml-8">
            <a className="text-white text-sm font-bold py-2 px-4 border-2 border-[#F2CB05]">CONTACT NOW</a>
          </div>
          <button className="md:hidden ml-auto text-white" onClick={() => setOpen(!open)}>
            <span className="text-2xl">☰</span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-[#044BD9] bg-opacity-90"
          >
            <div className="px-6 pb-4">
              <div className="flex flex-col gap-4">
                <a className="text-[#F2CB05] text-sm font-bold">ACCUEIL</a>
                <a className="text-white text-sm font-bold">NOS SERVICES</a>
                <a className="text-white text-sm font-bold">BLOG</a>
                <a className="text-white text-sm font-bold">PORTFOLIO</a>
                <a className="text-white text-sm font-bold">CONTACT</a>
                <a className="text-white text-sm font-bold py-2 px-4 border-2 border-[#F2CB05] w-fit">CONTACT NOW</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
