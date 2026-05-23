import React from 'react';
import './StaticPage.css';

const blogPosts = [
  {
    title: 'Why Reading 20 Pages a Day Changes Your Life',
    date: 'July 20, 2025',
    author: 'Jane Doe',
    excerpt: 'Discover the science-backed benefits of developing a consistent reading habit. From reducing stress to boosting intelligence, the effects are profound. Learn how just 20 pages a day can transform your mind and your life.',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80',
    link: '#read-more-1',
  },
  {
    title: 'The Top 5 Fiction Debuts of the Year',
    date: 'July 15, 2025',
    author: 'John Smith',
    excerpt: 'This year has been incredible for new voices in fiction. We break down the top five debut novels that you absolutely cannot miss, with insights into what makes each one special.',
    image: 'https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80',
    link: '#read-more-2',
  },
  {
    title: 'How to Build Your Home Library on a Budget',
    date: 'July 10, 2025',
    author: 'Emily Carter',
    excerpt: 'Dreaming of a cozy reading nook? We share practical tips for building a beautiful home library without breaking the bank, from thrift shopping to creative shelving.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80',
    link: '#read-more-3',
  },
];

const BlogsPage = () => {
  return (
    <div className="static-page">
      <h2>From Our Blog</h2>
      <div className="blog-list">
        {blogPosts.map((post, idx) => (
          <div className="blog-post" key={idx}>
            <img src={post.image} alt={post.title} className="blog-image" />
            <div className="blog-content">
              <h3>{post.title}</h3>
              <p className="post-meta">{`Posted on ${post.date} by ${post.author}`}</p>
              <p>{post.excerpt}</p>
              <a href={post.link} className="read-more">Read More</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogsPage;