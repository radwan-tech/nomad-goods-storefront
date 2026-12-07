import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/storefront-pages";
import { pageHead } from "@/lib/storefront-data";
export const Route = createFileRoute("/")({
  head: () => pageHead("Gifts They’ll Use Every Day", "Discover NOMAD leather phone cases, Apple Watch bands and everyday essentials. Gifts they’ll use every day."),
  component: HomePage,
});
