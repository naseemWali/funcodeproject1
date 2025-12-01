import React from "react";
import Navbar from "../Navbar/Navbar";
import Banner from "../Banner/Banner";
import Products from "../Products/Products";
import { useState,useEffect } from "react";
import Cart from "../Cart/Cart";
import Whishlist from "../Whishlist/whishlist";
import OrderSummary from "../OrderSummary/OrderSummary";
import SummaryPlan from "../SummaryPlan/SummaryPlan";
import Footer from "../Footer/Footer";
import AboutUs from "../AboutUs/AboutUs";

const Home = () => {
  
  const [scrolly, setScrolly] = useState(false);
  const [clicky,setClicky]=useState(null);
  const [filtery, setFiltery] = useState("");
  const [addy,setAddy]=useState([]);
  const [ordersummary, setOrderSummary]=useState(false)
  const [orderplace,setOrderPlace]=useState(false)
  const [wisy,setWisy]=useState([]);

  const subtotal=addy.reduce((acc, item)=> acc + item.Price * item.Quantity,0);
  const totalitems=addy.reduce((acc, item)=> acc + item.Quantity,0);
  const shippingamount= totalitems * 2;
  const totalamount=subtotal+ shippingamount;
   
  // whishlist fxn
  const addwhishlist = (product) => {
  const alreadyInWishlist = wisy.some(item => item.id === product.id);
  
  if (alreadyInWishlist) {
    // Remove from wishlist if already exists
    setWisy(wisy.filter(item => item.id !== product.id));
  } else {
    // Add to wishlist if not exists
    setWisy([...wisy, product]);
  }
}

      useEffect(() => {
      const changenavbar=() =>{
      setScrolly(window.scrollY>10);
      }  
      window.addEventListener("scroll",changenavbar)
        
      }, []);

     // wishlist and cart logic
  
    const clickable=(tab)=>{
    setClicky(prev => prev === tab ? null : tab) ;

    }
    const closewhishlist=()=>{
      setClicky(null)
    }

  const handlescroll = () => {
    const productsection = document.getElementById("productsection");
    if (productsection) {
      productsection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const addtocart = (product) => {
    const findproduct = addy.find((item) => item.id === product.id);
    
    if (findproduct) {
        // If product exists, increase quantity instead of alert
        setAddy(addy.map(item => 
            item.id === product.id 
                ? {...item, Quantity: item.Quantity + 1}  // Increase quantity
                : item
        ));
    } else {
        // If product doesn't exist, add new with quantity 1
        setAddy([...addy, {...product, Quantity: 1}]);
    }
}


  
   const removeFromCart=(product)=>{
    setAddy(addy.filter((item)=>item.id!==product.id))
   }
   

  const incrementquantity=(product)=>{
   setAddy(addy.map((item)=>{
    return item.id===product.id ? {...item, Quantity:item.Quantity+1 }:item
   }))
  }

   const decrementquantity=(product)=>{
   setAddy(addy.map((item) =>{
     return item.id===product.id &&  item.Quantity>1 ? {...item, Quantity:item.Quantity-1}:item
   }
   ))
  }

  const whishlistclear=()=>{
    setWisy([])
  }
  
   
  return (
    <div>
      <Navbar
        handlescroll={handlescroll}
        setFiltery={setFiltery}
        scrolly={scrolly}
        clickable={clickable}
        addy={addy}
        totalitems={totalitems}
        wisy={wisy}
      />
      <Banner />
      <AboutUs/>
      <Products filtery={filtery} addtocart={addtocart} addwhishlist={addwhishlist} wisy={wisy}/>
      <Cart clicky={clicky} closewhishlist={closewhishlist} addy={addy} incrementquantity={incrementquantity} decrementquantity={decrementquantity} addtocart={addtocart} removeFromCart={removeFromCart} subtotal={subtotal} totalitems={totalitems} shippingamount={shippingamount} totalamount={totalamount} setOrderSummary={setOrderSummary}/>
      <Whishlist clicky={clicky} closewhishlist={closewhishlist} wisy={wisy} addtocart={addtocart} whishlistclear={whishlistclear}/>
      {
ordersummary &&
      <OrderSummary addy={addy} subtotal={subtotal} shippingamount={shippingamount} totalamount={totalamount} setOrderPlace={setOrderPlace} setOrderSummary={setOrderSummary} setAddy={setAddy}/>
      }

      {
        orderplace&&
        <SummaryPlan setOrderPlace={setOrderPlace}/>
      }
      <Footer/>
    </div>
  );
};

export default Home;

