import { createFileRoute } from '@tanstack/react-router';
import { CartPage } from '@/components/storefront-pages';
import { pageHead } from '@/lib/storefront-data';
export const Route=createFileRoute('/checkout')({head:()=>pageHead('Checkout'),component:()=> <CartPage checkout/>});