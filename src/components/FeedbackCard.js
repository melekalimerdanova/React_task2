import React from "react";
import "./FeedbackCard.css";

export default function FeedbackCard({ data }) {
  return (
    <div className="feedback-card">
      <h3 className="feedback-author">{data.username}</h3>
      <span className="feedback-text">{data.comment}</span>
    </div>
  );
}