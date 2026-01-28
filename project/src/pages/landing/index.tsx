import React from "react";
import HeroSection from "@/components/sections/HeroSection";

/**
 * LANDING - Page d'accueil
 * Section 1: Hero (fond bleu) | Bande jaune marquee | Section 2: fond blanc noise
 */
export default function LandingPage() {
	return (
		<div className="relative flex flex-col min-h-screen w-full max-w-[100vw] overflow-x-hidden overflow-y-auto">
			<HeroSection />
			{/* Bande jaune marquee - position responsive pour coller au hero */}
			<div
				className="absolute left-1/2 w-[200vw] min-h-[4rem] h-28 sm:h-36 md:h-44 lg:h-52 flex items-center justify-center z-50 overflow-hidden pointer-events-none"
				style={{
					top: "calc(100dvh + 140px)",
					transform: "translate(-50%, -50%) rotate(4deg)",
					backgroundColor: "#F2CB05",
				}}
			>
				<div className="landing-marquee-track flex items-center gap-4 sm:gap-6 md:gap-10 lg:gap-16">
					<span className="landing-marquee-text yellow-band-text text-base sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl 2xl:text-8xl uppercase whitespace-nowrap shrink-0 px-1 sm:px-2 md:px-4">
						SOCIAL MEDIA MANAGEMENT * DESGIN GRAPHIQUE * SHOOTING VIDEOS
					</span>
					<span className="landing-marquee-text yellow-band-text text-base sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl 2xl:text-8xl uppercase whitespace-nowrap shrink-0 px-1 sm:px-2 md:px-4">
						SOCIAL MEDIA MANAGEMENT * DESGIN GRAPHIQUE * SHOOTING VIDEOS
					</span>
					<span className="landing-marquee-text yellow-band-text text-base sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl 2xl:text-8xl uppercase whitespace-nowrap shrink-0 px-1 sm:px-2 md:px-4">
						SOCIAL MEDIA MANAGEMENT * DESGIN GRAPHIQUE * SHOOTING VIDEOS
					</span>
				</div>
				<style>{`
					@keyframes landing-marquee {
						0% { transform: translateX(0); }
						100% { transform: translateX(-33.333%); }
					}
					.landing-marquee-track {
						animation: landing-marquee 28s linear infinite;
					}
					@media (min-width: 640px) {
						.landing-marquee-track { animation-duration: 25s; }
					}
					@media (min-width: 1024px) {
						.landing-marquee-track { animation-duration: 22s; }
					}
				`}</style>
			</div>
			<section className="relative w-full max-w-[100vw] min-h-screen min-h-[100dvh] noise-bg-white overflow-x-hidden pt-24 sm:pt-28 md:pt-32">
				<div className="relative z-10 min-h-[60vh] flex items-center justify-center px-4 py-12">
					<div className="text-gray-800 text-base sm:text-xl text-center">Section 2 - White with Noise</div>
				</div>
			</section>
		</div>
	);
}
