import { createFileRoute } from '@tanstack/react-router';
import { InfoPage } from '@/components/storefront-pages';
import { pageHead } from '@/lib/storefront-data';
export const Route=createFileRoute('/pages/$slug')({head:({params})=>pageHead(params.slug.replaceAll('-',' ')),component:Page});
function Page(){const {slug}=Route.useParams();return <InfoPage slug={slug}/>}