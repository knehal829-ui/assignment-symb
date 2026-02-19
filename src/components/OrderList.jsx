import React from "react";

export default function OrderList({ orders }) {
    return (
        <div>
            <h3>All Orders</h3>
            {orders.length === 0 ? (
                <p>No orders added</p>
            ) : (
                <table border="1" cellPadding="5">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Restaurant</th>
                            <th>Items</th>
                            <th>Paid</th>
                            <th>Distance</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map((order) => (
                            <tr key={order.orderId}>
                                <td>{order.orderId}</td>
                                <td>{order.restaurantName}</td>
                                <td>{order.itemCount}</td>
                                <td>{order.isPaid ? "Yes" : "No"}</td>
                                <td>{order.deliveryDistance} km</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
