import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCountryDetail } from "../api/postApi";
import "../App.css";

export const CountryDetails = () => {
  const { name } = useParams();
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountryDetails = async () => {
      setLoading(true);
      try {
        const data = await getCountryDetail(name);
        if (data) {
          setCountry(data);
        } else {
          setError("Country details not found.");
        }
      } catch (err) {
        setError("Failed to fetch country details.");
      } finally {
        setLoading(false);
      }
    };
    fetchCountryDetails();
  }, [name]);

  if (loading) return <div className="container">Loading details...</div>;
  if (error) return <div className="container error">{error}</div>;
  if (!country) return null;

  const nativeName = country.name.nativeName 
    ? Object.values(country.name.nativeName)[0].common 
    : country.name.common;
  const currencies = country.currencies 
    ? Object.values(country.currencies).map((c) => c.name).join(", ") 
    : "N/A";
  const languages = country.languages 
    ? Object.values(country.languages).join(", ") 
    : "N/A";

  return (
    <section className="country-details-card container">
      <div className="back-btn-container">
        <Link to="/country" className="back-btn">
          &larr; Go Back
        </Link>
      </div>
      
      <div className="country-details-content">
        <img
          src={country.flags.svg}
          alt={country.flags.alt || country.name.common}
          className="country-details-flag"
        />
        
        <div className="country-details-info">
          <h2>{country.name.common}</h2>
          
          <div className="info-grid">
            <p><strong>Native Name:</strong> {nativeName}</p>
            <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
            <p><strong>Region:</strong> {country.region}</p>
            <p><strong>Sub Region:</strong> {country.subregion || "N/A"}</p>
            <p><strong>Capital:</strong> {country.capital ? country.capital.join(", ") : "N/A"}</p>
            <p><strong>Top Level Domain:</strong> {country.tld ? country.tld.join(", ") : "N/A"}</p>
            <p><strong>Currencies:</strong> {currencies}</p>
            <p><strong>Languages:</strong> {languages}</p>
          </div>
          
          {country.borders && (
            <div className="borders">
              <strong>Border Countries: </strong>
              <div className="border-list">
                {country.borders.map((border, index) => (
                  <span key={index} className="border-tag">{border}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
