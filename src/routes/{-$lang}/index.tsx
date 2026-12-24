import { createFileRoute } from "@tanstack/react-router"

import { HomePage } from "#/components/pages/home-page"
import { loadPage } from "../../lib/vunora"

/** `/` and `/en`: home page. */
export const Route = createFileRoute("/{-$lang}/")({
	loader: () => loadPage("home", { blocks: ["6510a19e5011223f"] }),
	component: HomePage
})
