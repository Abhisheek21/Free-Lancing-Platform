import React from "react";
import BiddingForm from "../components/BiddingForm";
import BidsList from "../components/BidsList";
import "./Sidebar.css";

const Sidebar = ({ projectId }) => {
    return (
        <div className="sidebar">
            <h3>Bidding Section</h3> {/* Sidebar Title */}
            
            {/* Bidding Form */}
            <BiddingForm projectId={projectId} />
            
            {/* Bids List */}
            <BidsList projectId={projectId} />
        </div>
    );
};

export default Sidebar;
