import { createFileRoute } from '@tanstack/react-router';
import { ProductPage } from '@/components/storefront-pages';
import { pageHead, products } from '@/lib/storefront-data';
export const Route=createFileRoute('/products/$slug')({head:({params})=>pageHead(products.find(p=>p.slug===params.slug)?.name??'Product'),component:Page});
function Page(){const {slug}=Route.useParams();return <ProductPage key={slug} slug={slug}/>}