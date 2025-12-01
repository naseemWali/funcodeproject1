
// import React from 'react';
// import sweater from '../../assets/sweater.png';

// const Whishlist = ({clicky,closewhishlist,wisy,addtocart}) => {
//   const datey=new Date().toLocaleString('en-us')
//     return (
//         <div className={`flex flex-col gap-5 justify-between bg-zinc-100 py-7 top-0 right-0  w-[400px]  fixed z-40 h-full left-auto shadow-lg border-1 border-zinc-300 transform transition-transform duration-300 ${clicky==='whishlist'? 'translate-x-0':'translate-x-full'}`}>
//               {/* heading */}
//               {/* <div className="px-10">
//                 <h3 className="text-lg lg:text-[1.7rem] sm:text-2xl text-center text-zinc-800 font-semibold">
//                   Your Whishlist
//                 </h3>
//               </div> */}
            
              
//                {/* cart items */}
//               <div className="flex-1 flex flex-col gap-3 overflow-y-auto scroll">
//                {
//                  wisy.length===0?<p className='text-center text-3xl font-bold'>your whishlist is empty</p>:
                
//                   wisy.map((product,index)=>{
//                     return(
//                       <div className="bg-white px-5 py-1  gap-y-4 flex items-center" key={index}>
//                   {/* cart image */}
//                           <div className="w-20 h-20">
//                     <img src={product.image} alt="sweater" className="w-full h-full object-contain" />
//                   </div>
        
//                   {/* product details  */}
//                   <div className="flex-1">
//                     <div className="flex justify-between">
//                       <h4 className="font-bold text-[1.4rem] text-zinc-600">{product.name}</h4>
//                       <p>{datey}</p>
//                     </div>
        
//                     {/* product price */}
//                     <div className="flex justify-between">
//                  <span>${product.Price}</span>
                 
//                 <button className='bg-blue-600 px-5 py-2 text-white rounded-lg text-sm active:bg-blue-700 cursor-pointer' onClick={()=>addtocart(product)}>Add to cart</button>

//                   </div>
//                   </div>
        
//                 </div>
//                     )
                  
//                   })
                 
//                 }
//               </div>
      
        
//               {/* button */}
//               <div className="flex gap-x-2 px-2">
//                 <button className="bg-red-600 flex-1 h-[7vh] text-white cursor-pointer active:bg-red-700 text-lg rounded-sm">
//                   Clear
//                 </button>
//                 <button className="bg-green-600 flex-1 h-[7vh] text-white cursor-pointer active:bg-green-700 text-lg rounded-sm" onClick={closewhishlist}>
//                   Close
//                 </button>
//               </div>
//             </div>
//     );
// }

// export default Whishlist;

import React from 'react';

const Whishlist = ({clicky, closewhishlist, wisy, addtocart,whishlistclear}) => {
  const datey = new Date().toLocaleString('en-us', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });

  return (
    <div className={`flex flex-col gap-3 sm:gap-4 lg:gap-5 justify-between bg-zinc-100 py-4 sm:py-5 lg:py-7 top-0 right-0 w-full xs:w-[320px] sm:w-[350px] md:w-[380px] lg:w-[400px] fixed z-40 h-full left-auto shadow-lg border-1 border-zinc-300 transform transition-transform duration-300 ${clicky==='whishlist'? 'translate-x-0':'translate-x-full'}`}>
      {/* heading (commented out but made responsive in case you want to use it) */}
      {/* <div className="px-4 sm:px-6 lg:px-10">
        <h3 className="text-base sm:text-lg lg:text-xl xl:text-[1.7rem] text-center text-zinc-800 font-semibold">
          Your Wishlist
        </h3>
      </div> */}
            
      {/* wishlist items */}
      <div className="flex-1 flex flex-col gap-3 sm:gap-4 p-2 overflow-y-auto scrollbar-thin">
        {wisy.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-center text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-gray-600 px-4">
              Your wishlist is empty
            </p>
          </div>
        ) : (
          wisy.map((product, index) => {
            return (
              <div className="bg-white px-3 sm:px-4 lg:px-5 py-2 gap-2 sm:gap-3 flex items-center rounded-lg shadow-sm" key={index}>
                {/* product image */}
                <div className="w-16 h-16 sm:w-18 sm:h-18 lg:w-20 lg:h-20 flex-shrink-0">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* product details */}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <h4 className="font-bold text-sm sm:text-base lg:text-lg text-zinc-600 line-clamp-2 flex-1">
                      {product.name}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-500 flex-shrink-0 text-right">
                      {datey}
                    </p>
                  </div>

                  {/* product price and button */}
                  <div className="flex justify-between items-center gap-2">
                    <span className="text-red-600 font-semibold text-sm sm:text-base lg:text-lg">
                      ${product.Price.toFixed(2)}
                    </span>
                    
                    <button 
                      className="bg-blue-600 px-3 sm:px-4 lg:px-5 py-1 sm:py-2 text-white rounded-lg text-xs sm:text-sm active:bg-blue-700 hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                      onClick={() => addtocart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* buttons */}
      <div className="flex gap-x-2 px-2 sm:px-3 lg:px-4 pb-4 sm:pb-5 lg:pb-6">
        <button 
          className={` flex-1 h-10 sm:h-12 lg:h-[7vh]   text-sm sm:text-base lg:text-lg rounded-sm ${wisy.length===0?'bg-zinc-300 cursor-not-allowed':'bg-red-600 text-white cursor-pointer active:bg-red-700 hover:bg-red-700 transition-colors'}`}
        onClick={()=>whishlistclear()} disabled={wisy.length===0}>
          Clear
        </button>
        <button 
          className="bg-green-600 flex-1 h-10 sm:h-12 lg:h-[7vh] text-white cursor-pointer active:bg-green-700 hover:bg-green-700 transition-colors text-sm sm:text-base lg:text-lg rounded-sm"
          onClick={closewhishlist}
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default Whishlist;