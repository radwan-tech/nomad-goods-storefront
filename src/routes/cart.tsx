import { createFileRoute } from '@tanstack/react-router';
import { CartPage } from '@/components/storefront-pages';
import { pageHead } from '@/lib/storefront-data';
export const Route=createFileRoute('/cart')({head:()=>pageHead('Your Shopping Bag'),component:CartPage});