"use client";

import PauseFillIcon from "@/components/icons/PauseFillIcon";
import PlayFillIcon from "@/components/icons/PlayFillIcon";
import { useEffect, useRef, useState } from "react";

type HeroVideoProps = {
	pauseLabel: string;
	playLabel: string;
};

export default function HeroVideo({ pauseLabel, playLabel }: HeroVideoProps) {
	const videoRef = useRef<HTMLVideoElement>(null);
	const [isPlaying, setIsPlaying] = useState(false);

	// TODO: learn this
	useEffect(() => {
		const video = videoRef.current;
		if (!video) return;

		const reduceMotion = window.matchMedia(
			"(prefers-reduced-motion: reduce)",
		).matches;

		if (!reduceMotion) {
			video.play().catch(() => {
				// Autoplay blocked (e.g. low-power mode) – poster stays visible
			});
		}
	}, []);

	const handleToggle = () => {
		const video = videoRef.current;
		if (!video) return;
		if (video.paused) {
			video.play().catch(() => {});
		} else {
			video.pause();
		}
	};

	return (
		<>
			<video
				ref={videoRef}
				className="home-container__video"
				loop
				muted
				playsInline
				preload="metadata"
				poster="/hero-img-c.png"
				aria-hidden="true"
				onPlay={() => setIsPlaying(true)}
				onPause={() => setIsPlaying(false)}
			>
				<source src="/video-c.mp4" type="video/mp4" />
			</video>
			<button
				type="button"
				className="home-container__video-btn"
				onClick={handleToggle}
				aria-label={isPlaying ? pauseLabel : playLabel}
			>
				{isPlaying ? <PauseFillIcon size={24} /> : <PlayFillIcon size={24} />}
			</button>
		</>
	);
}
