import React from "react";
import Header from "@/components/Header";
import ImageWithFallback from "./ImageWithFallback";

/**
 * HERO SECTION - Première section avec fond bleu
 * Contient le header, image portrait-headphones.svg et Vector.svg décoratif
 */
export default function HeroSection() {
	return (
		<section 
			className="relative w-full max-w-[100vw] min-h-screen bg-cover bg-center bg-no-repeat bg-fixed overflow-hidden"
			style={{
				backgroundImage: 'url(/blue.svg)',
				backgroundColor: '#044BD9', // Fallback color
			}}
		>
			{/* Header */}
			<Header />
			
			{/* Contenu de la première section : image + texte superposés comme la maquette */}
			<div className="relative z-10 min-h-screen flex items-center justify-center">
				
				{/* ============================================
					IMAGE PRINCIPALE - portrait-headphones.svg
					Femme au centre-droite, le texte "CREATIVE AGENCY" la recouvre à gauche / centre
				============================================ */}
				<div className="relative w-full max-w-[95vw] sm:max-w-[900px] md:max-w-[1050px] lg:max-w-[1200px] xl:max-w-[1600px] h-auto flex items-center justify-center shrink-0 px-2 sm:px-0">
					<ImageWithFallback
						src="/portrait-headphones.svg"
						alt="Cheerful young woman with headphones and yellow sunglasses"
						className="w-full h-auto object-contain hq-image"
					/>
				</div>

				{/* ============================================
					TEXTE "CREATIVE AGENCY" – comme la maquette
					CREATIVE = jaune plein | AGENCY = transparent + contour jaune
					Superposé à l’image, aligné à gauche, fort chevauchement des deux mots
				============================================ */}
				<div
					className="absolute inset-0 flex items-center justify-center pointer-events-none z-30"
					data-hero-title
				>
					<div
						className="hero-title-wrap absolute left-1/2 top-[35%] sm:top-[38%] md:top-[40%] -translate-x-1/2 -translate-y-1/2 w-[96%] sm:w-[94%] md:w-[92%] lg:w-[90%] max-w-[1400px] flex flex-col items-center text-center gap-6 sm:gap-8 md:gap-10"
						data-hero-title-wrap
						style={{ transform: 'translate(-50%, -50%) scaleY(1.4)' }}
					>
						{/* CREATIVE – jaune plein #F2CB05, lettres étirées en hauteur */}
						<div
							className="hero-text-creative relative w-full shrink-0 font-black uppercase tracking-tight text-center"
							data-hero-text="creative"
							style={{
								fontSize: 'clamp(3.5rem, 22vw, 17rem)',
								fontWeight: 900,
								lineHeight: 1.1,
								fontFamily: 'system-ui, -apple-system, sans-serif',
								WebkitTextStroke: '6px #F2CB05',
								WebkitTextFillColor: 'transparent',
								color: '#F2CB05',
								transform: 'scaleY(1.15) translateX(4rem)',
								transformOrigin: 'center center',
							}}
						>
							CREATIVE
						</div>
						{/* AGENCY – transparent + contour #F2CB05, lettres étirées en hauteur */}
						<div
							className="hero-text-agency relative w-full shrink-0 font-black uppercase tracking-tight text-center"
							data-hero-text="agency"
							style={{
								fontSize: 'clamp(3.5rem, 22vw, 15rem)',
								fontWeight: 900,
								lineHeight: 0.6,
								fontFamily: 'system-ui, -apple-system, sans-serif',
								WebkitTextFillColor: 'transparent',
								WebkitTextStroke: '6px #F2CB05',
								paintOrder: 'stroke fill',
								transform: 'scaleY(1.15)',
								transformOrigin: 'center center',
							}}
						>
							AGENCY
						</div>
					</div>
				</div>

				{/* ============================================
					ÉLÉMENT DÉCORATIF - Vector.svg
					Icône son/onde positionnée près du texte "CREATIVE"
					En haut à droite, près de la fin de "CREATIVE"
				============================================ */}
				<div className="absolute top-[58%] md:top-[40%] lg:top-[14%] right-[15%] md:right-[16%] lg:right-[8%] z-40">
					<ImageWithFallback
						src="/Vector.svg"
						alt="Decorative sound wave icon"
						className="w-10 h-10 md:w-14 md:h-14 lg:w-18 lg:h-18 opacity-90"
					/>
				</div>

				{/* ============================================
					BLOC STATS GAUCHE – 100+ CLIENTS SATISFAITS / 50+ PROJETS ACCOMPLIS
					À gauche de l’image, chiffres blancs, + et traits jaunes
				============================================ */}
				<div className="absolute left-8 sm:left-10 md:left-12 lg:left-14 xl:left-16 top-[55%] sm:top-[56%] -translate-y-1/2 z-30 flex flex-col gap-6 md:gap-8 text-center">
					<div className="flex flex-col items-center gap-1">
						<div className="flex flex-col items-start w-fit">
							<div className="flex items-start gap-0.5">
								<span className="text-white font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-none">100</span>
								<span className="text-[#F2CB05] font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl leading-none mt-0.5">+</span>
							</div>
							<span className="text-white text-xs sm:text-sm md:text-base uppercase tracking-wide font-medium">Clients satisfaits</span>
							<div className="w-[170px] sm:w-[180px] h-0.5 bg-[#F2CB05] mt-2" />
						</div>
					</div>
					<div className="flex flex-col items-center gap-1">
						<div className="flex flex-col items-start w-fit">
							<div className="flex items-start gap-0.5">
								<span className="text-white font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-none">50</span>
								<span className="text-[#F2CB05] font-bold text-lg sm:text-xl md:text-2xl lg:text-3xl leading-none mt-0.5">+</span>
							</div>
							<span className="text-white text-xs sm:text-sm md:text-base uppercase tracking-wide font-medium">Projets accomplis</span>
							<div className="w-[170px] sm:w-[180px] h-0.5 bg-[#F2CB05] mt-2" />
						</div>
					</div>
				</div>

				{/* ============================================
					BLOC BAS DROITE – Texte + DEMANDER UN DEVIS + Play
					Aligné à la même hauteur que le bloc stats gauche (top 55–56%)
				============================================ */}
				<div className="absolute right-4 sm:right-8 md:right-12 lg:right-20 xl:right-28 top-[50%] sm:top-[64%] -translate-y-1/2 z-30 flex flex-col gap-3 sm:gap-4 md:gap-5 max-w-[260px] sm:max-w-[300px] md:max-w-[320px] lg:max-w-[340px]">
					<p className="text-white text-sm md:text-base leading-relaxed font-light text-left w-full whitespace-pre-line">
						La performance naît de la{'\n'}bienveillance, la stratégie{'\n'}vibre avec l’émotion
					</p>
					<a
						href="#devis"
						className="inline-block transition-opacity hover:opacity-90 shrink-0 w-fit"
						aria-label="Demander un devis"
					>
						<ImageWithFallback
							src="/Demander-un-devis.svg"
							alt="Demander un devis"
							className="h-11 md:h-12 lg:h-14 w-auto object-contain"
						/>
					</a>
					<div className="flex justify-end">
						<button
							type="button"
							className="rounded-full transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-white/50 shrink-0"
							aria-label="Lire la vidéo"
						>
							<ImageWithFallback
								src="/play.svg"
								alt="Play"
								className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 object-contain"
							/>
						</button>
					</div>
				</div>
			</div>
		</section>
	);
}
