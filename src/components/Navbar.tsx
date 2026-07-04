import { Button } from "@/components/ui/button";
import health239_logo from "@/assets/gettrim-logo.png";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleSectionClick = (sectionId: string) => {
    if (location.pathname !== "/") {
      // If not on home page, navigate to home first with state
      navigate("/", { state: { scrollTo: sectionId } });
    } else {
      // If already on home page, just scroll
      const scrollToSection = () => {
        const element = document.getElementById(sectionId);
        if (element) {
          // Account for fixed navbar height
          const navbarHeight = 80;
          const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
          const offsetPosition = elementPosition - navbarHeight;
          window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
          });
        }
      };
      
      // Small delay to ensure DOM is ready
      requestAnimationFrame(() => {
        requestAnimationFrame(scrollToSection);
      });
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white backdrop-blur-md border-b border-gray-200">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Left - Logo and Navigation Links */}
          <div className="flex items-center gap-8">
            <a href="/" onClick={handleLogoClick} className="flex items-center cursor-pointer">
              <img
                src={health239_logo}
                alt="health239 Logo"
                className="h-11 md:h-11 object-contain"
              />
            </a>
            <div className="hidden md:flex items-center gap-6">
              <button
                onClick={() => handleSectionClick("how-it-works")}
                className="text-sm md:text-base font-medium text-gray-700 hover:text-primary transition-colors cursor-pointer"
              >
                How it works
              </button>
              <button
                onClick={() => handleSectionClick("pricing")}
                className="text-sm md:text-base font-medium text-gray-700 hover:text-primary transition-colors cursor-pointer"
              >
                Pricing
              </button>
            </div>
          </div>

          {/* Right - Buttons */}
          <div className="flex items-center gap-2 md:gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() =>
                window.open("https://member.elewell.shop/login", "_blank")
              }
              className="text-xs md:text-sm px-2 md:px-4 text-gray-700 hover:bg-gray-100"
            >
              Sign In
            </Button>
            <Button
              variant="hero"
              size="sm"
              onClick={() => navigate("/questionnaire")}
              className="text-xs md:text-sm px-3 md:px-5 text-white font-semibold border-2 border-[#3d4d5f] hover:from-[#263343]/90 hover:to-[#3d4d5f]/90"
            >
              Get Started
              <ArrowRight className="w-4 h-4 md:w-5 md:h-5" color="#263343" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
