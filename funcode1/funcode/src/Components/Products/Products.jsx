// import React from 'react';
// import { useState } from 'react';
// import productList from  './ProductList'
// import { GoHeartFill } from 'react-icons/go';
// import product from '../../assets/product.png'

// const Products = ({filtery,addtocart,addwhishlist,wisy}) => {
   

//     const [active, setActive]=useState('all')
//     const categories=['all','mens','womens','kids','new arrivals','on sale']
//     const filteredproducts=productList.filter((items)=>{
//     const filtermatch=(active==='all') ||
//     (active==='new arrivals' && items.newArrival)||
//     (active==='on sale' && items.onSale)||
//     (active===items.category)
     
//      const filteritems=items.name.toLowerCase().includes(filtery.toLowerCase());
//      return filteritems && filtermatch;
//      }) 
     
//      const renderproducts=filteredproducts.map(((product,index) =>{
//      return(

//         <div key={index} className='bg-zinc-100 rounded-lg border-1 border-zinc-300 p-5'>
//         <div className='flex justify-between items-center'>

//         <button className={`text-3xl  cursor-pointer ${wisy.some(item=>item.id===product.id) ?'text-red-600':'text-zinc-400'}`} onClick={()=>addwhishlist(product)}>
//         <GoHeartFill/>
//         </button>

//         <div>
//             {
//                 (product.onSale || product.newArrival) &&  (
//                 <span className={`px-3 py-1 text-white ${product.onSale?'bg-red-600' : 'bg-green-600'}`}>{product.onSale?'Sale': 'New'}</span>
//                 )
//             }
//         </div>
//         </div> 
         
//           {/* image  */}
//           <div className=' h-[30vh] w-full'>
//           <img src={product.image} alt="images"/>
//           </div>

//           <div className='text-center mt-8'>
//             <h3 className='text-[1.4rem] font-semibold'>{product.name}</h3>

//             <div className='mt-1 mb-5 flex justify-evenly items-center'>
//                 {
//                     product.onSale && (
//                          <span className='text-zinc-600 font-semibold text-lg line-through'>${product.oldPrice.toFixed(2)}</span>
//                 )
//                 }
//            <span className='text-red-600 font-semibold text-lg'>${product.Price.toFixed(2)}</span>
//             </div>

//             <button className='bg-blue-600 text-white text-lg w-full rounded-lg cursor-pointer active:bg-blue-500 py-3' onClick={()=>addtocart(product)}>Add To Cart</button>
//          </div>
        
//         </div>
//     )
//    }))   

//     return (
//             <section className='max-w-[1300px]   mx-auto px-12 py-10' id='productsection'>
//              <div className='flex gap-4 justify-center items-center mt-8'>
//             {categories.map((category,index)=>{
//             return(
//             <button key={index} className={`py-2 px-8  rounded-full font-bold font-serif cursor-pointer  text-lg ${ active===category ? 'bg-blue-600 text-white': 'bg-zinc-300 text-black'}`} onClick={()=>setActive(category)}>{category}</button>
//             )
//             })}
//            </div>

//           <div className='grid grid-cols-4 gap-2  mt-12'>

//           {filteredproducts.length===0?<img src={product}  srcset="product not found" className='col-span-4 mx-auto w-[50vw] h-[50vh] bg-cover object-center rounded-lg' />:renderproducts
//           }
//          </div>
//          </section>
//     );
// }
// export default Products;


import React from 'react';
import { useState } from 'react';
import productList from './ProductList';
import { GoHeartFill } from 'react-icons/go';
import product from '../../assets/product.png';

const Products = ({filtery, addtocart, addwhishlist, wisy}) => {
    const [active, setActive] = useState('all');
    const categories = ['all', 'mens', 'womens', 'kids', 'new arrivals', 'on sale'];
    
    const filteredproducts = productList.filter((items) => {
        const filtermatch = (active === 'all') ||
            (active === 'new arrivals' && items.newArrival) ||
            (active === 'on sale' && items.onSale) ||
            (active === items.category);
         
        const filteritems = items.name.toLowerCase().includes(filtery.toLowerCase());
        return filteritems && filtermatch;
    }); 
     
    const renderproducts = filteredproducts.map((product, index) => {
        return (
            <div key={index} className='bg-zinc-100 rounded-lg border-1 border-zinc-300 p-3 sm:p-4 lg:p-5 hover:shadow-lg transition-shadow duration-300'>
                {/* Header with wishlist button and sale badge */}
                <div className='flex justify-between items-center'>
                    <button 
                        className={`text-2xl sm:text-2xl lg:text-3xl cursor-pointer transition-colors duration-200 ${
                            wisy.some(item => item.id === product.id) ? 'text-red-600' : 'text-zinc-400 hover:text-red-500'
                        }`} 
                        onClick={() => addwhishlist(product)}
                    >
                        <GoHeartFill/>
                    </button>

                    <div>
                        {(product.onSale || product.newArrival) && (
                            <span className={`px-2 py-1 sm:px-3 sm:py-1 text-white text-xs sm:text-sm ${
                                product.onSale ? 'bg-red-600' : 'bg-green-600'
                            }`}>
                                {product.onSale ? 'Sale' : 'New'}
                            </span>
                        )}
                    </div>
                </div> 
         
                {/* Product Image */}
                <div className='h-[20vh] sm:h-[25vh] lg:h-[30vh] w-full mt-3 sm:mt-4'>
                    <img 
                        src={product.image} 
                        alt={product.name}
                        className='w-full h-full object-contain hover:scale-105 transition-transform duration-300'
                    />
                </div>

                {/* Product Info */}
                <div className='text-center mt-4 sm:mt-6 lg:mt-8'>
                    <h3 className='text-base sm:text-lg lg:text-[1.4rem] font-semibold line-clamp-2 h-[3rem] flex items-center justify-center'>
                        {product.name}
                    </h3>

                    <div className='mt-1 mb-3 sm:mb-4 lg:mb-5 flex justify-center items-center gap-2 sm:gap-3'>
                        {product.onSale && (
                            <span className='text-zinc-600 font-semibold text-sm sm:text-base lg:text-lg line-through'>
                                ${product.oldPrice.toFixed(2)}
                            </span>
                        )}
                        <span className='text-red-600 font-semibold text-sm sm:text-base lg:text-lg'>
                            ${product.Price.toFixed(2)}
                        </span>
                    </div>

                    <button 
                        className='bg-blue-600 text-white text-sm sm:text-base lg:text-lg w-full rounded-lg cursor-pointer active:bg-blue-500 py-2 sm:py-2 lg:py-3 hover:bg-blue-700 transition-colors duration-200'
                        onClick={() => addtocart(product)}
                    >
                        Add To Cart
                    </button>
                </div>
            </div>
        );
    });   

    return (
        <section className='max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-12 py-6 sm:py-8 lg:py-10' id='productsection'>
            {/* Category Filters */}
            <div className='flex flex-wrap gap-2 sm:gap-3 lg:gap-4 justify-center items-center mt-4 sm:mt-6 lg:mt-8'>
                {categories.map((category, index) => {
                    return (
                        <button 
                            key={index} 
                            className={`py-1 sm:py-2 px-4 sm:px-6 lg:px-8 rounded-full font-bold font-serif cursor-pointer text-xs sm:text-sm lg:text-lg transition-all duration-200 ${
                                active === category 
                                    ? 'bg-blue-600 text-white shadow-lg' 
                                    : 'bg-zinc-300 text-black hover:bg-zinc-400'
                            }`} 
                            onClick={() => setActive(category)}
                        >
                            {category}
                        </button>
                    );
                })}
            </div>

            {/* Products Grid */}
            <div className='grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mt-6 sm:mt-8 lg:mt-12'>
                {filteredproducts.length === 0 ? (
                    <div className='col-span-full flex flex-col items-center justify-center py-8 sm:py-12'>
                        <img 
                            src={product} 
                            alt="product not found" 
                            className='w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[500px] h-auto mx-auto rounded-lg'
                        />
                        <p className='text-lg sm:text-xl lg:text-2xl font-semibold text-gray-600 mt-4 text-center'>
                            No products found. Try a different search or category.
                        </p>
                    </div>
                ) : (
                    renderproducts
                )}
            </div>
        </section>
    );
}

export default Products;