import { createContext, useContext, useState, type ReactNode } from 'react';
export type CartItem = { slug: string; quantity: number };
type Shop = {cart: CartItem[]; add: (slug: string) => void; update: (slug: string, delta: number) => void; lang: 'en'|'ar'; setLang: (lang:'en'|'ar')=>void; t: (en:string,ar:string)=>string};
const ShopContext = createContext<Shop | null>(null);
export function StoreProvider({children}: {children:ReactNode}) {
 const [cart,setCart]=useState<CartItem[]>([]);
 const [lang,setLang]=useState<'en'|'ar'>('en');
 const add=(slug:string)=>setCart(items=>items.some(i=>i.slug===slug)?items.map(i=>i.slug===slug?{...i,quantity:i.quantity+1}:i):[...items,{slug,quantity:1}]);
 const update=(slug:string,delta:number)=>setCart(items=>items.map(i=>i.slug===slug?{...i,quantity:i.quantity+delta}:i).filter(i=>i.quantity>0));
 return <ShopContext.Provider value={{cart,add,update,lang,setLang,t:(en,ar)=>lang==='en'?en:ar}}>{children}</ShopContext.Provider>;
}
export function useStorefront(){const shop=useContext(ShopContext);if(!shop)throw new Error('Store provider missing');return shop;}
