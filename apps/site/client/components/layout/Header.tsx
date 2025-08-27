import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ShoppingBag, User, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import logo from "/icon-prado.png"

const navigationItems = [
  { name: "Home", href: "/" },
  { name: "Men", href: "/men" },
  { name: "Women", href: "/women" },
  { name: "Kids", href: "/kids" },
  { name: "Sale", href: "/sale" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <img
                src={logo}
                alt="Prado"
                className="max-h-20 w-auto h-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "px-3 py-2 text-sm font-medium transition-colors hover:text-brand-red-600",
                    location.pathname === item.href
                      ? "text-brand-red-600 border-b-2 border-brand-red-600"
                      : "text-gray-700"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            {/* <Button variant="ghost" size="sm" className="text-gray-700 hover:text-brand-red-600">
              <Search className="h-5 w-5" />
            </Button> */}
            <Link to="/login">
              <Button variant="ghost" size="sm" className="text-gray-700 hover:text-brand-red-600">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            {/* <Button variant="ghost" size="sm" className="text-gray-700 hover:text-brand-red-600">
              <ShoppingBag className="h-5 w-5" />
            </Button> */}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* <Button variant="ghost" size="sm" className="text-gray-700">
              <Search className="h-5 w-5" />
            </Button> */}
            <Link to="/login">
              <Button variant="ghost" size="sm" className="text-gray-700">
                <User className="h-5 w-5" />
              </Button>
            </Link>
            {/* <Button variant="ghost" size="sm" className="text-gray-700">
              <ShoppingBag className="h-5 w-5" />
            </Button> */}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "block px-3 py-2 text-base font-medium transition-colors",
                    location.pathname === item.href
                      ? "text-brand-red-600 bg-brand-red-50"
                      : "text-gray-700 hover:text-brand-red-600 hover:bg-gray-50"
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
