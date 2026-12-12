"use client";

import { useRef, useState, useEffect } from "react";
import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import classNames from "classnames";
import "./LngSelect.scss";

const locales = [
	{ code: "en", label: "English" },
	{ code: "de", label: "Deutsch" },
	{ code: "pl", label: "Polski" },
	{ code: "cs", label: "Čeština" },
	{ code: "uk", label: "Українська" },
];

const LngSelect = () => {
	const locale = useLocale();
	const router = useRouter();
	const pathname = usePathname();
	const lngSelectRef = useRef<HTMLDivElement | null>(null);

	const [isVisible, setIsVisible] = useState(false);

	const currentLng = locales.find((lng) => lng.code === locale) || locales[0];

	useEffect(() => {
		const handleClickOutside = (e: MouseEvent) => {
			if (
				lngSelectRef.current &&
				!lngSelectRef.current.contains(e.target as Node)
			) {
				setIsVisible(false);
			}
		};
		document.addEventListener("click", handleClickOutside);
		return () => document.removeEventListener("click", handleClickOutside);
	}, []);

	const handleLanguageChange = (newLocale: string) => {
		setIsVisible(false);
		router.replace(pathname, { locale: newLocale });
	};

	return (
		<div ref={lngSelectRef} className="lng-select">
			<button
				onClick={() => setIsVisible(!isVisible)}
				className={classNames("lng-select__btn", {
					"lng-select__btn--active": isVisible,
				})}
			>
				{currentLng.label}
			</button>
			<ul
				className={classNames("lng-select__dd", {
					"lng-select__dd--active": isVisible,
				})}
				hidden={!isVisible}
			>
				{locales.map((lng) => (
					<li
						key={lng.code}
						onClick={() => handleLanguageChange(lng.code)}
						className={classNames("lng-select__option", {
							"lng-select__option--active": locale === lng.code,
						})}
					>
						{lng.label}
					</li>
				))}
			</ul>
		</div>
	);
};

export default LngSelect;
