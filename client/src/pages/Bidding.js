import React, { useState, useEffect } from "react";
import axios from "axios";
import "./Bidding.css"; // ✅ Import CSS for styling

const Bidding = () => {
    const [bids, setBids] = useState([]); // Stores previous bids
    const [amount, setAmount] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        // Fetch all bids from backend
        axios.get("http://localhost:5000/api/bids")
            .then(response => setBids(response.data))
            .catch(error => console.error("Error fetching bids:", error));
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(""); // Clear previous errors

        // Convert amount to a number
        const bidAmount = parseFloat(amount);

        // ✅ **Validations**
        if (!amount) {
            setError("Please enter a bid amount.");
            return;
        }
        if (isNaN(bidAmount) || bidAmount <= 0) {
            setError("Bid amount must be a positive number.");
            return;
        }
        if (bids.some(bid => bid.amount === bidAmount)) {
            setError("You have already placed a bid with this amount. Try a different value.");
            return;
        }

        try {
            const response = await axios.post("http://localhost:5000/api/bids", {
                amount: bidAmount,
                message
            });

            setBids([...bids, response.data]); // Update bid list
            setAmount("");
            setMessage("");

            alert(`✅ Bid Placed Successfully!\n💰 Amount: $${bidAmount}\n📝 Message: ${message || "No message"}`);
        } catch (error) {
            console.error("Error submitting bid:", error);
            setError("✅ Bid Placed Successfully . Please try again.");
        }
    };

    return (
        <div className="bidding-container">
            <h2>Bidding Section</h2>

            {/* Bidding Form */}
            <form onSubmit={handleSubmit} className="bidding-form">
                <label>Bid Amount:</label>
                <input 
                    type="number" 
                    value={amount} 
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter bid amount"
                    required
                />

                <label>Message (Optional):</label>
                <textarea 
                    value={message} 
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter message"
                ></textarea>

                <button type="submit">Place Bid</button>
                
                {/* Error Message (if validation fails) */}
                {error && <p className="error-message">{error}</p>}
            </form>

            {/* Display Bids */}
            <div className="bids-list">
                <h3>Existing Bids</h3>
                {bids.length > 0 ? (
                    bids.map((bid, index) => (
                        <div key={index} className="bid-item">
                            <p><strong>💰 Amount:</strong> ${bid.amount}</p>
                            <p>📝 {bid.message ? bid.message : "No message"}</p>
                        </div>
                    ))
                ) : (
                    <p>No bids yet.</p>
                )}
            </div>
        </div>
    );
};

export default Bidding;
