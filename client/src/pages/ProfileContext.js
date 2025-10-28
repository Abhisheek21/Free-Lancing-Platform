import React, { useState, useEffect } from "react";
import axios from "axios"; // Ensure axios is installed
import "./ProjectDetails.css";

const ProjectDetails = () => {
  const [bids, setBids] = useState([]);
  const [bidAmount, setBidAmount] = useState("");
  const [highestBid, setHighestBid] = useState(0);

  // Fetch bids from local storage (simulate backend)
  useEffect(() => {
    const savedBids = JSON.parse(localStorage.getItem("bids")) || [];
    setBids(savedBids);
    if (savedBids.length > 0) {
      const maxBid = Math.max(...savedBids.map(bid => bid.amount));
      setHighestBid(maxBid);
    }
  }, []);

  // Handle bid submission
  const handleBidSubmit = (e) => {
    e.preventDefault();

    if (!bidAmount || isNaN(bidAmount) || bidAmount <= 0) {
      alert("Enter a valid bid amount!");
      return;
    }

    const newBid = {
      id: bids.length + 1,
      amount: parseFloat(bidAmount),
      bidder: "User" + (bids.length + 1),
    };

    const updatedBids = [...bids, newBid];
    setBids(updatedBids);
    setHighestBid(Math.max(...updatedBids.map(bid => bid.amount)));

    // Save to local storage (simulate backend)
    localStorage.setItem("bids", JSON.stringify(updatedBids));

    alert("Bid placed successfully!");
    setBidAmount(""); // Clear input
  };

  return (
    <div className="project-details">
      <h2>Project Details</h2>
      <p><strong>Project:</strong> UI/UX Design for a Website</p>
      <p><strong>Client:</strong> Tech Corp</p>
      <p><strong>Budget:</strong> $500 - $2000</p>
      <p><strong>Highest Bid:</strong> ${highestBid}</p>

      {/* Bid Form */}
      <form onSubmit={handleBidSubmit} className="bid-form">
        <input 
          type="number"
          placeholder="Enter your bid ($)"
          value={bidAmount}
          onChange={(e) => setBidAmount(e.target.value)}
        />
        <button type="submit">Place Bid</button>
      </form>

      {/* Bid List */}
      <h3>All Bids:</h3>
      <ul className="bid-list">
        {bids.length > 0 ? (
          bids.map((bid) => (
            <li key={bid.id}><strong>{bid.bidder}</strong>: ${bid.amount}</li>
          ))
        ) : (
          <p>No bids yet. Be the first to bid!</p>
        )}
      </ul>
    </div>
  );
};

export default ProjectDetails;
