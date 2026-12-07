"use client"
const productFooter = [
    {      id:1,
            name:"When will I get my items?",
        button:"che8.svg",
        info:"By entering a zip code, you’ll get estimated delivery and pickup dates for your items. You’ll get a final delivery date after you",
        info1:"place your order. Delivery estimates are based on item availability and the shipping option you choose. For pickup, you’ll choose",
        info2:"a pickup date and store during checkout.",
        link:" Learn more about Apple Shipping & Pickup",
       
    },
    {
         id:2,
            name:"Can I pick up my items at an Apple Store?",
        button:"che8.svg",
      info:"Yes. If you choose pickup, you’ll select a store and a pickup date for your items during checkout. Not all items are available for",
        info1:"pickup. We’ll send you a text message when your items are ready for pickup.",
        link:"Learn more about Apple Pickup",
       
    },
    {     id:3,
         name:"What are my payment options?",
        button:"che8.svg",
 info:"We accept",
 link:" Apple Pay ",
        info1:"most credit and debit cards, PayPal, and Apple Store Gift Cards — though PayPal, Apple Store Gift Cards,",
        info2:"and financing options may not be available for all products. Financing options are also available to qualifying customers. You can",
        info3:"call 1‑800‑MY‑APPLE for more information. ",
        link1:"Learn more about Apple Payment & Pricing",
       
        
    },
    {          id:4,
          name:"What are my financing options?",
        button:"che8.svg",
     info:"Now you can pay monthly and interest-freeFootnote◊ for eligible items when you choose to check out with Apple Card Monthly",
        info1:"Installments. And if you’re buying an iPhone, Mac, iPad, or Apple Watch, you can add a trade-in and pay even less.Footnote◊◊",
       
        
    },
      {          id:5,
          name:"When I buy from apple.com, does my iPhone come ready to use?",
        button:"che8.svg",
     info:"Carrier-connected iPhone 16, iPhone 17e, iPhone 17, iPhone Air, iPhone 18 Pro, and iPhone Duo models will arrive ready to",
        info1:"activate with eSIM and can connect to your cellular voice and data service without a physical SIM card.",
        info2:"If you completed the steps to authorize activation with AT&T, T-Mobile, or Verizon when you purchased your new iPhone online,",
        info3:"it will arrive ready to use. Just turn it on and follow the onscreen instructions to set it up and activate with the carrier. To activate",
        info4:"with eSIM, you will need Wi-Fi for setup.",
     
        
    },

]
import { useState  } from "react"
export default function footer(){
    const[isContent,setisContent] = useState(null)
const handledrop =(id)=>{ setisContent((prev)=>(prev === id ? null:id))}
    return(
        <div className="flex flex-col relative top-[2rem] gap-[1rem]">
{productFooter.map((ft,idx)=>{

const  openid = isContent === ft.id
return(
    <div
    key={idx}
    className="flex flex-col relative gap-4 w-full pb-[1rem] h-auto border-b-1 border-white/20 transition-all duration-500 ">
        <button
         onClick={()=> handledrop(ft.id)}
          className={`text-[28px] w-full font-light h-[3rem] text-white flex flex-row relative transition-all duration-500  `}>
            <p className="text-white text-[17px] font-light  ">
                {ft.name}
            </p>
            <img src={ft.button} alt="" className={`w-[20px] h-[20px] object-contain flex absolute  right-[0rem] transitoin-transform duration-400 ${openid? "isrotate":"isrotate-not"} `} />
        </button>
        {openid && (
<div className={`flex flex-col relative top-[0rem] transition-all duration-500 ${openid ? "iscont":"not-cont"}`}>
        
       <div className="text-[14px] font-light flex flex-col pb-[1rem] text-white/80">
        <span>{ft.info}</span>
                                <span className="mt-[-0.2rem]">{ft.info1}</span>
                                <span className="mt-[-0.2rem]">{ft.info2}</span>
                                <span className="mt-[-0.2rem]">{ft.info3}</span>
                                 <span className="mt-[-0.2rem]">{ft.info4}</span>
                                <span className="mt-[-0.2rem]">{ft.info5}</span>
       </div>
       
</div>
)}
    </div>
)

})}

        </div>
    )
}