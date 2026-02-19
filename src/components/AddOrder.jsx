import React, { useState } from "react";

export default function AddOrder({ addOrder }) {
    const [formData, setFormData] = useState({
        orderId: "",
        restaurantName: "",
        itemCount: "",
        isPaid: false,
        deliveryDistance: "",
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.orderId || !formData.restaurantName || formData.itemCount <= 0 || formData.deliveryDistance < 0) {
            alert("Invalid input values");
            return;
        }

        addOrder({
            ...formData,
            itemCount: Number(formData.itemCount),
            deliveryDistance: Number(formData.deliveryDistance),
        });

        setFormData({
            orderId: "",
            restaurantName: "",
            itemCount: "",
            isPaid: false,
            deliveryDistance: "",
        });
    };

    return (
        <div>
            <h3>Add Order</h3>
            <form onSubmit={handleSubmit}>
                <input name="orderId" placeholder="Order ID" value={formData.orderId} onChange={handleChange} />
                <input name="restaurantName" placeholder="Restaurant Name" value={formData.restaurantName} onChange={handleChange} />
                <input name="itemCount" type="number" placeholder="Item Count" value={formData.itemCount} onChange={handleChange} />
                <input name="deliveryDistance" type="number" placeholder="Distance (KM)" value={formData.deliveryDistance} onChange={handleChange} />
                <label>
                    Paid:
                    <input type="checkbox" name="isPaid" checked={formData.isPaid} onChange={handleChange} />
                </label>
                <button type="submit">Add</button>
            </form>
        </div>
    );
}
