// import React from 'react';

// const OrderSummary = ({addy,subtotal,shippingamount,totalamount,setOrderPlace,setOrderSummary,setAddy}) => {
//     const handleordersummary=() =>{
//         setOrderSummary(false)
//         setOrderPlace(true)
//         setAddy([])
//     }

//     return (
//         <section className='bg-black/95 fixed inset-0 z-40 flex justify-center items-center'>
//         <div className='bg-zinc-100 p-8 w-[600px] rounded-lg border-2 border-zinc-300'>
//         <h2 className='text-3xl text-zinc-800 font-bold mb-5 text-center'>Order Summary</h2> 
//         <div>
//             <div>
//                 {
//                     addy.map(item=>(
//                         <div className='flex justify-between items-center border-b-1 border-zinc-300' key={item.id}>
//                             <span className='text-zinc-800 py-2'>{item.name}(x{item.Quantity})</span>
//                             <span className='text-zinc-800 py-2'>${(item.Price * item.Quantity).toFixed(2)}</span>
//                         </div>
//                     ))
//                 }
//             </div>

//             <div className='flex justify-between  pt-3'>
//             <span className='text-zinc-800'>SubTotal</span>
//             <span className='text-zinc-800'>${subtotal.toFixed(2)}</span>
//             </div>

//             <div className='flex justify-between  py-3'>
//             <span className='text-zinc-800'>Shipping & Handling</span>
//             <span className='text-zinc-800'>${shippingamount.toFixed(2)}</span>
//             </div>

//            <div className='flex justify-between  pt-3 border-t-1 border-zinc-300'>
//             <span className='text-blue-600 font-bold'>Order Total</span>
//             <span className='text-blue-600 font-bold'>${totalamount.toFixed(2)}</span>
//             </div>
//         </div>

//         <div className='flex mt-10 gap-x-3'>
//         <button className='bg-red-700 flex-1 py-3 active:bg-red-300 text-white rounded-lg cursor-pointer' onClick={()=>setOrderSummary(false)}>Close</button>
//         <button className='bg-green-800 flex-1 py-3 active:bg-green-300 text-white rounded-lg cursor-pointer' onClick={()=>handleordersummary(true)}>Place Order</button>
//         </div>
//         </div>
//         </section>
//     );
// }

// export default OrderSummary;


import React from 'react';

const OrderSummary = ({addy,subtotal,shippingamount,totalamount,setOrderPlace,setOrderSummary,setAddy}) => {
    const handleordersummary=() =>{
        setOrderSummary(false)
        setOrderPlace(true)
        setAddy([])
    }

    return (
        <section className='bg-black/95 fixed inset-0 z-40 flex justify-center items-center p-4'>
        <div className='bg-zinc-100 p-4 md:p-8 w-full max-w-[600px] rounded-lg border-2 border-zinc-300 mx-auto'>
        <h2 className='text-2xl md:text-3xl text-zinc-800 font-bold mb-5 text-center'>Order Summary</h2> 
        <div>
            <div>
                {
                    addy.map(item=>(
                        <div className='flex justify-between items-center border-b-1 border-zinc-300' key={item.id}>
                            <span className='text-zinc-800 py-2 text-sm md:text-base'>{item.name}(x{item.Quantity})</span>
                            <span className='text-zinc-800 py-2 text-sm md:text-base'>${(item.Price * item.Quantity).toFixed(2)}</span>
                        </div>
                    ))
                }
            </div>

            <div className='flex justify-between pt-3'>
            <span className='text-zinc-800 text-sm md:text-base'>SubTotal</span>
            <span className='text-zinc-800 text-sm md:text-base'>${subtotal.toFixed(2)}</span>
            </div>

            <div className='flex justify-between py-3'>
            <span className='text-zinc-800 text-sm md:text-base'>Shipping & Handling</span>
            <span className='text-zinc-800 text-sm md:text-base'>${shippingamount.toFixed(2)}</span>
            </div>

           <div className='flex justify-between pt-3 border-t-1 border-zinc-300'>
            <span className='text-blue-600 font-bold text-sm md:text-base'>Order Total</span>
            <span className='text-blue-600 font-bold text-sm md:text-base'>${totalamount.toFixed(2)}</span>
            </div>
        </div>

        <div className='flex mt-8 gap-x-3 flex-col sm:flex-row gap-y-3'>
        <button className='bg-red-700 flex-1 py-3 active:bg-red-300 text-white rounded-lg cursor-pointer text-sm md:text-base'>Close</button>
        <button className='bg-green-800 flex-1 py-3 active:bg-green-300 text-white rounded-lg cursor-pointer text-sm md:text-base' onClick={()=>handleordersummary(true)}>Place Order</button>
        </div>
        </div>
        </section>
    );
}

export default OrderSummary;