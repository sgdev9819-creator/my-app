"use client"

import Link from "next/link"
export default function Orderpage(){

    return(
        <div className="relative bg-black min-h-screen flex flex-col w-full ">
           
            <div className="relative top-[3rem] flex flex-col w-full ">
                 <h3 className="text-white font-normal text-[47px] ml-21 mt-5">
                Your order will be up soon...
            </h3>
            <Link href="/Mac"
            className="ml-21 text-[17px] font-light text-blue-400 hover:underline"
            >
            Contenue Shoping
            </Link>
        </div>
            
          
        </div>
    )
}