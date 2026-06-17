

export const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault(); // prevent page reload

    // Collect form data
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    // Log data to console
    console.log("Submitted Data:", data);

    // Reset form
    e.target.reset();
  };

  return (
    <section className="section-contact container">
      <h2 className="container-title">Contact Us</h2>
      <p className="contact-subtitle">
        We'd love to hear from you! Fill out the form below and we'll get back to you.
      </p>

      <div className="contact-grid">
        {/* Left Image */}
        <div className="contact-image">
          <img src="/images/oldmap.webp" alt="Contact" className="contact-banner" />
        </div>

        {/* Right Form */}
        <div className="contact-form-card">
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              <input type="text" name="name" placeholder="Your Name" required />
            </label>

            <label>
              <input type="email" name="email" placeholder="Your Email" required />
            </label>

            <label>
              <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
            </label>

            <button type="submit" className="btn btn-darken">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};