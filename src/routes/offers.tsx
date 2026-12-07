import { createFileRoute } from '@tanstack/react-router';
import { CatalogPage } from '@/components/storefront-pages';
import { pageHead } from '@/lib/storefront-data';
export const Route=createFileRoute('/offers')({head:()=>pageHead('NOMAD Offers'),component:()=> <CatalogPage slug="sale"/>});