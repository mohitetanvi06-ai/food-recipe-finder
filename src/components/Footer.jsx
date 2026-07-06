import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">

        <div className="row">

          {/* About */}
          <div className="col-lg-4 col-md-6 mb-4">

            <h4 className="fw-bold text-warning">
              🍽️ Food Recipe Finder
            </h4>

            <p className="mt-3">
              Discover delicious recipes from around the world. Search,
              explore, and save your favorite meals with an easy-to-use
              recipe platform.
            </p>

          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-6 mb-4">

            <h5>Quick Links</h5>

            <ul className="list-unstyled">

              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/categories" className="text-light text-decoration-none">Categories</a></li>
              <li><a href="/favorites" className="text-light text-decoration-none">Favorites</a></li>
              <li><a href="/about" className="text-light text-decoration-none">About</a></li>

            </ul>

          </div>

          {/* Contact */}
          <div className="col-lg-3 col-md-6 mb-4">

            <h5>Contact</h5>

            <p><FaEnvelope className="me-2" /> support@foodrecipefinder.com</p>

            <p><FaPhoneAlt className="me-2" /> +91 98765 43210</p>

            <p><FaMapMarkerAlt className="me-2" /> India</p>

          </div>

          {/* Social */}
          <div className="col-lg-3 col-md-6 mb-4">

            <h5>Follow Us</h5>

            <div className="d-flex gap-3 mt-3">

              <FaFacebook size={28} />
              <FaInstagram size={28} />
              <FaTwitter size={28} />
              <FaYoutube size={28} />

            </div>

          </div>

        </div>

        <hr />

        <div className="text-center">

          <p className="mb-0">
            © 2026 Food Recipe Finder. All Rights Reserved.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;