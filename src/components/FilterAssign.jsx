import React, { useState } from "react";

export default function FilterAssign({ orders, assignDelivery }) {
    const [statusFilter, setStatusFilter] = useState("all");
    const [maxDistance, setMaxDistance] = useState("");

    const filteredOrders = orders.filter((order) => {
        if (statusFilter === "paid") return order.isPaid;
        if (statusFilter === "unpaid") return !order.isPaid;
        return true;
    });

    return (
        <div>
            <h3>Filter & Assign</h3>

            <label>Status: </label>
            <select onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">All</option>
                <option value="paid">Paid</option>
                <option value="unpaid">Unpaid</option>
            </select>

            <input
                type="number"
                placeholder="Max Distance (KM)"
                value={maxDistance}
                onChange={(e) => setMaxDistance(e.target.value)}
            />

            <button onClick={() => assignDelivery(Number(maxDistance))}>
                Assign Delivery
            </button>

            <h4>Filtered Orders</h4>
            {filteredOrders.map((order) => (
                <p key={order.orderId}>
                    {order.orderId} - {order.restaurantName} - {order.deliveryDistance} km
                </p>
            ))}
        </div>
    );
}
