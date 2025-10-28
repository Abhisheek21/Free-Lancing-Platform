import React, { useState, useEffect } from "react";
import axios from "axios";

const BiddingComponent = ({ projectId }) => {
    const [bids, setBids] = useState([]);
    const [bidAmount, setBidAmount] = useState("");
    const [message, setMessage] = useState("");

    // Fetch Bids for the Project
    useEffect(() => {
        const fetchBids = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/bids?projectId=${projectId}`);
                setBids(response.data);
            } catch (error) {
                console.error("Error fetching bids:", error);
            }
        };

        fetchBids();
    }, [projectId]);

    // Submit a New Bid
    const handleBidSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post(`http://localhost:5000/api/bids`, {
                projectId,
                bidAmount,
            });

            // Update bid list after successful bid
            setBids([...bids, response.data]);
            setMessage("Bid placed successfully!");
            setBidAmount("");
        } catch (error) {
            console.error("Error placing bid:", error);
            setMessage("Error placing bid. Try again.");
        }
    };

    return (
        <div>
            <h3>Place Your Bid</h3>
            <form onSubmit={handleBidSubmit}>
                <input
                    type="number"
                    placeholder="Enter bid amount"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    required
                />
                <button type="submit">Submit Bid</button>
            </form>
            {message && <p>{message}</p>}

            <h3>Bid List</h3>
            {bids.length > 0 ? (
                <ul>
                    {bids.map((bid, index) => (
                        <li key={index}>
                            <strong>Amount:</strong> ${bid.bidAmount} | <strong>Bidder:</strong> {bid.bidderName}
                        </li>
                    ))}
                </ul>
            ) : (
                <p>No bids yet. Be the first to bid!</p>
            )}
        </div>
    );
};

export default BiddingComponent;
