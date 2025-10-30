import React from 'react';
import { useState } from 'react';
import productList from  './ProductList'
import { GoHeartFill } from 'react-icons/go';
import product from '../../assets/product.png'

const Products = ({filtery}) => {
  
    const [active, setActive]=useState('all')
    const categories=['all','mens','womens','kids','new arrivals','on sale']
     const filteredproducts=productList.filter((items)=>{
       const filtermatch=(active==='all') ||
     (active==='new arrivals' && items.newArrival)||
     (active==='on sale' && items.onSale)||
     (active===items.category)

     const filteritems=items.name.toLowerCase().includes(filtery.toLowerCase());
     return filteritems && filtermatch;
     }) 
   


     const renderproducts=filteredproducts.map(((product,index) =>{
    return(

        <div key={index} className='bg-zinc-100 rounded-lg border-1 border-zinc-300 p-5'>
        <div className='flex justify-between items-center'>

        <button className='text-3xl text-zinc-300 cursor-pointer'>
        <GoHeartFill/>
        </button>

        <div>
            {
                (product.onSale || product.newArrival) &&  (
                <span className={`px-3 py-1 text-white ${product.onSale?'bg-red-600' : 'bg-green-600'}`}>{product.onSale?'Sale': 'New'}</span>
                )
            }
        </div>
        </div> 



          {/* image  */}
          <div className=' h-[30vh] w-full'>
          <img src={product.image} alt="" srcset="" />
          </div>


          <div className='text-center mt-8'>
            <h3 className='tyext-[1.4rem] font-semibold'>{product.name}</h3>

            <div className='mt-1 mb-5 flex justify-evenly items-center'>
                {
                    product.onSale && (
                         <span className='text-zinc-600 font-semibold text-lg line-through'>${product.oldPrice.toFixed(2)}</span>
                    )
                }
           <span className='text-red-600 font-semibold text-lg'>${product.Price.toFixed(2)}</span>
            </div>

            <button className='bg-blue-600 text-white text-lg w-full rounded-lg cursor-pointer active:bg-blue-500 py-3'>Add To Cart</button>
         </div>
        
        </div>
    )
   }))   

    return (
        <section className='max-w-[1300px]   mx-auto px-12 py-10' id='productsection'>
        <div className='flex gap-4 justify-center items-center mt-8'>

            {categories.map((category,index)=>{
            return(
                <button key={index} className={`py-2 px-8  rounded-full font-bold font-serif cursor-pointer  text-lg ${ active===category ? 'bg-blue-600 text-white': 'bg-zinc-300 text-black'}`} onClick={()=>setActive(category)}>{category}</button>
            )
            })}
        </div>

        <div className='grid grid-cols-4 gap-2  mt-12'>

       {filteredproducts.length===0?<img src={product}  srcset="product not found" className='col-span-4 mx-auto w-[50vw] h-[50vh] bg-cover object-center rounded-lg' />:renderproducts
       
       }
        </div>
        </section>
       
    );
}

export default Products;
