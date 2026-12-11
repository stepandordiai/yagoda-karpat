"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";

type AboutUsClientProps = {
	productsLength: number;
	years: number;
};

export default function AboutUsClient({
	productsLength,
	years,
}: AboutUsClientProps) {
	const t = useTranslations("about_us");

	// FIXME:
	useEffect(() => {
		const statsCards = document.querySelectorAll(
			".stats-card",
		) as NodeListOf<HTMLDivElement>;
		const counters = document.querySelectorAll(
			".counter",
		) as NodeListOf<HTMLParagraphElement>;
		const activatedCards = new Set<number>();

		function handleCounter() {
			statsCards.forEach((card, index) => {
				const cardRect = card.getBoundingClientRect().top;
				const targetValue = Number(counters[index].dataset.value);

				if (cardRect < window.innerHeight - 25 && !activatedCards.has(index)) {
					let startValue: number = 0;

					function startCount() {
						setTimeout(() => {
							if (startValue < targetValue) {
								startValue += 1;
								counters[index].textContent = startValue.toString();
								startCount();
							}
						}, 50);
					}
					startCount();
					activatedCards.add(index);
				}
			});
		}

		handleCounter();

		window.addEventListener("scroll", handleCounter);

		return () => window.removeEventListener("scroll", handleCounter);
	}, []);

	return (
		<dl className="about-us__stats">
			<div className="stats-card">
				<dt>{t("years")}</dt>
				<dd className="counter" data-value={years}>
					{years}
				</dd>
			</div>
			<div className="stats-card">
				<dt>{t("products")}</dt>
				<dd className="counter" data-value={productsLength}>
					{productsLength}
				</dd>
			</div>
			<div className="stats-card">
				<dt>{t("employees")}</dt>
				<dd>
					<span className="counter" data-value={50}>
						50
					</span>
					<span>+</span>
				</dd>
			</div>
			<div className="stats-card">
				<dt>{t("exportCountries")}</dt>
				<dd className="counter" data-value={5}>
					5
				</dd>
			</div>
		</dl>
	);
}
