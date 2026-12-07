"use client"
import Link from "next/link"
import Navber from "./savs-nav"
export default function Orderpage(){

    return(
        <div className="relative flex flex-col w-full bg-black w-full min-h-screen ">
               <Navber/>
               <div className="flex flex-col relative top-[5rem] left-[11.3rem]">
            <h3 className="text-white font-normal text-[47px]  mt-5">
                Your saves will be up soon...
            </h3>
            <Link href="/Mac"
            className=" text-[17px] font-light text-blue-400 hover:underline"
            >
            Contenue Shoping
            </Link>
            </div>
        </div>
    )
}