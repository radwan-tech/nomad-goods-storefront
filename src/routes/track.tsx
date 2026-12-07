import { createFileRoute } from '@tanstack/react-router';
import { TrackPage } from '@/components/storefront-pages';
import { pageHead } from '@/lib/storefront-data';
export const Route=createFileRoute('/track')({head:()=>pageHead('Track Your NOMAD Order'),component:TrackPage});