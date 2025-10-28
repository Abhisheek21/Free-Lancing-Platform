import React from "react";

const BidsList = ({ bids }) => {
    return (
        <div>
            <h3>Bids</h3>
            {bids.length === 0 ? (
                <p>No bids yet.</p>
            ) : (
                <ul>
                    {bids.map((bid, index) => (
                        <li key={index}>
                            <strong>${bid.amount}</strong> - {bid.message || "No message"}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default BidsList;
