import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import products from "@/data/products.json";
import posts from "@/data/posts.json";
import { BASE_URL } from "@/lib/constants";

const pages = [
	{
		path: "",
		changeFrequency: "monthly",
		priority: 1,
		lastModified: "2026-11-26",
	},
	{
		path: "/products",
		changeFrequency: "monthly",
		priority: 0.8,
		lastModified: "2026-11-26",
	},
	{
		path: "/for-suppliers",
		changeFrequency: "monthly",
		priority: 0.6,
		lastModified: "2026-11-26",
	},
	{
		path: "/blog",
		changeFrequency: "monthly",
		priority: 0.6,
		lastModified: "2026-11-26",
	},
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
	const urls: MetadataRoute.Sitemap = [];
	const now = new Date();

	for (const page of pages) {
		const alternates: Record<string, string> = {};

		for (const locale of routing.locales) {
			alternates[locale] = `${BASE_URL}/${locale}${page.path}`;
		}

		alternates["x-default"] =
			`${BASE_URL}/${routing.defaultLocale}${page.path}`;

		for (const locale of routing.locales) {
			urls.push({
				url: `${BASE_URL}/${locale}${page.path}`,
				lastModified: page.lastModified,
				changeFrequency: page.changeFrequency,
				priority: page.priority,
				alternates: {
					languages: alternates,
				},
			});
		}
	}

	const productUrls = routing.locales.flatMap((locale) =>
		products.map((page) => ({
			url: `${BASE_URL}/${locale}/products/${page.id}`,
			lastModified: "2026-11-26",
			changeFrequency: "monthly" as const,
			priority: 0.8,
			alternates: {
				languages: {
					uk: `${BASE_URL}/uk/products/${page.id}`,
					en: `${BASE_URL}/en/products/${page.id}`,
					cs: `${BASE_URL}/cs/products/${page.id}`,
					"x-default": `${BASE_URL}/${routing.defaultLocale}/products/${page.id}`,
				},
			},
		})),
	);

	const postUrls = routing.locales.flatMap((locale) =>
		posts.map((post) => ({
			url: `${BASE_URL}/${locale}/blog/${post.slug}`,
			lastModified: post.date,
			changeFrequency: "monthly" as const,
			priority: 0.6,
			alternates: {
				languages: {
					uk: `${BASE_URL}/uk/blog/${post.slug}`,
					en: `${BASE_URL}/en/blog/${post.slug}`,
					cs: `${BASE_URL}/cs/blog/${post.slug}`,
					"x-default": `${BASE_URL}/${routing.defaultLocale}/blog/${post.slug}`,
				},
			},
		})),
	);

	return [...urls, ...productUrls, ...postUrls];
}
