import { createFileRoute } from '@tanstack/react-router';
import { CatalogPage } from '@/components/storefront-pages';
import { pageHead } from '@/lib/storefront-data';
export const Route=createFileRoute('/search')({head:()=>pageHead('Find NOMAD Gear'),component:CatalogPage});