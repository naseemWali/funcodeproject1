// import React from 'react';

// const SummaryPlan = ({setOrderPlace}) => {
//     return (
// <section className='bg-black/95 fixed inset-0 z-40 flex justify-center items-center'>
//  <div className='bg-zinc-100 p-8 w-[600px] rounded-lg border-2 border-zinc-300 text-center'>
//  <h2 className='text-3xl text-zinc-800 font-bold'>Order has been Placed</h2> 
//  <p className='text-zinc-800 my-4'>Thanks for your purchase!</p>
//  <button className='px-6 py-3 text-white bg-blue-600 active:bg-blue-700 cursor-pointer' onClick={()=>setOrderPlace(false)}>Close</button>
//  </div>
// </section>
//     );
// }

// export default SummaryPlan;

import React from 'react';

const SummaryPlan = ({setOrderPlace}) => {
    return (
        <section className='bg-black/95 fixed inset-0 z-40 flex justify-center items-center p-4'>
            <div className='bg-zinc-100 p-6 md:p-8 w-full max-w-[600px] rounded-lg border-2 border-zinc-300 text-center'>
                <h2 className='text-2xl md:text-3xl text-zinc-800 font-bold'>Order has been Placed</h2> 
                <p className='text-zinc-800 my-4 text-sm md:text-base'>Thanks for your purchase!</p>
                <button className='px-6 py-3 text-white bg-blue-600 active:bg-blue-700 cursor-pointer text-sm md:text-base' onClick={()=>setOrderPlace(false)}>Close</button>
            </div>
        </section>
    );
}

export default SummaryPlan;