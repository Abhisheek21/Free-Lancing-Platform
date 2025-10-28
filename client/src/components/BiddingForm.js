import React, { useState } from "react";
import axios from "axios";
import "./BiddingForm.css"; // Add styling

const BiddingForm = ({ projectId, onNewBid }) => {
    const [amount, setAmount] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!amount) {
            alert("Bid amount is required.");
            return;
        }

        const newBid = { amount, message, projectId };
        try {
            const response = await axios.post("http://localhost:5000/api/bids", newBid);
            onNewBid(response.data);
            setAmount("");
            setMessage("");
        } catch (err) {
            console.error("Error submitting bid:", err);
            alert("Failed to place bid.");
        }
    };

    return (
        <div className="bidding-form">
            <h3>Place a Bid</h3>
            <form onSubmit={handleSubmit}>
                <input
                    type="number"
                    placeholder="Enter bid amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                />
                <textarea
                    placeholder="Message (optional)"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                />
                <button type="submit">Submit Bid</button>
            </form>
        </div>
    );
};

export default BiddingForm;
