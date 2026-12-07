import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import HeroVideo from "./HeroVideo";
import "./styles.scss";

export default async function Hero() {
	const t = await getTranslations();

	return (
		<>
			{/* TODO: learn this */}
			<link
				rel="preload"
				as="image"
				href="/hero-img-c.png"
				fetchPriority="high"
			/>
			<section className="home-hero" id="home">
				<div className="hero-container">
					<HeroVideo
						pauseLabel={t("home.pauseVideo")}
						playLabel={t("home.playVideo")}
					/>
					<h1 className="home-container__title">{t("home.title")}</h1>
					<p className="home-container__desc">{t("home.sec_title")}</p>
					<div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
						<Link className="home-container__link btn--bold" href="/#products">
							{t("home.viewProducts")}
						</Link>
						<Link className="home-container__link btn--bold" href="/#contacts">
							{t("home.requestPriceList")}
						</Link>
					</div>
				</div>
			</section>
		</>
	);
}
