import React, { useContext, useState } from "react";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
import { calculateCartTotals } from "../../utils/cartUtils";
import { toast } from "react-toastify";
import axios from "axios";
import { RAZORPAY_KEY, API_URL } from "../../utils/constants";
import {  useNavigate } from "react-router-dom";

const PlaceOrder = () => {
  const { foodList, quantity, setQuantity, token, clearCart } = useContext(StoreContext);

  const navigate = useNavigate()

  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    address: "",
    state: "",
    city: "",
    zip: "",
  });

  const onChangeHandler = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setData((data) => ({ ...data, [name]: value }));
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    const orderData = {
      userAddress: `${data.firstName} ${data.lastName}, ${data.address}, ${data.city}, ${data.state}, ${data.zip}`,
      phoneNumber: data.phoneNumber,
      email: data.email,
      orderedItem: cartItems.map((item) => ({
        foodId: item.id,
        quantity: quantity[item.id],
        price: item.price * quantity[item.id],
        category: item.category,
        imgUrl: item.imageUrl,
        description: item.description,
        name: item.name,
      })),
      amount: total.toFixed(2),
      orderStatus: "preparing",
    };

    try {
      const response = await axios.post(
        `${API_URL}/api/orders/create`,
        orderData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.status === 201 && response.data.razorpayOrderId) {
        //initiate payment
        initiateRazorpayPayment(response.data);
      } else {
        toast.error("unable to place order please try again");
      }
    } catch (error) {
      toast.error("Unable to place order please try again");
    }
  };

  const initiateRazorpayPayment = (order) => {
    const options = {
      key: RAZORPAY_KEY,
      amount: order.amount,
      currency: "INR",
      name: "Food Wala",
      description: "Food order payment",
      order_id: order.razorpayOrderId,
      handler: async function (razorpayResponse) {
        await verifyPayment(razorpayResponse);
      },
      prefill: {
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        contact: data.phoneNumber,
      },
      theme: { color: "#3399cc" },
      modal: {
        ondismiss: async function () {
          toast.error("Payment cancelled");
          await deleteOrder(order.id);
        },
      },
    };
    const razorpay = new window.Razorpay(options);
    razorpay.open();
  };

  const verifyPayment = async (razorpayResponse) => {
    const paymentData = {
      razorpay_payment_id: razorpayResponse.razorpay_payment_id,
      razorpay_order_id: razorpayResponse.razorpay_order_id,
      razorpay_signature: razorpayResponse.razorpay_signature,
    };
    try {
      const response = await axios.post(
        `${API_URL}/api/orders/verify`,
        paymentData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.status === 200) {
        toast.success("Payment successful");
        await clearCart();
        navigate("/");
      } else {
        toast.error("payment failed please try again");
        navigate("/");
      }
    } catch (error) {
      toast.error("Payment failed please try again");
    }
  };

  const deleteOrder = async (orderId) => {
    try {
      await axios.delete(`${API_URL}/api/orders/${orderId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
    } catch (error) {
      toast.error("unable to remove order")
    }
  }

  const cartItems = foodList.filter((food) => quantity[food.id] > 0);

  const { subTotal, total, tax, Shipping } = calculateCartTotals(
    cartItems,
    quantity
  );

  return (
    <div className="container">
      <div className="text-center">
        <img
          className="d-block mx-auto"
          src={assets.logo}
          alt=""
          width="72"
          height="72"
        />
      </div>

      <div className="row g-5">
        <div className="col-md-5 col-lg-4 order-md-last">
          <h4 className="d-flex justify-content-between align-items-center mb-3">
            <span className="text-primary">Your cart</span>
            <span className="badge bg-primary rounded-pill">
              {cartItems.length}
            </span>
          </h4>
          <ul className="list-group mb-3">
            {cartItems.map((item) => (
              <li className="list-group-item d-flex justify-content-between lh-sm">
                <div>
                  <h6 className="my-0">{item.name}</h6>
                  <small className="text-body-secondary">
                    Qty: {quantity[item.id]}
                  </small>
                </div>
                <span className="text-body-secondary">
                  &#8377;{item.price * quantity[item.id]}
                </span>
              </li>
            ))}
            <li className="list-group-item d-flex justify-content-between lh-sm">
              <div>
                <span>Shipping</span>
              </div>
              <span className="text-body-secondary">
                {subTotal === 0 ? 0 : Shipping}
              </span>
            </li>
            <li className="list-group-item d-flex justify-content-between lh-sm">
              <div>
                <span>Tax(10%)</span>
              </div>
              <span className="text-body-secondary">{tax}</span>
            </li>

            <li className="list-group-item d-flex justify-content-between">
              <span>Total (INR)</span>
              <strong>&#8377;{total.toFixed(2)}</strong>
            </li>
          </ul>
        </div>

        <div className="col-md-7 col-lg-8">
          <h4 className="mb-3">Billing address</h4>
          <form className="needs-validation" onSubmit={onSubmitHandler}>
            <div className="row g-3">
              <div className="col-sm-6">
                <label htmlFor="firstName" className="form-label">
                  First name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="firstName"
                  placeholder=""
                  required
                  name="firstName"
                  onChange={onChangeHandler}
                  value={data.firstName}
                />
              </div>

              <div className="col-sm-6">
                <label htmlFor="lastName" className="form-label">
                  Last name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="lastName"
                  placeholder=""
                  required
                  name="lastName"
                  onChange={onChangeHandler}
                  value={data.lastName}
                />
              </div>

              <div className="col-12">
                <label htmlFor="Email" className="form-label">
                  Email
                </label>
                <div className="input-group has-validation">
                  <span className="input-group-text">@</span>
                  <input
                    type="email"
                    className="form-control"
                    id="email"
                    placeholder="Email"
                    required
                    name="email"
                    onChange={onChangeHandler}
                    value={data.email}
                  />
                </div>
              </div>

              <div className="col-12">
                <label htmlFor="phone" className="form-label">
                  Phone no.
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="phone"
                  placeholder="9564253152"
                  required
                  name="phoneNumber"
                  onChange={onChangeHandler}
                  value={data.phoneNumber}
                />
              </div>

              <div className="col-12">
                <label htmlFor="address" className="form-label">
                  Address
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="address"
                  placeholder="1234 Main St"
                  required
                  name="address"
                  onChange={onChangeHandler}
                  value={data.address}
                />
              </div>

              <div className="col-md-5">
                <label htmlFor="state" className="form-label">
                  State
                </label>
                <select
                  className="form-select"
                  id="state"
                  required
                  name="state"
                  onChange={onChangeHandler}
                  value={data.state}
                >
                  <option value="">Choose...</option>
                  <option>Maharashtra</option>
                </select>
              </div>

              <div className="col-md-4">
                <label htmlFor="city" className="form-label">
                  City
                </label>
                <select
                  className="form-select"
                  id="city"
                  required
                  name="city"
                  onChange={onChangeHandler}
                  value={data.city}
                >
                  <option value="">Choose...</option>
                  <option>Mumbai</option>
                </select>
              </div>

              <div className="col-md-3">
                <label htmlFor="zip" className="form-label">
                  Zip
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="zip"
                  placeholder=""
                  required
                  name="zip"
                  onChange={onChangeHandler}
                  value={data.zip}
                />
              </div>
            </div>

            <hr className="my-4" />

            <button
              className="w-100 btn btn-primary btn-lg"
              type="submit"
              disabled={cartItems.length === 0}
            >
              Continue to checkout
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PlaceOrder;
