import { defineConfig } from "astro/config";

// Di GitHub Actions, base path dihitung otomatis dari nama repo.
const [owner = "", repo = ""] = (process.env.GITHUB_REPOSITORY ?? "").split("/");
const isRoot = !repo || repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

export default defineConfig({ base: isRoot ? "/" : `/${repo}` });
