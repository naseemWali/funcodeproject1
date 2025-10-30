import React from 'react';
import logo from '../../assets/logo.png';
import { FaSearch } from "react-icons/fa";
import {  GoHeartFill } from 'react-icons/go';
import { HiShoppingBag } from 'react-icons/hi2';


const Navbar = ({handlescroll,setFiltery}) => {
    return (
       <header className='bg-white fixed top-0 left-0 right-0'>
       <nav className=' h-[14vh] flex items-center justify-between max-w-[1300px]  mx-auto px-12'>
       <a href="#" className='w-15 h-15  rounded-full bg-zinc-100 p-2'>
       <img src={logo} alt="logoimage"/>    
       </a>
        
        {/* input div */}
        <div className='flex items-center justify-between gap-x-9'>
            <div className='border-2 border-blue-600 rounded-full flex p-1 text-gray-500 text-lg'>
            <input type="text" name='search' id='search' placeholder='search...' autoComplete='off' className=' pl-4 focus:outline-none h-[5vh]  text-lg flex-1' onFocus={handlescroll} onChange={(e)=>setFiltery(e.target.value)}/>
            <button className='w-10 h-10 bg-blue-700 rounded-full flex justify-center items-center text-white cursor-pointer'>  <FaSearch/> </button>
            </div>

            {/* icons */}
            <button className='text-[1.7rem] text-black relative cursor-pointer'><GoHeartFill/>
            <span className='bg-red-500 w-5 h-5 rounded-full absolute top-4 right-4 border-2 border-white text-white flex justify-center items-center text-[14px]'>
             2
            </span>
            </button>
            <button className='text-[1.7rem] text-black relative cursor-pointer'><HiShoppingBag/>
            <span className='bg-red-500 w-5 h-5 rounded-full absolute top-4 right-4 border-2 border-white text-white flex justify-center items-center text-[14px]'>
            2
            </span>
            </button>
        </div>
        
        
        </nav>
        </header>
    );
}

export default Navbar;
