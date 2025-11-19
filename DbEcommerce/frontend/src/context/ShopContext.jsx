import { createContext, useEffect, useState } from "react";
import { products } from "../assets/frontend_assets/assets";
import { toast } from "react-toastify";
// eslint-disable-next-line react-refresh/only-export-components
export const ShopContext = createContext();

const ShopContextProvider = (props) => {
    const currency = 'Rs';
    const delivery_fee = 145;
    const [search, setSearch] = useState('')
    const [showSearch, setShowSearch] = useState(false)
    const [cartItems, setCartItems] = useState({})
    const [cartCount, setCartCount] = useState(0)

    const addToCart = async (itemId, size) => {
        if (!size) {
            toast.error("Plz select size")
            return
        }
        let cartData = structuredClone(cartItems);
        if (cartData[itemId]) {
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1;
            } else {
                cartData[itemId][size] = 1;
            }
        } else {
            cartData[itemId] = {}
            cartData[itemId][size] = 1;
        }
        setCartItems(cartData)
    }
    const getCartCount = () => {
        let totalCount = 0;
        for (const items in cartItems) {
            for (let item in cartItems[items]) {
                try {
                    if (cartItems[items][item]>0) {
                        totalCount+=cartItems[items][item];
                    }
                } catch (error) {
                    console.log(error);
                    
                }

            }
        }
        console.log(totalCount);
        setCartCount(totalCount);
         /*Another Approach*/
        // const count=Object.values(cartItems).reduce((total,sizes)=>{
        //     return total+Object.values(sizes).reduce((tempTotal,values)=>tempTotal+values,0)
        // },0)
        // setCartCount(count)
    }
    useEffect(() => {
        getCartCount()

    }, [cartItems])
    const value = {
        products, currency, delivery_fee, search, setSearch, showSearch, setShowSearch, cartItems, addToCart, cartCount
    }
    return (
        <ShopContext.Provider value={value} >
            {props.children}
        </ShopContext.Provider>
    );
}

export default ShopContextProvider;