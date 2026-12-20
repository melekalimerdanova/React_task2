import React from "react";
import "./FeedbackList.css";
import FeedbackCard from "./FeedbackCard";

export default function FeedbackList({ items }) {
  return (
    <section className="feedback-wrapper">
      <h1 className="feedback-heading">Feedbacks ({items.length})</h1>

      <div className="feedback-grid">
        {items.length === 0 ? (
          <h3>No feedbacks yet</h3>
        ) : (
          items.map((fb) => {
            return <FeedbackCard key={fb.id} data={fb} />;
          })
        )}
      </div>
    </section>
  );
}