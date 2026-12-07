import { createFileRoute } from '@tanstack/react-router';
import { CatalogPage } from '@/components/storefront-pages';
import { pageHead } from '@/lib/storefront-data';
export const Route=createFileRoute('/collections/$slug')({head:({params})=>pageHead(params.slug.replaceAll('-',' ')),component:Page});
function Page(){const {slug}=Route.useParams();return <CatalogPage key={slug} slug={slug}/>}