"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Types for blog article data
interface BlogArticle {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  imageUrl: string;
  date: string;
  readTime: string;
  category: string;
  isFeatured: boolean;
}

// Helper function to format date (Feb 19, 2026)
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

// Sample blog data - replace with your actual data source
const getBlogArticles = (): BlogArticle[] => {
  return [
    {
      id: 1,
      title: "Buffalo Hair Export and Import: Complete Global Trade Guide for Buyers and Suppliers",
      slug: "buffalo-hair-export-and-import-complete-global-trade-guide-for-buyers-and-suppliers",
      excerpt: "Introduction to Buffalo Hair Trade\nBuffalo hair is a valuable natural raw material widely used across industries such as brush manufacturing. textile...",
      imageUrl: "https://alnabiexports.com/admin/Assets/uploaded-img/1771489590_Feature image.jpg",
      date: "2026-02-19",
      readTime: "4 min read",
      category: "Blog",
      isFeatured: true,
    },
    {
      id: 2,
      title: "Premium Bully Sticks Wholesale Import Guide: USA & UK (2026)",
      slug: "premium-bully-sticks-wholesale-import-guide-usa-uk-2026",
      excerpt: "The Complete Guide to Importing Premium Bully Sticks from India to USA and UK Markets\nThe natural dog treat market is experiencing unprecedented grow...",
      imageUrl: "https://alnabiexports.com/admin/Assets/uploaded-img/1770112172_Bullysticks.jpg",
      date: "2026-02-03",
      readTime: "10 min read",
      category: "Blog",
      isFeatured: false,
    },
    {
      id: 3,
      title: "Navigating the Booming Southeast Asian Market: A B2B Guide to Dog Food Export Success",
      slug: "exporting-dog-food-southeast-asia-b2b-guide",
      excerpt: "The global pet food industry is experiencing unprecedented growth, and nowhere is this more evident than in Southeast Asia. For B2B players &ndash; in...",
      imageUrl: "https://pub-6bbef35fdb954ae5adb766f71728a4b6.r2.dev/blog-image-mi2mvxh0znoudg.png",
      date: "2025-11-17",
      readTime: "9 min read",
      category: "Blog",
      isFeatured: false,
    },
    {
      id: 4,
      title: "Guide: How to start the Dog food white labelling Business",
      slug: "guide-how-to-start-the-dog-food-white-labelling-business",
      excerpt: "How to Start the Dog Food White Labelling Business\nIntroduction\nBefore we go into the details of how to start the dog food white labelling business,...",
      imageUrl: "https://alnabiexports.com/admin/Assets/uploaded-img/1763278343_blog post.jpg",
      date: "2025-11-16",
      readTime: "4 min read",
      category: "Blog",
      isFeatured: false,
    },
    {
      id: 5,
      title: "Paws Across Borders: A B2B Guide to Successfully Exporting Dog Food to Southeast Asia",
      slug: "dog-food-export-southeast-asia-b2b-guide",
      excerpt: "Introduction: Unlocking the Lucrative Southeast Asian Dog Food Market\nThe global pet food industry is experiencing unprecedented growth, and nowhere ...",
      imageUrl: "https://pub-6bbef35fdb954ae5adb766f71728a4b6.r2.dev/blog-image-mhx5btcje0jsvd.png",
      date: "2025-11-13",
      readTime: "10 min read",
      category: "Blog",
      isFeatured: false,
    },
  ];
};

const Blogs: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [articles, setArticles] = useState<BlogArticle[]>([]);
  const [filteredArticles, setFilteredArticles] = useState<BlogArticle[]>([]);

  useEffect(() => {
    // Fetch articles (replace with API call if needed)
    const fetchedArticles = getBlogArticles();
    setArticles(fetchedArticles);
    setFilteredArticles(fetchedArticles);
  }, []);

  useEffect(() => {
    const filtered = articles.filter(article =>
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredArticles(filtered);
  }, [searchTerm, articles]);

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  }, []);

  const toggleView = (mode: 'grid' | 'list') => {
    setViewMode(mode);
  };

  return (
    <section className="blog-section blog-listing">
      {/* Search and View Controls */}
      <div className="blog-controls mt-5">
        <div className="search-box">
          <input
            type="text"
            id="searchInput"
            placeholder="Search articles..."
            value={searchTerm}
            onChange={handleSearch}
          />
          <span className="search-icon">
            <i className="fas fa-search"></i>
          </span>
        </div>
        <div className="view-toggle">
          <button
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => toggleView('grid')}
            data-view="grid"
          >
            <i className="fas fa-th"></i> Grid
          </button>
          <button
            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => toggleView('list')}
            data-view="list"
          >
            <i className="fas fa-list"></i> List
          </button>
        </div>
      </div>

      {/* Articles Grid/List Container */}
      <div className={`articles-${viewMode}`} id="articlesGrid">
        {filteredArticles.map((article, index) => (
          <article
            key={article.id}
            className={`article-card ${article.isFeatured ? 'featured-article' : ''}`}
            onClick={() => window.location.href = `/blog/${article.slug}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {article.isFeatured && (
              <span className="featured-badge">
                <i className="fas fa-star"></i> Featured
              </span>
            )}

            <div className="article-image-container">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="article-image"
              />
              <div className="image-overlay">
                <span className="overlay-badge">Read Article</span>
              </div>
            </div>

            <div className="article-content">
              <div className="article-meta">
                <span className="article-category">{article.category}</span>
                <span className="meta-item">
                  <i className="far fa-calendar"></i> {formatDate(article.date)}
                </span>
                <span className="meta-item">
                  <i className="far fa-clock"></i> {article.readTime}
                </span>
              </div>

              <h3>{article.title}</h3>

              <p className="article-excerpt">{article.excerpt}</p>

              <div className="article-footer">
                <div className="author-info">
                  <div className="author-avatar">AD</div>
                  <span className="author-name">Admin</span>
                </div>
                <a
                  href={`/blog/${article.slug}`}
                  className="read-more"
                  onClick={(e) => e.stopPropagation()}
                >
                  Read More
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <style jsx>{`
        .blog-section {
          padding: 2rem 1rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        /* Controls */
        .blog-controls {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .search-box {
          position: relative;
          flex: 1;
          max-width: 300px;
        }

        .search-box input {
          width: 100%;
          padding: 0.75rem 1rem 0.75rem 2.5rem;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          font-size: 0.9rem;
          transition: all 0.3s ease;
        }

        .search-box input:focus {
          outline: none;
          border-color: #d4a373;
          box-shadow: 0 0 0 2px rgba(212, 163, 115, 0.2);
        }

        .search-icon {
          position: absolute;
          left: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          color: #999;
        }

        .view-toggle {
          display: flex;
          gap: 0.5rem;
        }

        .view-btn {
          padding: 0.5rem 1rem;
          border: 1px solid #e0e0e0;
          background: white;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 0.9rem;
        }

        .view-btn.active {
          background: #d4a373;
          border-color: #d4a373;
          color: white;
        }

        /* Grid Layout */
        .articles-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
        }

        /* List Layout */
        .articles-list {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .articles-list .article-card {
          display: flex;
          flex-direction: row;
          gap: 1.5rem;
        }

        .articles-list .article-image-container {
          flex: 0 0 250px;
          height: 200px;
        }

        .articles-list .article-content {
          flex: 1;
        }

        @media (max-width: 768px) {
          .articles-list .article-card {
            flex-direction: column;
          }
          .articles-list .article-image-container {
            flex: 0 0 auto;
            width: 100%;
          }
        }

        /* Article Card */
        .article-card {
          background: white;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          cursor: pointer;
          position: relative;
          animation: fadeInUp 0.5s ease forwards;
          opacity: 0;
        }

        .article-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.12);
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .featured-badge {
          position: absolute;
          top: 1rem;
          left: 1rem;
          background: #d4a373;
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          z-index: 2;
        }

        .article-image-container {
          position: relative;
          overflow: hidden;
          aspect-ratio: 16 / 9;
        }

        .article-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .article-card:hover .article-image {
          transform: scale(1.05);
        }

        .image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .article-card:hover .image-overlay {
          opacity: 1;
        }

        .overlay-badge {
          background: #d4a373;
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 30px;
          font-size: 0.9rem;
          font-weight: 500;
        }

        .article-content {
          padding: 1.5rem;
        }

        .article-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.75rem;
          font-size: 0.8rem;
          color: #666;
        }

        .article-category {
          background: #f5ebe0;
          color: #d4a373;
          padding: 0.2rem 0.6rem;
          border-radius: 20px;
          font-weight: 500;
        }

        .meta-item i {
          margin-right: 0.25rem;
        }

        .article-content h3 {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
          line-height: 1.4;
          color: #2c3e50;
        }

        .article-excerpt {
          color: #666;
          line-height: 1.6;
          margin-bottom: 1rem;
          font-size: 0.9rem;
        }

        .article-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 1px solid #eee;
        }

        .author-info {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .author-avatar {
          width: 32px;
          height: 32px;
          background: #d4a373;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 0.8rem;
        }

        .author-name {
          font-size: 0.85rem;
          color: #555;
        }

        .read-more {
          color: #d4a373;
          text-decoration: none;
          font-weight: 500;
          font-size: 0.85rem;
          transition: color 0.3s ease;
        }

        .read-more:hover {
          color: #b8865a;
        }

        @media (max-width: 768px) {
          .blog-controls {
            flex-direction: column;
            align-items: stretch;
          }
          .search-box {
            max-width: none;
          }
          .articles-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Blogs;