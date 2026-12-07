import { createFileRoute } from '@tanstack/react-router';
import { AccountPage } from '@/components/storefront-pages';
import { pageHead } from '@/lib/storefront-data';
export const Route=createFileRoute('/account')({head:()=>pageHead('Your NOMAD Account'),component:AccountPage});