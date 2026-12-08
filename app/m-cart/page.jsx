"use client"
import Link from "next/link"
import Footer from "./footer"
import MobNavber from "./mobile-nav"
import Navber from "./m-c-nav"
import Recommendation from "./recom.jsx"
import { useState,useEffect,useRef } from "react"

import {useStore} from "../context/StoreContext"
export default function Mcart() {
    const[showNav,setshowNav]=useState(false)
        const[showNav1,setshowNav1]=useState(false)
    const[isdropdown,setisdropdown] = useState(null)
    const [isopen,setisopen] = useState(false)
    const recomendationRef = useRef(null)

    useEffect(()=>{
      
    
   

   // const observer = new IntersectionObserver(([entry])=>  {
        
     //  setshowNav(entry.isIntersecting)
     //  console.log("entry about",entry.isIntersecting)
     
      
   // },{  threshold: 0.1})

   // observer.observe(target)
    //return () => observer.disconnect()

    const handleScroll =() =>{
        const target = recomendationRef.current
    if(!target) return

    const rect = target.getBoundingClientRect()
      const  inView = rect.top < window.innerHeight && rect.bottom > 0
      setshowNav(inView)
    }
    handleScroll()
    window.addEventListener("scroll", handleScroll,{passive: true})
    return()=> window.removeEventListener("scroll", handleScroll)
},[])
 useEffect(()=>{
    const handleShow1 =()=>{
        if(window.scrollY > 300){
          setshowNav1(true)
        }else{
   setshowNav1(false)
        }
    }
    window.addEventListener('scroll',handleShow1)
    return ()=> window.removeEventListener('scroll',handleShow1)
},[])

const{
    cart =[],
    cartTotal = 0,
    updateQuantity,
    removeCart
    
}=useStore()
const[confimation,setconfimation] = useState()

const fermentedTotal = (Number(cartTotal) || 0).toLocaleString(undefined,{
    minimumFractionDigits:2,
    maximumFractionDigits:2

})
const  handleClick = () =>{
    setconfimation(true)
    setTimeout(() => setconfimation(false),4000);
}
const handledrop =(id)=>{ setisdropdown((prev)=>(prev === id ? null:id))}

const handleopen = ((prev)=>!prev)

if(cart.length === 0 && !confimation){ 


    return (
        <div className="relative flex flex-col w-full ">

           <div className="hidden lg:block absolute top-0 left-0 w-full z-50">
    <Navber />
</div>
     <div className="block lg:hidden absolute top-0 left-0 w-full z-40">
    <MobNavber/>
</div>
<div className="relative top-[3rem] flex justify-center items-center w-full h-[51px] bg-white/5 backdrop-blur-[10px] text-white font-light text-[12px] lg:text-[14px]">
    <p className="text-white/80">
       For every purchase made with Apple Pay at Apple, we’re donating $5 to the Global Fund’s fight to end AIDS. Through Dec. 4.⁺⁺
    </p>
    
</div>
            <div className="relative top-[3.5rem]  flex flex-col gap-[2rem] w-full h-[56.2rem] bg-black relative top-[3rem]">
                <div className="relative top-[1rem] left-[11.4rem] flex flex-col gap-[1rem] ">
            <h3 className="text-white font-light text-[40px] 
            mt-5">

                Your bag is empty
            </h3>
            <p className="text-[17px] font-light text-white mt-[-0.2rem]" >
                Free delivary and returns
            </p>
            <div className="flex flex-row gap-[1rem] relative top-[1.2rem]">
            <Link
                href="#"
                className="text-[17px] font-light text-white  justify-center items-center inline-flex  w-[320px]  h-[54px] py-[0.7rem] px-[2rem]  bg-blue-700 rounded-[15px] ">sign in</Link>
            <Link
                href="/iPhone"
                className="text-[17px] font-light text-blue-500  justify-center items-center inline-flex hover:bg-blue-700 hover:text-white hover:border-blue-700 w-[320px]  h-[54px] py-[0.7rem] px-[2rem] border-1 border-blue-700   rounded-[15px] ">
                    Continue shoping
                    </Link>
        </div>
        </div>
        <div className="flex flex-col gap-[1rem] relative top-[6.7rem] font-light text-white text-[17px]">
            <span className="w-full h-[1px] bg-white/20 relative "></span>
<div className="flex flex-row  gap-[4px] py-[0.5rem] relative left-[11.5rem] font-light text-white text-[17px]">
    <p className="">
        Need some help? 
    </p>
    <Link 
    href="/Mac"
    className="text-blue-400 hover:underline">
        Chat now
    </Link>
    <p className="">or call 1‑800‑MY‑APPLE.</p>
</div>
<span className="w-full h-[1px] bg-white/20 relative "></span>
        </div>
<div className="flex w-full justify-center items-center relative top-[7.6rem]">
    <div className="relative w-[72.8%] h-[100%] relative flex flex-col justify-center items-center">
    <img src="cart.png" alt="cart" className="object-contain w-full h-full" />
    <div className="absolute left-[8.5rem] top-[8rem] flex flex-col text-white font-normal text-[32px] justify-center items-center gap-[0.8rem]">
        <h3 className="">
            New Arrivals
        </h3>
    <p className="font-light text-[17px] mt-[-0.2rem]">
        Check out the latest accessories.
    </p>

    <Link
    href="/Mac"
    className="text-blue-400 text-[17px] font-light hover:underline"
    >
        Shop
    </Link>
    </div>
    </div>
    </div>
<span className="w-full h-[1px] bg-white/20 relative top-[8.6rem]"></span>
        </div>

        <div className={`relative bg-black top-[3.1rem] w-full transition-all duration-500 ${isopen ? "h-auto pb-[2rem]":"h-[5.5rem]"}`}>
            <div className="relative left-[11.3rem] w-[72.8%]  h-max  flex flex-col  ">
                <button 
                onClick={()=> setisopen(handleopen)}
                className="flex flex-row gap-[6rem]  top-[3rem]  text-white font-light  w-full h-[5rem] mt-[1rem]">
                      <h3 className="text-white text-[32px] font-normal w-[350px] absolute left-0">Questions About Buying</h3>
            <img src="che8.svg" alt="" className={`w-[30px] h-[30px] object-contain flex absolute top-[2.5rem] right-[0rem] transitoin-transform duration-400 ${isopen? "isrotate":"isrotate-not"} `}/>
                </button>
                <div className={`relative flex flex-col top-[1rem] pb-[3rem]  transition-all duration-500 ${isopen ? "opacity-100 visible":"invinsible opacity-0" }`}>
                    <Footer/>
                </div>
              
            </div>
            
        </div>
        
        </div>
    )
}
return(
    <div
    
    className={`relative flex w-full flex-col  h-auto ` }>
    {confimation && (
        <div className={`w-full h-max justify-center items-center ${confimation? "opacity-100 visible flex ":
  "opacity-0 invisible hidden"} `}>
        <div 
        role="status"
        className="animation-slide-down fixed top-[3rem] z-[50]  w-[350px] h-[3rem]  gap-3.5 rounded-[22px] bg-white/5 px-6 py-4 shadow-xl backdrop-blur-[10px] text-white flex flex-row "
        >
            <div className={`flex flex-row gap-[3px] transition-all duration-1000 ${confimation? "cart-trxt  opacity-100 visible":"opacity-0 invisible"}`}>
                <span className=" flex h-[18px] w-[18px] shrink-0 rounded-full border-1 inline-flex justify-center items-center border-[#34c759] text-[15px] font-light hover:border-green-100">
                    <img src="/check.svg" className="w-[10px] h-[10px] object-contain inline-flex"/>
            </span>
             <p className="text-[14px] font-light ">
        Checkout Ready
                </p>
            </div>
            
            <div className={`flex flex-row  transition-all duration-1000 ${confimation? "cart-trxt  opacity-100 visible":"opacity-0 invisible"}`}>
               
                <p className="text-white font-light text-[14px] white/90">
             Bag total: ${fermentedTotal}
                </p>
            </div>
            </div>
            </div>
    )

        }

        <div className="flex flex-col w-full px-[20px]  lg:px-[178px] relative bg-black  ">
<div className="hidden lg:block absolute top-0 left-0 w-full z-50">
    <Navber />
</div>
     <div className="block lg:hidden absolute top-0 left-0 w-full z-40">
    <MobNavber/>
</div>
<div className={`w-full h-max justify-center items-center ${showNav1? "opacity-100 visible flex ":
  "opacity-0 invisible hidden"} `}>
<div 
        
        className={`animation-slide-down fixed top-[0.4rem] lg:top-[3rem] r z-[50] w-[85%] lg:w-[400px] h-[3rem] border-1   px-10 justify-between items-center gap-8 rounded-[22px]  py-4 shadow-xl backdrop-blur-[10px] text-white flex flex-row transition-all duration-300  ${showNav1? "opacity-100 visible flex ":
  "opacity-0 invisible hidden"}
  ${showNav? " bg-black/90 text-black border-white/20":
  "border-white/20 bg-white/5"}
  ${confimation? "opacity-0 invisible  hidden":
  "opacity-0 visible flex "}
  `}
        >
            <div className={`flex flex-row gap-[5px]  transition-all duration-1000 relative ${showNav1? "cart-trxt  opacity-100 visible":"opacity-0 invisible"}  ${showNav1? " text-white ":
  ""}`}>
               <p className={`text-[14px] font-light  ${showNav1? "text-white/60":
  "text-black/60"}`}>Bag total</p>
             <p className="text-[14px] font-light  ">
          ${fermentedTotal}
                </p>
            </div>
            
            <div className={`flex flex-row  transition-all duration-1000 relative ${showNav1? "cart-trxt  opacity-100 visible":"opacity-0 invisible"}`}>
               
                <button
                  onClick={handleClick}
                className="text-white font-light text-[12px] justify-center items-center inline-flex rounded-[22px] bg-blue-700 px-[1.2rem] py-[0.3rem] ">
                 Check Out
                </button>
            </div>
            </div>
            </div>

       <div className="relative top-[6.5rem] flex flex-col gap-4 w-full justify-center items-center font-light text-white">
        <div className="flex flex-row gap-[5px]">
            <h2 className="text-[24px] lg:text-[40px] text-white/60  ">
             Your bag total is
                </h2>
                <h2 className="text-[24px] lg:text-[40px] text-white  ">
                ${fermentedTotal}
                </h2>
                </div>
           <p className="text-[14px] lg:text-[17px] text-white ">
                Free delivery and returns
            </p>
                <button 
                onClick={handleClick}
                className="px-[2rem] py-[0.7rem] inline-flex justify-center items-center  text-[14px]  lg:text-[17px] text-white bg-blue-700 relative rounded-[22px]">
                    Check Out
                </button>

</div>
                <div className="flex flex-col pb-[9rem] mt-[10rem] w-full h-max">
                    {cart.map((item,idx)=>{
                   const qty = Number(item.quantity || 1)
                   
                   const lineTotal = ((Number(item.tag) || 0) * qty).toLocaleString(undefined,{
                    minimumFractionDigits:2,
                    maximumFractionDigits:2
                   })
             const currentQty = Number(item.quantity) || 1
                
                    return(
         <div 
         key={idx}
         className="w-full flex flex-row relative  py-[0.5rem] border-b border-white/20  shrink-0 ">
            <div className="flex flex-col relative gap-[8px] justify-center items-center">

                <div className="shrink-0 flex object-contain relative ">
                    <img src={item.image} alt={idx} className="w-[80px] h-[80px] lg:w-[150px] lg:h-[150px]  object-contain rounded-[20px]" />
                </div>

                <button
                 onClick={ ()=> handledrop(item.id)}
                 className="text-[14px] text-white/60 font-light flex flex-row gap-[4px] justify-center items-center hover:text-white ">
                    Qty: <span className="text-white">{currentQty}</span>
                </button>
                {isdropdown === item.id && (
                
                <div className={`${isdropdown ? "dropdown":"not-dropdown"}`}>
                    {[1,2,3,4,5,6,7,8,9,10].map((num,index)=>{

                        const isSelected = qty === num 
                        return(
<button 
                        key={index}
                        onClick={()=>{
                            updateQuantity(item.id,num)
                            setisdropdown(null)
                        }}
                        className={`inline-flex justify-center backdrop-blur-[120px] items-center px-[2rem] py-[0.7rem] rounded-[8px]  w-[11px] h-[11px] lg:w-[20px] lg:h-[20px]   font-light text-white text-[12px] hover:bg-[rgba(0,0,0,0.7)] transition-colors ${
                            isSelected ? "bg-blue-700 hover:bg-blue-700":"bg-[rgb(19,19,19)] "
                        }`}>
                            {num}
                        </button>
                
                    )
                }
                
                        )}
                        
                </div>
                )}
            </div>


       <div className="flex flex-col gap-[2rem] w-[320px] lg:w-[280px] relative  left-[5%] lg:left-[2%]  text-white justify-center items-center">
        <h2 className=" text-[20px] lg:text-[24px] font-normal ">
            {item.name}
        </h2>
        <p className="text-[14px] lg:text-[17px] font-light">
            Order today. Delivers Free 
        </p>
       </div>


          <div className="flex flex-col relative left-[46%] w-[100px] font-light text-white justify-center items-center">
            <p className="text-[17px] text-[white] ">
                ${lineTotal}
            </p>
            <button
            onClick={()=> removeCart(item.cartkey)}
            className="w-max h-max p-[4px] inline-flex justify-center items-center font-light text-white/60  hover:text-red-600">
                Remove
            </button>
          </div>    
         </div>
                    )}
                    )}
                  
                </div>

                
                        
            
        </div>
        <span className="relative h-[1px] w-full bg-white/20 top-[0rem] z-[40]"></span>
        <div className="  flex flex-col gap-[1.3rem] relative text-[24px]  py-[2rem] bg-black top-[0rem] w-full text-white font-normal top-0">
            <div className="flex flex-col relative w-[300px] ml-[59%] lg:ml-[65%] ">
                    <div className="flex text-[17px] lg:text-[24px]  flex-row justify-between w-[300px] ">
                        <p className="text-[17px] lg:text-[24px] text-white/60 ">Subtotal</p>
                        <p className="">${fermentedTotal}</p>
                        </div>
                        <div className="flex flex-row text-white/60 justify-between w-[300px] gap-[5px] text-[17px] lg:text-[24px] ">
                            <p className=" w-[150px]">Shipping  </p>
                            <p className="text-white ">
                           Free
                            </p>
                            </div>
                            <div className="flex flex-row gap-[5px] justify-between w-[300px] text-[17px] lg:text-[24px] ">
                                <p className="text-white/60  w-[150px]">Estimated tax</p>
                                <p className="">$0.00</p>
                                </div>
                                <div
                                 className="bg-blue-700 px-[2rem] mt-[1.5rem] py-[0.7rem] rounded-[22px] inline-flex text-white items-center justify-center text-[14px] w-full lg:text-[17px] lg:w-[310px]">
                                 <button 
                                 onClick={handleClick}
                                 className="border-hidden pointer ">
                                     Check Out 
                                 </button>
                                    </div>
                                </div>
                            </div>
                            
                                <div className="flex flex-col gap-[1rem] bg-black relative top-[0rem] font-light text-white text-[17px]">
            <span className="w-full h-[1px] bg-white/20 relative "></span>
<div className="flex flex-row  gap-[4px] py-[0.5rem] relative left-[11.2rem] font-light text-white text-[17px]">
    <p className="">
        Need some help? 
    </p>
    <Link 
    href="/Mac"
    className="text-blue-400 hover:underline">
        Chat now
    </Link>
    <p className="">or call 1‑800‑MY‑APPLE.</p>
</div>
<span className="w-full h-[1px] bg-white/20 relative "></span>
        </div>



        <section
        ref={recomendationRef}
        className="w-full h-full relative justify-center items-center">
<Recommendation />
</section>


<span className="w-full h-[1px] bg-white/20 relative top-[0rem] "></span>
          <div className={`relative bg-black top-[0rem] w-full transition-all duration-500 ${isopen ? "h-auto pb-[2rem]":"h-[5.5rem]"}`}>
            <div className="relative left-[11.3rem] w-[72.8%]  h-max  flex flex-col  ">
                <button 
                onClick={()=> setisopen(handleopen)}
                className="flex flex-row gap-[6rem]  top-[3rem]  text-white font-light  w-full h-[5rem] mt-[1rem]">
                      <h3 className="text-white text-[32px] font-normal w-[350px] absolute left-0">Questions About Buying</h3>
            <img src="che8.svg" alt="" className={`w-[30px] h-[30px] object-contain flex absolute top-[2.5rem] right-[0rem] transitoin-transform duration-400 ${isopen? "isrotate":"isrotate-not"} `}/>
                </button>
                <div className={`relative flex flex-col top-[1rem] pb-[3rem]  transition-all duration-500 ${isopen ? "opacity-100 visible":"invinsible opacity-0" }`}>
                    <Footer/>
                </div>
              
            </div>
            
        </div>

        
          </div>
)
}