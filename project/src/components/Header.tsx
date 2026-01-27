import React from "react";

/**
 * HEADER COMPONENT
 * Header avec logo, navigation et contact selon le screenshot
 */
export default function Header() {
	return (
		<header className="relative w-full z-50">
			<div className="max-w-[1920px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 py-4 sm:py-6 md:py-8">
				<div className="flex items-center justify-between">
					
					{/* ============================================
						LOGO (GAUCHE)
						Logo LAB77 avec SVG Layer_1.svg + "agency" en dessous
					============================================ */}
					<div className="flex flex-col items-start">
						{/* Logo SVG */}
						<img 
							src="/Layer_1.svg" 
							alt="LAB77 Logo" 
							className="h-12 sm:h-14 md:h-16 lg:h-20 w-auto"
						/>
					</div>
					{/* ============================================
						NAVIGATION (CENTRE)
						Liens de navigation centrés
					============================================ */}
					<nav className="hidden lg:flex items-center gap-10 md:gap-12 lg:gap-14 xl:gap-16 absolute left-1/2 -translate-x-1/2">
						<a href="#" className="text-[#F2CB05] text-base md:text-lg font-bold uppercase tracking-wide hover:text-white transition-colors whitespace-nowrap">
							ACCEUIL
						</a>
						<a href="#" className="text-white text-base md:text-lg font-bold uppercase tracking-wide hover:text-[#F2CB05] transition-colors whitespace-nowrap">
							NOS SERVICES
						</a>
						<a href="#" className="text-white text-base md:text-lg font-bold uppercase tracking-wide hover:text-[#F2CB05] transition-colors whitespace-nowrap">
							BLOG
						</a>
						<a href="#" className="text-white text-base md:text-lg font-bold uppercase tracking-wide hover:text-[#F2CB05] transition-colors whitespace-nowrap">
							PORTFOLIO
						</a>
						<a href="#" className="text-white text-base md:text-lg font-bold uppercase tracking-wide hover:text-[#F2CB05] transition-colors whitespace-nowrap">
							CONTACT
						</a>
					</nav>

					{/* ============================================
						CONTACT (DROITE)
						Icône téléphone jaune + texte contact
					============================================ */}
					<div className="flex items-center gap-3 sm:gap-4 md:gap-5">
						{/* Icône téléphone jaune */}
						<div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-full bg-[#F2CB05] flex items-center justify-center flex-shrink-0">
							<img 
								src="/phone 1.svg" 
								alt="Phone" 
								className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8"
							/>
						</div>
						{/* Texte contact */}
						<div className="flex flex-col min-w-0">
							<span className="text-white text-[10px] sm:text-xs md:text-sm font-bold uppercase leading-tight">
								CONTACTEZ NOUS
							</span>
							<span className="text-white text-xs sm:text-sm md:text-base lg:text-lg font-bold whitespace-nowrap">
								+ 216 29 444 077
							</span>
						</div>
					</div>
				</div>
			</div>
		</header>
	);
}
