export const calculateCartTotals = (cartItems, quantity, foodList) =>{
   
      const subTotal = cartItems.reduce(
        (acc, food) => acc + food.price * quantity[food.id],
        0
      );
      const Shipping = subTotal === 0 ? 0 : 10;
      const tax = subTotal * 0.1;
      const total = subTotal + Shipping + tax;

      return {subTotal, tax, Shipping, total}
}