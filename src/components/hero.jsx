
function Hero() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <span className="hero-tag">DISCOVER. SHOP. UPGRADE.</span>

        <h1>
          Latest Tech
          <span> Gadgets</span>
        </h1>

        <p>
          Explore the latest technology products
          that make your everyday life better.
        </p>

        <button
        className="shop-button"
        onClick={() => {
            document.getElementById('products')?.scrollIntoView({
            behavior: 'smooth'
            })
        }}
        >
        Explore Products →
        </button>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=700"
          alt="Premium headphones"
        />
      </div>

      <div className="new-arrival">
        <strong>NEW</strong>
        <span>ARRIVALS</span>
      </div>
    </section>
  );
}

export default Hero;
