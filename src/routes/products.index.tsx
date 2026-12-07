import { createFileRoute } from '@tanstack/react-router';
import { CatalogPage } from '@/components/storefront-pages';
import { pageHead } from '@/lib/storefront-data';
export const Route=createFileRoute('/products/')({head:()=>pageHead('All Products'),component:CatalogPage});