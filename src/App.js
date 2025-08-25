import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar'
import NewsList from './components/NewsList';

import CategoryButtons from './components/CategoryButtons';

import './App.css';

const API_KEY = process.env.REACT_APP_API_KEY;

function App() {
  const [articles, setArticles] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('');

  const fetchNews = async () => {
    setLoading(true);
    try {
      let url = '';

      if (searchQuery) {
        url = `https://newsapi.org/v2/everything?q=${searchQuery}&language=en&page=${page}&pageSize=20&apiKey=${API_KEY}`;
      } else if (category) {
        url = `https://newsapi.org/v2/top-headlines?country=in&category=${category}&page=${page}&pageSize=20&apiKey=${API_KEY}`;
      } else {
        url = `https://newsapi.org/v2/top-headlines?country=in&page=${page}&pageSize=20&apiKey=${API_KEY}`;
      }

      const res = await fetch(url);
      const data = await res.json();

      if (data.articles.length < 20) {
        setHasMore(false);
      }

      setArticles((prev) => [...prev, ...data.articles]);
    } catch (err) {
      console.error('Error fetching news:', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNews();
    // eslint-disable-next-line
  }, [page,searchQuery,category]);

  const handleSearch = (keyword) => {
    if (!keyword.trim()) return;
    setSearchQuery(keyword);
    setCategory('');
    setPage(1);
    setArticles([]);
    setHasMore(true);
  };

  const handleCategory = (cat) => {
    setCategory(cat);
    setSearchQuery('');
    setPage(1);
    setArticles([]);
    setHasMore(true);
  };

  const handleLoadMore = () => {
    if(!loading && hasMore){
      setPage((prev) => prev + 1);
    }
    
  };

  return (
    <div className="App">
     
      <Navbar onSearch={handleSearch} />
      <CategoryButtons onCategoryChange={handleCategory} />
      <NewsList articles={articles} />

      {hasMore && (
        <button onClick={handleLoadMore} disabled={loading} className="load-more-btn">
          {loading ? 'Loading...' : 'Load More'}
        </button>
      )}
    </div>
  );
}

export default App;
