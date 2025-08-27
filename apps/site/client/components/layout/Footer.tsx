import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";
import logo from "/icon-prado.png"
export function Footer() {
  const currentYear = new Date().getFullYear();

  const navigationLinks = [
    { name: "Home", href: "/" },
    { name: "Gallery", href: "/" },
    { name: "Newsletter", href: "/" },
    { name: "Login", href: "/login" },
  ];

  const socialLinks = [
    {
      name: "Facebook",
      href: "https://facebook.com/stride",
      icon: Facebook,
      color: "hover:text-blue-600"
    },
    {
      name: "Instagram",
      href: "https://instagram.com/stride",
      icon: Instagram,
      color: "hover:text-pink-600"
    },
    {
      name: "Twitter",
      href: "https://twitter.com/stride",
      icon: Twitter,
      color: "hover:text-blue-400"
    },
  ];

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <Link to="/" className="flex items-center">
                <div className="font-display text-3xl font-black text-gray-900">
                  <img
                    src={logo}
                    alt="Prado"
                    className="max-h-20 w-auto h-auto"
                  />
                </div>
              </Link>
              <p className="mt-3 text-gray-600 max-w-md">
                Premium footwear designed for comfort, style, and performance.
                Step into excellence with STRIDE's innovative collection of shoes
                crafted for every lifestyle.
              </p>
            </div>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-600">
                <Phone className="h-5 w-5 text-brand-red-600" />
                <span>+55 (19) 9925-6810 variavel</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <Mail className="h-5 w-5 text-brand-red-600" />
                <span>variavel@pradocalcados.com.br</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600">
                <MapPin className="h-5 w-5 text-brand-red-600" />
                <span>123 Fashion Avenue, Style City, NY 10001</span>
              </div>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-600 hover:text-brand-red-600 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* About & Social */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              About STRIDE
            </h3>
            <ul className="space-y-3 mb-6">
              <li>
                <Link
                  to="/about"
                  className="text-gray-600 hover:text-brand-red-600 transition-colors"
                >
                  Our Story
                </Link>
              </li>
              <li>
                <Link
                  to="/careers"
                  className="text-gray-600 hover:text-brand-red-600 transition-colors"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  to="/sustainability"
                  className="text-gray-600 hover:text-brand-red-600 transition-colors"
                >
                  Sustainability
                </Link>
              </li>
              <li>
                <Link
                  to="/size-guide"
                  className="text-gray-600 hover:text-brand-red-600 transition-colors"
                >
                  Size Guide
                </Link>
              </li>
            </ul>

            {/* Social Media */}
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">
                Follow Us
              </h4>
              <div className="flex space-x-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`text-gray-600 ${social.color} transition-colors`}
                    aria-label={social.name}
                  >
                    <social.icon className="h-6 w-6" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-600 text-sm">
              © {currentYear} Prado Calçados. Todos os direitos reservados.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link
                to="/privacy"
                className="text-gray-600 hover:text-brand-red-600 text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-gray-600 hover:text-brand-red-600 text-sm transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                to="/returns"
                className="text-gray-600 hover:text-brand-red-600 text-sm transition-colors"
              >
                Returns
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
