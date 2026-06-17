import countryData from "../api/countryData.json"; // adjust path according to your folder structure

export const About = () => {
  return (
    <section className="section-about container">
      <h2 className="container-title">
        Here are the interesting facts
        <br />
        we're proud of
      </h2>

      <div className="gradient-cards">
        {countryData.countries.map((country) => (
          <div className="card" key={country.id}>
            <div className="container blue-box">
              <p className="card-title">{country.countryName}</p>
              <p>
                <span className="card-description"><strong>Capital:</strong> {country.capital}</span>
              </p>
              <p>
                <span className="card-description"><strong>Population:</strong> {country.population}</span>
              </p>
              <p>
                <span className="card-description"><strong>Interesting Facts:</strong> {country.interestingFacts}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};