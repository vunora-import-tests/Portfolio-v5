import { createFileRoute } from "@tanstack/react-router"

import { ProjectsPage } from "#/components/pages/projects-page"
import { loadPage } from "../../../lib/vunora"

/** `/projects` and `/en/projects`: projects archive. */
export const Route = createFileRoute("/{-$lang}/projects/")({
	loader: () => loadPage("projects"),
	component: ProjectsPage
})
