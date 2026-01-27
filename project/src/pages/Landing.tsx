import React from "react";
import HeroSection from "../components/HeroSection";

/**
 * LANDING PAGE - Page d'accueil
 * Section 1: Fond bleu avec image blue.svg (HeroSection)
 * Section 2: Fond blanc avec texture noise (E3E3E3, E7E7E7, D7D7D7, EFEFEF)
 */
export default function Landing() {
	return (
		<div className="relative flex flex-col min-h-screen w-full max-w-[100vw] overflow-x-hidden">
			
			{/* ============================================
				SECTION 1 : HERO SECTION
				Première section avec header et fond bleu
			============================================ */}
			<HeroSection />

			{/* ============================================
				BANDE DIAGONALE JAUNE
				Chevauche la section 1 (bleu) et la section 2 (gris).
				Texte bleu: SOCIAL MEDIA MANAGEMENT * DESGIN GRAPHIQUE * SHOOTING VIDEOS
			============================================ */}
			<div
				className="absolute left-1/2 w-[200vw] min-h-[5rem] h-36 sm:h-40 md:h-48 lg:h-52 flex items-center justify-center z-50 overflow-hidden"
				style={{
					top: 'calc(100vh + 250px)',
					transform: 'translate(-50%, -50%) rotate(4deg)',
					backgroundColor: '#F2CB05',
				}}
			>
				<div className="landing-marquee-track flex items-center gap-6 sm:gap-8 md:gap-12 lg:gap-16">
					<span className="landing-marquee-text yellow-band-text text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl uppercase whitespace-nowrap shrink-0 px-2 sm:px-4">
						SOCIAL MEDIA MANAGEMENT * DESGIN GRAPHIQUE * SHOOTING VIDEOS
					</span>
					<span className="landing-marquee-text yellow-band-text text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl uppercase whitespace-nowrap shrink-0 px-2 sm:px-4">
						SOCIAL MEDIA MANAGEMENT * DESGIN GRAPHIQUE * SHOOTING VIDEOS
					</span>
					<span className="landing-marquee-text yellow-band-text text-2xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl uppercase whitespace-nowrap shrink-0 px-2 sm:px-4">
						SOCIAL MEDIA MANAGEMENT * DESGIN GRAPHIQUE * SHOOTING VIDEOS
					</span>
				</div>
				<style>{`
					@keyframes landing-marquee {
						0% { transform: translateX(0); }
						100% { transform: translateX(-33.333%); }
					}
					.landing-marquee-track {
						animation: landing-marquee 25s linear infinite;
					}
					@media (max-width: 640px) {
						.landing-marquee-track { animation-duration: 35s; }
					}
				`}</style>
			</div>

			{/* ============================================
				SECTION 2 : FOND BLANC AVEC TEXTURE NOISE
				Deuxième section avec fond blanc et texture noise
				Couleurs: E3E3E3, E7E7E7, D7D7D7, EFEFEF
			============================================ */}
			<section className="relative w-full max-w-[100vw] min-h-screen noise-bg-white overflow-x-hidden">
				{/* Contenu de la deuxième section */}
				<div className="relative z-10 min-h-screen flex items-center justify-center">
					{/* Le contenu sera ajouté ici étape par étape */}
					<div className="text-gray-800 text-xl">Section 2 - White with Noise</div>
				</div>
			</section>
		</div>
	);
}
