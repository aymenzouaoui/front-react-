import React from "react";
import Header from "@/components/layout/Header";
import ImageWithFallback from "@/components/ui/ImageWithFallback";

/**
 * HERO SECTION - Première section avec fond bleu
 * Responsive: mobile (stack/compact), tablet & desktop (layout complet)
 */
export default function HeroSection() {
	return (
		<section
			className="relative w-full max-w-[100vw] min-h-screen min-h-[100dvh] bg-cover bg-center bg-no-repeat overflow-hidden bg-scroll md:bg-fixed"
			style={{
				backgroundImage: "url(/blue.svg)",
				backgroundColor: "#044BD9",
			}}
		>
			<Header />
			<div className="relative z-10 min-h-screen min-h-[100dvh] flex flex-col md:flex-row items-center justify-center pt-14 pb-28 md:pt-0 md:pb-0 md:min-h-screen">
				{/* 1. Fond: CREATIVE AGENCY coloré (dernier calque / background) */}
				<div
					className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
					aria-hidden
				>
					<div
						className="hero-title-wrap absolute left-1/2 top-[28%] sm:top-[32%] md:top-[38%] lg:top-[40%] -translate-x-1/2 -translate-y-1/2 w-[98%] sm:w-[96%] md:w-[94%] lg:w-[90%] max-w-[1400px] flex flex-col items-center text-center gap-2 sm:gap-4 md:gap-6 lg:gap-8"
						style={{ transform: "translate(-50%, -50%) scaleY(1.35)" }}
					>
						<div
							className="hero-text-creative-fill w-full shrink-0 font-black uppercase tracking-tight text-center translate-x-0 sm:translate-x-4 md:translate-x-8 lg:translate-x-16 flex flex-wrap justify-center"
							style={{
								fontSize: "clamp(2.25rem, 18vw, 17rem)",
								fontWeight: 900,
								lineHeight: 1.1,
								fontFamily: "system-ui, -apple-system, sans-serif",
								color: "#F2CB05",
								WebkitTextFillColor: "#F2CB05",
							}}
						>
							{"CREATIVE".split("").map((letter, i) => (
								<span key={`creative-fill-${i}`} className="inline-block" aria-hidden>
									{letter}
								</span>
							))}
						</div>
						<div
							className="hero-text-agency-fill w-full shrink-0 font-black uppercase tracking-tight text-center flex flex-wrap justify-center"
							style={{
								fontSize: "clamp(2rem, 16vw, 15rem)",
								fontWeight: 900,
								lineHeight: 0.65,
								fontFamily: "system-ui, -apple-system, sans-serif",
								color: "#F2CB05",
								WebkitTextFillColor: "#F2CB05",
							}}
						>
							{"AGENCY".split("").map((letter, i) => (
								<span key={`agency-fill-${i}`} className="inline-block" aria-hidden>
									{letter}
								</span>
							))}
						</div>
					</div>
				</div>

				{/* 2. Milieu: image portrait (coupe le mot) */}
				<div className="relative w-full max-w-[92vw] sm:max-w-[85vw] md:max-w-[95vw] lg:max-w-[1050px] xl:max-w-[1200px] h-auto flex items-center justify-center shrink-0 px-2 order-1 z-10">
					<ImageWithFallback
						src="/portrait-headphones.svg"
						alt="Cheerful young woman with headphones and yellow sunglasses"
						className="w-full h-auto object-contain hq-image max-h-[55vh] md:max-h-none"
					/>
				</div>

				{/* 3. Premier plan: CREATIVE AGENCY contour */}
				<div
					className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
					data-hero-title
					aria-hidden
				>
					<div
						className="hero-title-wrap absolute left-1/2 top-[28%] sm:top-[32%] md:top-[38%] lg:top-[40%] -translate-x-1/2 -translate-y-1/2 w-[98%] sm:w-[96%] md:w-[94%] lg:w-[90%] max-w-[1400px] flex flex-col items-center text-center gap-2 sm:gap-4 md:gap-6 lg:gap-8"
						style={{ transform: "translate(-50%, -50%) scaleY(1.35)" }}
					>
						{/* Contour (stroke) */}
					<div
						className="hero-text-creative relative w-full shrink-0 font-black uppercase tracking-tight text-center translate-x-0 sm:translate-x-4 md:translate-x-8 lg:translate-x-16 flex flex-wrap justify-center"
						style={{
							fontSize: "clamp(2.25rem, 18vw, 17rem)",
							fontWeight: 900,
							lineHeight: 1.1,
							fontFamily: "system-ui, -apple-system, sans-serif",
							WebkitTextStroke: "min(4px, 1.5vw) #F2CB00",
							WebkitTextFillColor: "transparent",
							color: "#F2CB05",
						}}
					>
						{"CREATIVE".split("").map((letter, i) => {
							const isLastLetter = i === "CREATIVE".length - 1;
							return (
								<span
									key={`creative-${i}`}
									className="inline-block relative"
									aria-hidden
								>
									{letter}
									{isLastLetter && (
										<span className="absolute left-full top-0 -translate-y-1/2 translate-x-1 z-30 flex justify-center pointer-events-none">
											<ImageWithFallback
												src="/Vector.svg"
												alt=""
												className="w-[0.5em] min-w-6 h-[0.5em] min-h-6 sm:min-w-8 sm:min-h-8 md:w-[0.4em] md:min-w-10 md:min-h-10 lg:min-w-14 lg:min-h-14 opacity-90 object-contain"
											/>
										</span>
									)}
								</span>
							);
						})}
					</div>
					<div
						className="hero-text-agency relative w-full shrink-0 font-black uppercase tracking-tight text-center flex flex-wrap justify-center"
						style={{
							fontSize: "clamp(2rem, 16vw, 15rem)",
							fontWeight: 900,
							lineHeight: 0.65,
							fontFamily: "system-ui, -apple-system, sans-serif",
							WebkitTextFillColor: "transparent",
							WebkitTextStroke: "min(4px, 1.5vw) #F2CB05",
							paintOrder: "stroke fill",
						}}
					>
						{"AGENCY".split("").map((letter, i) => (
							<span key={`agency-${i}`} className="inline-block" aria-hidden>
								{letter}
							</span>
						))}
					</div>
					</div>
				</div>

				{/* Stats gauche - compact sur mobile */}
				<div className="absolute left-3 sm:left-6 md:left-12 lg:left-14 xl:left-16 top-[58%] sm:top-[56%] -translate-y-1/2 z-30 flex flex-col gap-3 sm:gap-6 md:gap-8 text-center">
					<div className="flex flex-col items-center gap-0.5 sm:gap-1">
						<div className="flex items-start gap-0.5">
							<span className="text-white font-bold text-xl sm:text-3xl md:text-5xl lg:text-6xl leading-none">100</span>
							<span className="text-[#F2CB05] font-bold text-sm sm:text-lg md:text-2xl lg:text-3xl leading-none mt-0.5">+</span>
						</div>
						<span className="text-white text-[10px] sm:text-xs md:text-base uppercase tracking-wide font-medium">Clients satisfaits</span>
						<div className="w-14 sm:w-[120px] md:w-[180px] h-0.5 bg-[#F2CB05] mt-1 sm:mt-2" />
					</div>
					<div className="flex flex-col items-center gap-0.5 sm:gap-1">
						<div className="flex items-start gap-0.5">
							<span className="text-white font-bold text-xl sm:text-3xl md:text-5xl lg:text-6xl leading-none">50</span>
							<span className="text-[#F2CB05] font-bold text-sm sm:text-lg md:text-2xl lg:text-3xl leading-none mt-0.5">+</span>
						</div>
						<span className="text-white text-[10px] sm:text-xs md:text-base uppercase tracking-wide font-medium">Projets accomplis</span>
						<div className="w-14 sm:w-[120px] md:w-[180px] h-0.5 bg-[#F2CB05] mt-1 sm:mt-2" />
					</div>
				</div>

				{/* CTA droite - en bas au centre sur mobile */}
				<div className="absolute right-3 bottom-6 left-3 sm:right-4 sm:left-auto sm:bottom-auto sm:top-[52%] sm:-translate-y-1/2 md:right-12 md:top-[64%] lg:right-20 xl:right-28 z-30 flex flex-col gap-2 sm:gap-4 md:gap-5 max-w-[260px] sm:max-w-[280px] md:max-w-[320px] lg:max-w-[340px] mx-auto sm:mx-0 items-center sm:items-end text-center sm:text-left">
					<p className="text-white text-xs sm:text-sm md:text-base leading-relaxed font-light w-full whitespace-pre-line">
						La performance naît de la{"\n"}bienveillance, la stratégie{"\n"}vibre avec l'émotion
					</p>
					<a
						href="#devis"
						className="inline-block transition-opacity hover:opacity-90 shrink-0 w-fit"
						aria-label="Demander un devis"
					>
						<ImageWithFallback
							src="/Demander-un-devis.svg"
							alt="Demander un devis"
							className="h-9 sm:h-11 md:h-12 lg:h-14 w-auto object-contain"
						/>
					</a>
					<div className="flex justify-center sm:justify-end">
						<button
							type="button"
							className="rounded-full transition-opacity hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-white/50 shrink-0"
							aria-label="Lire la vidéo"
						>
							<ImageWithFallback
								src="/play.svg"
								alt="Play"
								className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 object-contain"
							/>
						</button>
					</div>
				</div>
			</div>
		</section>
	);
}
