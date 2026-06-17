import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getCountryData } from "../api/postApi";
import "../App.css"; // import modern CSS

export const Country = () => {
  const [countries, setCountries] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const countriesPerPage = 4; // show 4 cards per page
  const [error, setError] = useState(null);

  // Fetch countries
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const data = await getCountryData(); // array of countries
        setCountries(data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch countries");
      }
    };
    fetchCountries();
  }, []);

  // Pagination logic
  const indexOfLast = currentPage * countriesPerPage;
  const indexOfFirst = indexOfLast - countriesPerPage;
  const currentCountries = Array.isArray(countries)
    ? countries.slice(indexOfFirst, indexOfLast)
    : [];
  const totalPages = Math.ceil(countries.length / countriesPerPage);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxPagesToShow / 2));
    let endPage = startPage + maxPagesToShow - 1;

    if (endPage > totalPages) {
      endPage = totalPages;
      startPage = Math.max(1, endPage - maxPagesToShow + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  return (
    <div className="country-container">
      <h1 className="country-title">Countries of the World</h1>

      {error && <p className="error">{error}</p>}

      <div className="country-grid">
        {currentCountries.map((country, index) => (
          <Link to={`/country/${country.name.common}`} key={index} style={{textDecoration: 'none', color: 'inherit'}}>
            <div className="country-card">
              <img
                src={country.flags.png}
                alt={country.name.common}
                className="country-flag"
              />
              <h3 className="country-name">{country.name.common}</h3>
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="pagination-btn nav-btn"
          >
            &lt; Back
          </button>
          
          {getPageNumbers().map(number => (
            <button
              key={number}
              onClick={() => handlePageChange(number)}
              className={`pagination-btn page-number ${currentPage === number ? 'active' : ''}`}
            >
              {number}
            </button>
          ))}

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="pagination-btn nav-btn"
          >
            Next &gt;
          </button>
        </div>
      )}
    </div>
  );
};