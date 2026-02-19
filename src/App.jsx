import React, { useState } from "react";
import AddOrder from "./components/AddOrder";
import OrderList from "./components/OrderList";
import FilterAssign from "./components/FilterAssign";

export default function App() {
    const [orders, setOrders] = useState([]);
    const [output, setOutput] = useState("");

    const addOrder = (order) => {
        setOrders((prev) => [...prev, order]);
    };

    const assignDelivery = (maxDistance) => {
        const eligibleOrders = orders
            .filter((order) => !order.isPaid && order.deliveryDistance <= maxDistance)
            .sort((a, b) => a.deliveryDistance - b.deliveryDistance);

        if (eligibleOrders.length === 0) {
            setOutput("No order available");
            return;
        }

        const assignedOrder = eligibleOrders[0];

        setOrders((prev) =>
            prev.map((order) =>
                order.orderId === assignedOrder.orderId
                    ? { ...order, isPaid: true }
                    : order
            )
        );

        setOutput(
            `Assigned Order ID: ${assignedOrder.orderId} (Distance: ${assignedOrder.deliveryDistance} km)`
        );
    };

    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
            <h2>Online Food Delivery Order Manager</h2>

            <AddOrder addOrder={addOrder} />
            <FilterAssign orders={orders} assignDelivery={assignDelivery} />
            <OrderList orders={orders} />

            <div style={{ marginTop: "20px", padding: "10px", background: "#f2f2f2" }}>
                <strong>Output Panel:</strong>
                <p>{output}</p>
            </div>
        </div>
    );
}
