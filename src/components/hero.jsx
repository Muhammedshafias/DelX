
function Hero() {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="hero-tag">
          <span className="hero-tag-dot"></span>
          DISCOVER. SHOP. UPGRADE.
        </span>

        <h1>
          Discover the Tech
          <span>That Moves You.</span>
        </h1>

        <p>
          Explore innovative gadgets, discover amazing products,
          and find the technology that makes everyday life better.
        </p>

        <div className="hero-actions">
          <button className="shop-button" onClick={scrollToProducts}>
            Explore Products <span>→</span>
          </button>
        </div>

        <div className="hero-highlights">
          <div>
            <strong>Latest</strong>
            <span>Tech Collection</span>
          </div>

          <div>
            <strong>Easy</strong>
            <span>Product Discovery</span>
          </div>

          <div>
            <strong>Smart</strong>
            <span>Shopping Experience</span>
          </div>
        </div>
      </div>

      <div className="hero-image">
        <div className="hero-image-glow"></div>

        <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900"
          alt="Premium wireless headphones"
        />

        <div className="hero-floating-card">
          <span>✦</span>
          <div>
            <strong>Explore Innovation</strong>
            <small>Technology for everyday life</small>
          </div>
        </div>
      </div>

      <div className="new-arrival">
        <strong>NEW</strong>
        <span>ARRIVALS</span>
      </div>
    </section>
  );
}

export default Hero;
