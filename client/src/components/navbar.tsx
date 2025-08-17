import { Link } from "wouter";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark-900/95 backdrop-blur-sm border-b border-gray-800">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center space-x-2 cursor-pointer" data-testid="link-logo">
            <div className="w-8 h-8 bg-gradient-to-br from-gold-400 to-gold-600 rounded-full flex items-center justify-center">
              <span className="text-dark-900 font-bold text-sm">SB</span>
            </div>
            <h1 className="text-2xl font-ancient font-bold text-gold-400 tracking-wider">Swarna Bharat</h1>
          </div>
        </Link>
        
        {/* Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="/">
            <a className="text-white hover:text-gold-400 transition-colors duration-200 relative group" data-testid="link-home">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-400 transition-all duration-200 group-hover:w-full"></span>
            </a>
          </Link>
          <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors duration-200 relative group" data-testid="link-categories">
            Categories
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-400 transition-all duration-200 group-hover:w-full"></span>
          </a>
          <a href="#" className="text-gray-400 hover:text-gold-400 transition-colors duration-200 relative group" data-testid="link-my-list">
            My List
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-400 transition-all duration-200 group-hover:w-full"></span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <Button 
          variant="ghost" 
          size="icon" 
          className="md:hidden text-white hover:text-gold-400"
          data-testid="button-mobile-menu"
        >
          <Menu className="w-6 h-6" />
        </Button>
      </div>
    </nav>
  );
}
