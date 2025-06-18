import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./StockNewsComponent.css";
import Navbar from "../../Navbar/Navbar";
import FooterForAllPage from "../../FooterForAllPage/FooterForAllPage";
import { API_BASE_URL } from "../../config";
import Meta from "../../Meta";

const StockNewsComponent = () => {
  const location = useLocation();
  const [newsArticles, setNewsArticles] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const articlesPerPage = 3;

  const getNews = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/news`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to fetch News");
      }

      const result = await response.json();
      setNewsArticles(result);
    } catch (error) {
      console.error("Error fetching News:", error);
    }
  };

  useEffect(() => {
    getNews();
  }, []);

  // Pagination logic
  const indexOfLastArticle = currentPage * articlesPerPage;
  const indexOfFirstArticle = indexOfLastArticle - articlesPerPage;
  const currentArticles = newsArticles.slice(indexOfFirstArticle, indexOfLastArticle);
  const totalPages = Math.ceil(newsArticles.length / articlesPerPage);

  const goToPage = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div>
      <Meta path={location.pathname} />
      <div className="stockNewsContainer">
        <h2 className="stockNewsTitle">Stock News</h2>
        <div className="stockNewsList">
          {currentArticles.map((article) => (
            <Link
              to={`/stock-market-news/details?id=${article.id}`}
              key={article.id}
              className="stockNewsItemLink"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <div className={`stockNewsItem ${article.id === 15 ? "highlightedNews" : ""}`}>
                <img
                  src={article.image_url}
                  alt={article.title}
                  className="newsThumbnail"
                />
                <div className="newsContent">
                  <h3 className="newsTitle">{article.title}</h3>
                  <p className="newsDescription">
                    {new Date(article.created_at.replace(" ", "T")).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric"
                    })}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Pagination controls */}
       <div className="paginationnew">

          <button onClick={() => goToPage(currentPage - 1)} disabled={currentPage === 1}>
            &laquo; Prev
          </button>
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index + 1}
              className={currentPage === index + 1 ? "active-page" : ""}
              onClick={() => goToPage(index + 1)}
            >
              {index + 1}
            </button>
          ))}
          <button onClick={() => goToPage(currentPage + 1)} disabled={currentPage === totalPages}>
            Next &raquo;
          </button>
        </div>

        <Navbar />
      </div>
      <FooterForAllPage />
    </div>
  );
};

export default StockNewsComponent;
