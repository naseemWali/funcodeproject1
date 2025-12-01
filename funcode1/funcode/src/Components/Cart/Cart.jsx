// import React from "react";
// import sweater from '../../assets/sweater.png';
// import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";
// import OrderSummary from "../OrderSummary/OrderSummary";

// const Cart = ({clicky,closewhishlist,addy, incrementquantity, decrementquantity, removeFromCart, subtotal,totalitems,shippingamount,totalamount,setOrderSummary}) => {
//   return (
//     <div className={`${clicky==='cart'? 'translate-x-0':'translate-x-full'}  flex flex-col gap-5 justify-between bg-zinc-100 py-7 top-0 right-0  w-[400px]  fixed z-40 h-full left-auto shadow-lg border-1 border-zinc-300 transform transition-transform duration-300`}>
//       {/* heading */}
//       <div className="px-10">
//         <h3 className="text-lg lg:text-[1.7rem] sm:text-2xl text-center text-zinc-800 font-semibold">
//           Your cart {totalitems}
//         </h3>
//       </div>

//       {/* cart items */}

//       {addy.length===0? <p className="text-center text-[1.4rem] font-bold font-serif">Your cart is empty</p>: 
//       <div className="flex-1 flex flex-col gap-4 p-2 overflow-y-auto scroll">
//         {
//         addy.map((product,index)=>{
//           return(
//           <div className="bg-white px-5 py-2  gap-3 flex items-center" key={index}>
//           {/* cart image */}
//                   <div className="w-20 h-20">
//             <img src={product.image} alt="sweater" className="w-full h-full object-contain"/>
//           </div>

//           {/* product details  */}
//           <div className="flex-1">
//             <div className="flex justify-between">
//               <h4 className="font-bold text-[1.4rem] text-zinc-600">{product.name}</h4>
//               <button className="bg-red-600 rounded-full h-8 w-8  text-white flex items-center justify-center mr-[27px] cursor-pointer" onClick={()=>removeFromCart(product)}><FaTrash/></button>
//             </div>

//             {/* product price */}

//             <div className="flex justify-between mr-2">
//                <div className='mt-1 mb-5 flex gap-3'>
//                 {
//                     product.onSale && (
//                          <span className='text-zinc-600 font-semibold text-lg line-through'>${product.oldPrice.toFixed(2)}</span>
//                     )
//                 }
//            <span className='text-red-600 font-semibold text-lg'>${product.Price.toFixed(2)}</span>
//             </div>
//          {/* <span>{product.Price}</span> */}

//          <div className="flex gap-2 items-center">
//           <button className="bg-blue-600 rounded-full h-7 w-7  text-white flex items-center justify-center active:bg-blue-700 text-[14px] cursor-pointer" onClick={()=>decrementquantity(product)}><FaMinus/></button>
//           <span>{product.Quantity}</span>
//           <button className="bg-blue-600 rounded-full h-7 w-7  text-white flex items-center justify-center active:bg-blue-700 text-[14px] cursor-pointer" onClick={()=>incrementquantity(product)}><FaPlus/></button>
//          </div>

//             </div>
//           </div>

//         </div>
//           )
//         })
//       }
      
//       </div>
// }

//       {/* cart total */}
//       <div className="border-y px-10  border-zinc-300">
//         <div className="flex justify-between py-2">
//           <span className="text-lg text-zinc-800 font-bold">Subtotal</span>
//           <span className="text-lg text-zinc-800 font-bold">${subtotal.toFixed(2)}</span>
//         </div>

//         <div className="flex justify-between py-2  border-t border-zinc-300">
//           <span className="text-zinc-800 text-lg font-bold">shipping and handlings</span>
//           <span className="text-zinc-800 text-lg font-bold ">${shippingamount.toFixed(2)}</span>
//         </div>

//         <div className="flex justify-between border-t border-zinc-300  py-2 border-b">
//           <span className="text-blue-600 font-bold text-lg">order total</span>
//           <span className="text-blue-600 font-bold text-lg">${totalamount.toFixed(2)}</span>
//         </div>
//       </div>

//       {/* button */}
//       <div className="flex gap-x-2 px-2">
//         <button className="bg-red-600 flex-1 h-[7vh] text-white cursor-pointer active:bg-red-700 text-lg rounded-sm" onClick={closewhishlist}>
//           Cancel
//         </button>
//         <button className={` flex-1 h-[7vh] text-white  active:bg-green-700 text-lg rounded-sm ${addy.length===0? 'bg-gray-300 cursor-not-allowed':'bg-green-600 cursor-pointer'}`} disabled={addy.length===0} onClick={()=>setOrderSummary(true)}>
//           Checkout
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Cart;



import React from "react";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";

const Cart = ({clicky, closewhishlist, addy, incrementquantity, decrementquantity, removeFromCart, subtotal, totalitems, shippingamount, totalamount, setOrderSummary}) => {
  return (
    <div className={`${clicky==='cart'? 'translate-x-0':'translate-x-full'} flex flex-col gap-3 sm:gap-4 lg:gap-5 justify-between bg-zinc-100 py-4 sm:py-5 lg:py-7 top-0 right-0 w-full xs:w-[320px] sm:w-[350px] md:w-[380px] lg:w-[400px] fixed z-40 h-full left-auto shadow-lg border-1 border-zinc-300 transform transition-transform duration-300`}>
      {/* heading */}
      <div className="px-4 sm:px-6 lg:px-10">
        <h3 className="text-base sm:text-lg lg:text-xl xl:text-[1.7rem] text-center text-zinc-800 font-semibold">
          Your Cart {totalitems > 0 && `(${totalitems})`}
        </h3>
      </div>

      {/* cart items */}
      {addy.length === 0 ? (
        <div className="flex-1 flex items-center justify-center">
          <p className="text-center text-lg sm:text-xl lg:text-[1.4rem] font-bold font-serif text-gray-600 px-4">
            Your cart is empty
          </p>
        </div>
      ) : (
        <div className="flex-1 flex flex-col gap-3 sm:gap-4 p-2 overflow-y-auto scrollbar-thin">
          {addy.map((product, index) => {
            return (
              <div className="bg-white px-3 sm:px-4 lg:px-5 py-2 gap-2 sm:gap-3 flex items-center rounded-lg shadow-sm" key={index}>
                {/* cart image */}
                <div className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 flex-shrink-0">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* product details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-bold text-sm sm:text-base lg:text-lg text-zinc-600 line-clamp-2 flex-1">
                      {product.name}
                    </h4>
                    <button 
                      className="bg-red-600 rounded-full h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 text-white flex items-center justify-center flex-shrink-0 cursor-pointer hover:bg-red-700 transition-colors"
                      onClick={() => removeFromCart(product)}
                    >
                      <FaTrash className="text-xs sm:text-sm"/>
                    </button>
                  </div>

                  {/* product price and quantity */}
                  <div className="flex justify-between items-center mt-2 gap-2">
                    <div className="flex gap-1 sm:gap-2 lg:gap-3 items-center">
                      {product.onSale && (
                        <span className="text-zinc-600 font-semibold text-xs sm:text-sm lg:text-base line-through">
                          ${product.oldPrice.toFixed(2)}
                        </span>
                      )}
                      <span className="text-red-600 font-semibold text-xs sm:text-sm lg:text-base">
                        ${product.Price.toFixed(2)}
                      </span>
                    </div>

                    <div className="flex gap-1 sm:gap-2 items-center">
                      <button 
                        className="bg-blue-600 rounded-full h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-white flex items-center justify-center active:bg-blue-700 hover:bg-blue-700 transition-colors cursor-pointer"
                        onClick={() => decrementquantity(product)}
                      >
                        <FaMinus className="text-[10px] sm:text-xs"/>
                      </button>
                      <span className="text-sm sm:text-base font-semibold min-w-[20px] text-center">
                        {product.Quantity}
                      </span>
                      <button 
                        className="bg-blue-600 rounded-full h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 text-white flex items-center justify-center active:bg-blue-700 hover:bg-blue-700 transition-colors cursor-pointer"
                        onClick={() => incrementquantity(product)}
                      >
                        <FaPlus className="text-[10px] sm:text-xs"/>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* cart total */}
      <div className="border-y px-4 sm:px-6 lg:px-10 border-zinc-300 bg-white">
        <div className="flex justify-between py-2">
          <span className="text-sm sm:text-base lg:text-lg text-zinc-800 font-bold">Subtotal</span>
          <span className="text-sm sm:text-base lg:text-lg text-zinc-800 font-bold">${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex justify-between py-2 border-t border-zinc-300">
          <span className="text-zinc-800 text-sm sm:text-base lg:text-lg font-bold">Shipping</span>
          <span className="text-zinc-800 text-sm sm:text-base lg:text-lg font-bold">${shippingamount.toFixed(2)}</span>
        </div>

        <div className="flex justify-between border-t border-zinc-300 py-2 border-b">
          <span className="text-blue-600 font-bold text-sm sm:text-base lg:text-lg">Order Total</span>
          <span className="text-blue-600 font-bold text-sm sm:text-base lg:text-lg">${totalamount.toFixed(2)}</span>
        </div>
      </div>

      {/* buttons */}
      <div className="flex gap-x-2 px-2 sm:px-3 lg:px-4 pb-4 sm:pb-5 lg:pb-6">
        <button 
          className="bg-red-600 flex-1 h-10 sm:h-12 lg:h-[7vh] text-white cursor-pointer active:bg-red-700 hover:bg-red-700 transition-colors text-sm sm:text-base lg:text-lg rounded-sm"
          onClick={closewhishlist}
        >
          Cancel
        </button>
        <button 
          className={`flex-1 h-10 sm:h-12 lg:h-[7vh] text-white active:bg-green-700 text-sm sm:text-base lg:text-lg rounded-sm transition-colors ${
            addy.length === 0 
              ? 'bg-gray-300 cursor-not-allowed' 
              : 'bg-green-600 cursor-pointer hover:bg-green-700'
          }`} 
          disabled={addy.length===0}
          onClick={() => setOrderSummary(true)}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default Cart;