import React, { useState } from "react";

const NAV_LINKS = [
	{ label: "ACCEUIL", href: "#", active: true },
	{ label: "NOS SERVICES", href: "#" },
	{ label: "BLOG", href: "#" },
	{ label: "PORTFOLIO", href: "#" },
	{ label: "CONTACT", href: "#" },
];

/**
 * HEADER - Logo, navigation (desktop centrée / mobile menu), contact
 */
export default function Header() {
	const [menuOpen, setMenuOpen] = useState(false);

	return (
		<header className="relative w-full z-50">
			<div className="max-w-[1920px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20 py-3 sm:py-5 md:py-6 lg:py-8">
				<div className="flex items-center justify-between gap-3 sm:gap-4">
					<div className="flex-shrink-0 min-w-0">
						<img
							src="/Layer_1.svg"
							alt="LAB77 Logo"
							className="h-8 w-auto sm:h-12 md:h-14 lg:h-16 xl:h-20 max-h-12 sm:max-h-14 md:max-h-16 lg:max-h-20"
						/>
					</div>

					<nav className="hidden lg:flex items-center gap-6 xl:gap-10 absolute left-1/2 -translate-x-1/2">
						{NAV_LINKS.map(({ label, href, active }) => (
							<a
								key={label}
								href={href}
								className={`text-sm xl:text-base font-bold uppercase tracking-wide whitespace-nowrap transition-colors ${
									active ? "text-[#F2CB05] hover:text-white" : "text-white hover:text-[#F2CB05]"
								}`}
							>
								{label}
							</a>
						))}
					</nav>

					{/* Contact: icône plus petite + espace avec le texte */}
					<div className="flex items-center gap-3 sm:gap-4 md:gap-5 flex-shrink-0 mr-1 sm:mr-0">
						<div className="w-8 h-8 sm:w-10 sm:h-10 md:w-11 md:h-11 lg:w-12 lg:h-12 rounded-full bg-[#F2CB05] flex items-center justify-center flex-shrink-0 p-1.5">
							<img
								src="/phone 1.svg"
								alt="Téléphone"
								className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-6 lg:h-6 object-contain"
							/>
						</div>
						<div className="hidden sm:flex flex-col min-w-0 max-w-[100px] md:max-w-[140px] lg:max-w-none gap-0.5">
							<span className="text-white text-[10px] md:text-xs font-bold uppercase leading-tight truncate">
								CONTACTEZ NOUS
							</span>
							<span className="text-white text-xs md:text-sm lg:text-base font-bold truncate">
								+ 216 29 444 077
							</span>
						</div>
					</div>

					{/* Hamburger */}
					<button
						type="button"
						aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
						aria-expanded={menuOpen}
						onClick={() => setMenuOpen((o) => !o)}
						className="lg:hidden flex flex-col justify-center items-center w-10 h-10 rounded border border-white/40 text-white hover:bg-white/10 transition-colors"
					>
						<span className={`block w-5 h-0.5 bg-current transition-transform ${menuOpen ? "rotate-45 translate-y-0.5" : ""}`} />
						<span className={`block w-5 h-0.5 bg-current my-1 transition-opacity ${menuOpen ? "opacity-0" : ""}`} />
						<span className={`block w-5 h-0.5 bg-current transition-transform ${menuOpen ? "-rotate-45 -translate-y-0.5" : ""}`} />
					</button>
				</div>
			</div>

			{/* Mobile menu overlay */}
			<div
				className={`lg:hidden fixed inset-0 z-40 bg-[#044BD9]/98 transition-opacity duration-200 ${
					menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
				}`}
				style={{ top: 0 }}
				aria-hidden={!menuOpen}
			>
				<nav className="flex flex-col items-center justify-center min-h-screen gap-6 px-6 pt-20">
					{NAV_LINKS.map(({ label, href, active }) => (
						<a
							key={label}
							href={href}
							onClick={() => setMenuOpen(false)}
							className={`text-lg font-bold uppercase tracking-wide ${
								active ? "text-[#F2CB05]" : "text-white"
							}`}
						>
							{label}
						</a>
					))}
					<div className="mt-6 flex items-center gap-3 text-white">
						<span className="text-sm font-bold">+ 216 29 444 077</span>
					</div>
				</nav>
			</div>
		</header>
	);
}
