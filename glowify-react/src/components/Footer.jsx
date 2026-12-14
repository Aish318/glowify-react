import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer" id="about">
      <div className="container">
        <div className="footer-top">
          <div className="brand">
            <div className="logo">GlowiFy`</div>
            <p className="tagline">your SKIN &nbsp;your STORY &nbsp;your GLOW</p>
          </div>
          <div className="footer-links">
            <div>
              <h4>SHOP</h4>
              <Link to="/category/cleanser">Cleanser</Link>
              <Link to="/category/serums">Serums</Link>
              <Link to="/category/moisturizer">Moisturizer</Link>
            </div>
            <div>
              <h4>HELP</h4>
              <a href="#">Contact us</a>
              <a href="#">Shipping &amp; Returns</a>
              <a href="#">Track Order</a>
            </div>
            <div>
              <h4>GLOWIFY</h4>
              <a href="#">About GlowiFy</a>
              <a href="#">Terms and Conditions</a>
              <a href="#">Privacy Policy</a>
            </div>
          </div>
        </div>
        <hr />
        <p className="copyright">© 2026 GlowiFy. All rights reserved.</p>
      </div>
    </footer>
  )
}
