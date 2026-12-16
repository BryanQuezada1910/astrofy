import { getCollection, getEntry } from "astro:content";
import type { Language } from "../i18n";
import createSlug from "./createSlug";

// Translations share the original file name, URLs, images, dates and tags.
async function translation<C extends "projectsEs" | "storeEs">(collection: C, slug: string) {
  const entry = await getEntry(collection, slug);
  if (!entry) throw new Error(`Missing translation: ${collection}/${slug}`);
  return entry;
}

export async function getProjects(lang: Language) {
  const entries = await getCollection("projects");
  entries.sort((a, b) => a.data.order - b.data.order);
  return Promise.all(entries.map(async (entry) => {
    const content = lang === "es" ? await translation("projectsEs", entry.slug) : entry;
    return {
      slug: createSlug(entry.data.title, entry.slug),
      data: { ...entry.data, ...content.data },
      render: content.render,
    };
  }));
}

export async function getItems(lang: Language) {
  const entries = await getCollection("store");
  entries.sort((a, b) => b.data.updatedDate.valueOf() - a.data.updatedDate.valueOf());
  return Promise.all(entries.map(async (entry) => {
    const content = lang === "es" ? await translation("storeEs", entry.slug) : entry;
    return {
      slug: entry.slug,
      data: { ...entry.data, ...content.data },
      render: content.render,
    };
  }));
}
