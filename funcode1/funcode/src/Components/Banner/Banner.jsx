// import React from 'react';
// import bannerImage from '../../assets/banner.jpg'

// const Banner = () => {
//     return (
//         <section className='h-[60vh]  mt-[14vh] bg-cover bg-top' style={{backgroundImage:`url(${bannerImage})`}}>
//             <div className='flex flex-col max-w-[1300px] h-100 px-12 mx-auto gap-3 justify-center'>
//             <h1 className='text-red-600 text-9xl uppercase font-extrabold font-serif tracking-tight'>big sale!</h1> 
//             <h2 className='text-zinc-800 text-4xl'>up to 50% off-limited time only</h2>

//             <div className=' gap-x-3 flex font-bold mt-5 items-center'>
//                 <span className='bg-black text-white text-3xl p-3'>00</span>:
//                 <span className='bg-black text-white text-3xl p-3'>00</span>:
//                 <span className='bg-black text-white text-3xl p-3'>00</span>
//             </div>
//             </div>
          
//         </section>
//     );
// }

// export default Banner;

import React from 'react';
import bannerImage from '../../assets/banner.jpg';

const Banner = () => {
    return (
        <section className='h-[40vh] sm:h-[50vh] lg:h-[60vh] mt-[10vh] md:mt-[12vh] lg:mt-[14vh] bg-cover bg-top' 
                style={{backgroundImage:`url(${bannerImage})`}}>
            <div className='flex flex-col max-w-[1300px] h-full px-4 sm:px-6 lg:px-12 mx-auto gap-2 sm:gap-3 justify-center'>
                {/* Main Heading - Responsive sizing */}
                <h1 className='text-red-600 text-4xl sm:text-6xl lg:text-8xl xl:text-9xl uppercase font-extrabold font-serif tracking-tight'>
                    big sale!
                </h1> 
                
                {/* Subheading - Responsive sizing */}
                <h2 className='text-zinc-800 text-lg sm:text-2xl lg:text-3xl xl:text-4xl'>
                    up to 50% off - limited time only
                </h2>

                {/* Countdown Timer - Responsive sizing */}
                <div className='gap-x-2 sm:gap-x-3 flex font-bold mt-3 sm:mt-4 lg:mt-5 items-center'>
                    <span className='bg-black text-white text-base sm:text-xl lg:text-2xl xl:text-3xl p-2 sm:p-2 lg:p-3 min-w-[2.5rem] sm:min-w-[3rem] lg:min-w-[3.5rem] text-center'>00</span>:
                    <span className='bg-black text-white text-base sm:text-xl lg:text-2xl xl:text-3xl p-2 sm:p-2 lg:p-3 min-w-[2.5rem] sm:min-w-[3rem] lg:min-w-[3.5rem] text-center'>00</span>:
                    <span className='bg-black text-white text-base sm:text-xl lg:text-2xl xl:text-3xl p-2 sm:p-2 lg:p-3 min-w-[2.5rem] sm:min-w-[3rem] lg:min-w-[3.5rem] text-center'>00</span>
                </div>
            </div>
        </section>
    );
}

export default Banner;