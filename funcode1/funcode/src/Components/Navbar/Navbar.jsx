// import React from 'react';
// import logo from '../../assets/logo.png';
// import { FaSearch } from "react-icons/fa";
// import {  GoHeartFill } from 'react-icons/go';
// import { HiShoppingBag } from 'react-icons/hi2';


// const Navbar = ({handlescroll,setFiltery,scrolly,clickable,totalitems,wisy}) => {
//     return (
//        <header className={`bg-white fixed top-0 left-0 right-0 z-30   ${scrolly ? 'shadow-lg':''}`}>
//        <nav className=' h-[14vh] flex items-center justify-between max-w-[1300px]  mx-auto px-12  border-2'>
//        <a href="#" className='w-15 h-15   rounded-full bg-zinc-100 p-2'>
//        <img src={logo} alt="logoimage"/>    
//        </a>
        
//         {/* input div */}
//         <div className='flex items-center justify-between gap-x-9'>
//             <div className='border-2 border-blue-600 rounded-full flex p-1 text-gray-500 text-lg'>
//             <input type="text" name='search' id='search' placeholder='search...' autoComplete='off' className=' pl-4 focus:outline-none h-[5vh]  text-lg flex-1' onFocus={handlescroll} onChange={(e)=>setFiltery(e.target.value)}/>
//             <button className='w-10 h-10 bg-blue-700 rounded-full flex justify-center items-center text-white cursor-pointer'><FaSearch/> </button>
//             </div>

//             {/* icons */}
//             <button className='text-[1.7rem] text-black relative cursor-pointer' onClick={()=>clickable('whishlist')}><GoHeartFill/>
//             {
//                 wisy.length>0 &&(<span className='bg-red-500 w-5 h-5 rounded-full absolute top-4 right-4 border-2 border-white text-white flex justify-center items-center text-[14px]'>{wisy.length}</span>)
//             }
//             </button>
//             <button className='text-[1.7rem] text-black relative cursor-pointer' onClick={()=>clickable('cart')}><HiShoppingBag/>
//            {
//             totalitems>0 && (
//                        <span className='bg-red-500 w-5 h-5 rounded-full absolute top-4 right-4 border-2 border-white text-white flex justify-center items-center text-[14px]'>  {totalitems}
//          </span>

//             )
//            }
//             </button>
//         </div>
//         </nav>
//         </header>
//     );
// }

// export default Navbar;


import React from 'react';
import logo from '../../assets/logo.png';
import { FaSearch } from "react-icons/fa";
import { GoHeartFill } from 'react-icons/go';
import { HiShoppingBag } from 'react-icons/hi2';

const Navbar = ({handlescroll, setFiltery, scrolly, clickable, totalitems, wisy}) => {
    return (
        <header className={`bg-white fixed top-0 left-0 right-0 z-30 ${scrolly ? 'shadow-lg' : ''}`}>
            <nav className='h-[10vh] md:h-[12vh] lg:h-[14vh] flex items-center justify-between max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-12'>
                {/* Logo - Responsive sizing */}
                <a href="#" className='w-10 h-10 sm:w-12 sm:h-12 lg:w-15 lg:h-15 rounded-full bg-zinc-100 p-1 sm:p-2 flex-shrink-0'>
                    <img src={logo} alt="logoimage" className="w-full h-full object-contain"/>    
                </a>
                
                {/* Search Bar - Responsive layout */}
                <div className='flex items-center justify-between gap-x-4 sm:gap-x-6 lg:gap-x-9 flex-1 max-w-2xl mx-4 sm:mx-6 lg:mx-8'>
                    <div className='border-2 border-blue-600 rounded-full flex p-1 text-gray-500 text-sm sm:text-base lg:text-lg w-full max-w-xs sm:max-w-md lg:max-w-lg'>
                        <input 
                            type="text" 
                            name='search' 
                            id='search' 
                            placeholder='search...' 
                            autoComplete='off' 
                            className='pl-2 sm:pl-3 lg:pl-4 focus:outline-none h-8 sm:h-10 lg:h-[5vh] text-sm sm:text-base lg:text-lg flex-1 w-full' 
                            onFocus={handlescroll}
                            onChange={(e)=>setFiltery(e.target.value)}
                        />
                        <button className='w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 bg-blue-700 rounded-full flex justify-center items-center text-white cursor-pointer flex-shrink-0'>
                            <FaSearch className="text-sm sm:text-base lg:text-lg"/> 
                        </button>
                    </div>
                </div>

                {/* Icons - Responsive sizing and spacing */}
                <div className='flex items-center justify-between gap-x-3 sm:gap-x-4 lg:gap-x-9'>
                    <button 
                        className='text-[1.2rem] sm:text-[1.5rem] lg:text-[1.7rem] text-black relative cursor-pointer' 
                        onClick={()=>clickable('whishlist')}
                    >
                        <GoHeartFill/>
                        {
                            wisy.length > 0 && (
                                <span className='bg-red-500 w-4 h-4 sm:w-5 sm:h-5 rounded-full absolute -top-1 -right-1 sm:top-4 sm:right-4 border-2 border-white text-white flex justify-center items-center text-[10px] sm:text-[12px] lg:text-[14px]'>
                                    {wisy.length}
                                </span>
                            )
                        }
                    </button>
                    <button 
                        className='text-[1.2rem] sm:text-[1.5rem] lg:text-[1.7rem] text-black relative cursor-pointer' 
                        onClick={()=>clickable('cart')}
                    >
                        <HiShoppingBag/>
                        {
                            totalitems > 0 && (
                                <span className='bg-red-500 w-4 h-4 sm:w-5 sm:h-5 rounded-full absolute -top-1 -right-1 sm:top-4 sm:right-4 border-2 border-white text-white flex justify-center items-center text-[10px] sm:text-[12px] lg:text-[14px]'>
                                    {totalitems}
                                </span>
                            )
                        }
                    </button>
                </div>
            </nav>
        </header>
    );
}

export default Navbar;