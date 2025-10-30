import React from 'react';
import Navbar from '../Navbar/Navbar';
import Banner from '../Banner/Banner';
import Products from '../Products/Products';
import { useState } from 'react';

const Home = () => {
      const [filtery,setFiltery]=useState('');
    const handlescroll=()=>{
        const productsection=document.getElementById('productsection');
        if (productsection) {
                productsection.scrollIntoView({behavior:'smooth'});
        }
    

    }
    return (
        <div>
            <Navbar handlescroll={handlescroll} setFiltery={setFiltery}/>
            <Banner/>
            <Products filtery={filtery}/>
        </div>
    );
}

export default Home;
