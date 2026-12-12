import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
	locales: ["en", "de", "pl", "cs", "uk"],
	defaultLocale: "en",
});
