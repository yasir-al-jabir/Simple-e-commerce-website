import React from 'react';
import './StaticPage.css';

const ReviewsPage = () => {
  return (
    <div className="static-page">
      <h2>What Our Readers Say 💬</h2>
      <div className="review-list">
        <div className="review-card">
          <img className="reviewer-img" src="https://randomuser.me/api/portraits/men/32.jpg" alt="Alex Johnson" />
          <div className="review-content">
            <div className="review-header">
              <span className="reviewer-name">Alex Johnson</span>
              <span className="review-rating">★★★★★</span>
            </div>
            <p className="review-text">
              An amazing selection and incredibly fast shipping! Bookish is my go-to for all my reading needs. The user interface is so clean and easy to use.
            </p>
          </div>
        </div>
        <div className="review-card">
          <img className="reviewer-img" src="https://randomuser.me/api/portraits/women/44.jpg" alt="Maria Garcia" />
          <div className="review-content">
            <div className="review-header">
              <span className="reviewer-name">Maria Garcia</span>
              <span className="review-rating">★★★★☆</span>
            </div>
            <p className="review-text">
              I discovered so many new authors through their recommendation system. It's like they know exactly what I want to read next. Highly recommended!
            </p>
          </div>
        </div>
        <div className="review-card">
          <img className="reviewer-img" src="https://randomuser.me/api/portraits/men/85.jpg" alt="Samuel Lee" />
          <div className="review-content">
            <div className="review-header">
              <span className="reviewer-name">Samuel Lee</span>
              <span className="review-rating">★★★★★</span>
            </div>
            <p className="review-text">
              Bookish has the best customer service! They helped me find a rare book for my research and shipped it quickly. I’ll definitely shop here again.
            </p>
          </div>
        </div>
        <div className="review-card">
          <img className="reviewer-img" src="https://randomuser.me/api/portraits/women/68.jpg" alt="Priya Patel" />
          <div className="review-content">
            <div className="review-header">
              <span className="reviewer-name">Priya Patel</span>
              <span className="review-rating">★★★★★</span>
            </div>
            <p className="review-text">
              I love the variety of genres and the recommendations. The website is easy to navigate and the delivery is always on time. Highly satisfied!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewsPage;