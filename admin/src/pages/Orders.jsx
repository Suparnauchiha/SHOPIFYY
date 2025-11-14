import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { backendUrl, currency } from '../App';
import { toast } from 'react-toastify';
import { assets } from '../assets/assets';

const Orders = ({ token }) => {
  //for orders
  const [orders, setOrders] = useState([]);

  //to fetch all orders by users
  const fetchAllOrders = async () => {
    if (!token) return;

    try {
      //api call
      const response = await axios.post(
        backendUrl+'api/order/list',
        {},
        { headers: { token } }
      );
      if (response.data.success) {
        setOrders(response.data.orders.reverse());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong');
    }
  };

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(
        backendUrl+'api/order/status',
        { orderId, status: event.target.value },
        { headers: { token } }
      );
      //status been updated
      if (response.data.success) {
        toast.success('Order status updated');
        await fetchAllOrders();
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error)
      toast.error( error.response?.data?.message );
    }
  };

  
  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  return (
    <div>
      <h3>Order Page</h3>
      <div>
        {/* show all orders */}
        {orders.map((order, index) => (
          <div
            key={index}
            className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-gray-300 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-700"
          >
            <img className="w-12" src={assets.parcel_icon} alt="Parcel Icon" />
            <div>
              {/* item detailes + user info---- */}
              <div>
                {order.items.map((item, index) => {
                  
                    {/* if last item then show size,else , */}
                    if(index=== order.items.length -1){
                      return <p className='py-0.5' key={index}>{item.name} x {item.quantity} <span>{item.size}</span> </p>
                    }
                    else{
                      return <p className='py-0.5' key={index}>{item.name} x {item.quantity} <span>{item.size}</span>, </p>
                    }
                   
})}
              </div>
              {/* display user's name,street, etc.. */}
              <p className="mt-3 mb-2 font-medium">
                {order.address.firstName + ' ' + order.address.lastName}
              </p>
              <div>
                <p>{order.address.street + ','}</p>
                <p>
                  {order.address.city + ', ' + order.address.state + ', ' + order.address.country + ', ' + order.address.zipcode}
                </p>
              </div>
              <p>{order.address.phone}</p>
            </div>

            {/* rigth side */}
            <div>
              <p className="text-sm sm:text-[15px]">Items: {order.items.length}</p>
              <p className="mt-3">Method: {order.paymentMethod}</p>
              {/* payment done ornot? */}
              <p>Payment: {order.payment ? 'Done': 'Pending'}</p>
              <p>Date: {new Date(order.date).toLocaleDateString()}</p>
            </div>
            {/* order amount */}
            <p className="text-sm sm:text-[15px]">
              {currency}
              {order.amount}
            </p>

            {/* to change product sstatus */}
            <select
              onChange={(event) => statusHandler(event, order._id)}
              value={order.status}
              className="p-2 font-semibold"
            >
              <option value="Order Placed">Order Placed</option>
              <option value="Packing">Packing</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for delivery">Out for delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
