import React from 'react';
import bannerImage from '../../assets/banner.jpg'

const Banner = () => {
    return (
        <section className='h-[60vh]  mt-[14vh] bg-cover bg-top' style={{backgroundImage:`url(${bannerImage})`}}>
            <div className='flex flex-col max-w-[1300px] h-100 px-12 mx-auto gap-3 justify-center'>
            <h1 className='text-red-600 text-9xl uppercase font-extrabold font-serif tracking-tight'>big sale!</h1> 
            <h2 className='text-zinc-800 text-4xl'>up to 50% off-limited time only</h2>

            <div className=' gap-x-3 flex font-bold mt-5 items-center'>
                <span className='bg-black text-white text-3xl p-3'>00</span>:
                <span className='bg-black text-white text-3xl p-3'>00</span>:
                <span className='bg-black text-white text-3xl p-3'>00</span>
            </div>
            </div>
          
        </section>
    );
}

export default Banner;
