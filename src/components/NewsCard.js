import React from 'react';

function NewsCard({ article }) {
  const { title, description, url, urlToImage, source } = article;

  return (
    <div className="news-card">
      <img src={urlToImage} alt={title} />
      <h3>{title}</h3>
      <p>{description}</p>
      <p><strong>Source:</strong> {source.name}</p>
      <a href={url} target="_blank" rel="noopener noreferrer">
        Read More →
      </a>
    </div>
  );
}

export default NewsCard;
