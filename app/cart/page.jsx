"use client"
import Link from "next/link";
import {useStore} from "../context/StoreContext";

export default function CartPage(){
const{cart,removeCart} = useStore()

    const item = Array.isArray(cart) ? cart :[]


return(
    <div className="flex flex-col w-full">
        {item.length === 0 ?(  <div>
<h3 className="text-[24px] font-light text-white relative">
    Your Bag is empty.
</h3>
<Link
href="/Mac"
className="text-blue-400 text-[14px] font-light relative top-[0.5rem] hover:underline "
>
    Shop Now 
</Link>

        </div>)
        :(
            <div className="w-full flex flex-col relative gap-[2rem] ">
                <div className="cartScroll">
{cart.map((item)=>{ 
const qty = Number(item.quantity || 1)
                   const lineTotal = ((Number(item.tag) || 0) * qty).toLocaleString(undefined,{
                    minimumFractionDigits:2,
                    maximumFractionDigits:2
                   })
                   const currentQty = Number(item.quantity) || 1
return( 
<div
key={item.cartkey}
className="w-full flex flex-row gap-4 shrink-0 border-b border-white/20  h-[70px] pb-[5px] "
>
    <img src={item.image} alt={item.id} className="w-16 h-16 object-contain rounded-[10px] pb-[0.5rem] relative" />
    <div className="flex flex-row  gap-[50%] w-full ">
    <div className="flex flex-col gap-[14px] w-[300px] text-white/90 font-light "> 
      <Link 
      href={`/${item.category}`}
      className="text-[12px] text-white/80 font-normal  hover:text-white">
        {item.name}
    </Link>
      <p className="text-[15px] text-white">${lineTotal}</p>
    </div>
   <div   className="text-white relative mr-0 right-0 w-max h-max p-[9px] flex flex-col gap-[4px]  text-white/80 font-light">
     <div   className="flex flex-row gap-[2px]">
     <span
    className="text-[12px] white/60">
Qty: 

    </span>
    <span  className="text-[12px] text-white">
        {currentQty}
    </span>
    </div>
     <button
    onClick={()=> removeCart(item.cartkey)}
    className="border-none text-white relative w-max h-max  text-white/80 font-light hover:text-red-600">
        Remove
     </button>
      </div>
  </div>

    </div>
)
})}
</div>
<Link
href="/m-cart"
    className="text-white font-light bg-blue-600 px-[2rem] py-[0.7rem] w-full justify-center items-center flex rounded-[22px] mt-[2rem]  "
>
    Review Bag
</Link>
            </div>
        )}
        
<div className="flex flex-col relative top-[1.5rem] w-full ">
    <p className="text-white/60 font-light text-[14px] relative">
        My Profile
    </p>
    <div className="relative top-[1rem] flex flex-col gap-[0.5rem] w-full text-white text-[14px] font-light">
        <Link
          href="/Order-test-file"
        className="flex flex-row gap-4 w-full py-[0.3rem] text-[12px]
            text-white/80  hover:bg-white/5 hover:text-white">
           &rarr;   Orders
        </Link>
         <Link
          href="/saves"
         className="flex flex-row gap-4 w-full py-[0.3rem] text-[12px]
            text-white/80  hover:bg-white/5 hover:text-white">
            &rarr;   Your Saves
         </Link>
          <Link
            href="#"
          className="flex flex-row gap-4 w-full py-[0.3rem] text-[12px]
            text-white/80  hover:bg-white/5 hover:text-white">
           &rarr;   Account
          </Link>
           <Link
             href="#"
           className="flex flex-row gap-4 w-full py-[0.3rem] text-[12px]
            text-white/80  hover:bg-white/5 hover:text-white">
           &rarr;   Sign in
           </Link>
    </div>
</div>
    </div>
)

}