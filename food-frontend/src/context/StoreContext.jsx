import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { getFoodList } from "../service/foodService";
import { API_URL } from "../utils/constants";

export const StoreContext = createContext(null);

export const StoreContexProvider = (props) => {
  const [foodList, setFoodList] = useState([]);
  const [cartList, setCartList] = useState([]);
  const [quantity, setQuantity] = useState({});
  const [token, setToken] = useState("");

  const increaseQty = async (foodId) => {
    setQuantity((prev) => ({ ...prev, [foodId]: (prev[foodId] || 0) + 1 }));

    const response = await axios.patch(
      `${API_URL}/api/cart/increment/${foodId}`,
      null,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
  };

  const decreaseQty = async (foodId) => {
    setQuantity((prev) => ({
      ...prev,
      [foodId]: prev[foodId] > 0 ? prev[foodId] - 1 : 0,
    }));
    const response = await axios.patch(
      `${API_URL}/api/cart/decrement/${foodId}`,
      null,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
  };

  const removeFromCart = async (foodId) => {
    // setQuantity((prevQuantity) => {
    //     const updatedQuantity = {...prevQuantity}
    //     delete updatedQuantity[foodId];
    //     return updatedQuantity
    // } )
    await axios.delete(`${API_URL}/api/cart/remove/${foodId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    fetchCartList();
  };

  const clearCart = async () => {
    await axios.delete(`${API_URL}/api/cart/clear`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    fetchCartList();
  };

  const fetchFoodList = async () => {
    const data = await getFoodList();
    setFoodList(data);
  };

  const fetchCartList = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/cart`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      const cartData = response.data; // { userId, items }
      setCartList(foodList); // or fetch foods separately

      // ✅ set quantity state from backend items
      setQuantity(cartData.items || {});
    } catch (error) {
      // ✅ If cart is empty, reset state instead of logging error
      if (error.response && error.response.status === 403) {
        setQuantity({});
        setCartList([]);
        return;
      }
      console.error("Failed to fetch cart:", error);
    }
  };

  const contextValue = {
    foodList,
    increaseQty,
    decreaseQty,
    quantity,
    removeFromCart,
    token,
    setToken,
    fetchCartList,
    clearCart,
  };
  useEffect(() => {
    fetchFoodList();
    if (localStorage.getItem("token")) {
      setToken(localStorage.getItem("token"));
      fetchCartList(); // ✅ load cart from backend on page reload
    }
  }, []);
  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};
