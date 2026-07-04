import health239_logo from "@/assets/gettrim-logo.png";
import health239_wordmark from "@/assets/gettrim-logo.png";
import legitScript from "@/assets/icon/legitscript.png";
import visaIcon from "@/assets/icon/visa.png";
import discoverIcon from "@/assets/icon/discover.png";
import masterIcon from "@/assets/icon/master.png";
import amexIcon from "@/assets/icon/americanexpress.png";
import jcbIcon from "@/assets/icon/jcb.png";
import { Building2, MapPin, Phone, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#eef0f2] text-white py-10 md:py-14">
      <div className="container mx-auto px-4 md:px-4 lg:px-8">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Left - Brand and contact */}
          <div className="space-y-5 md:space-y-0 md:flex md:items-start md:gap-8">
            <div className="flex items-center justify-center gap-5 md:flex-col md:items-center md:gap-3">
              {/* <a href="https://www.legitscript.com/websites/?checker_keywords=elewell.shop" target="_blank" rel="noopener noreferrer">
                <img src={legitScript} alt="LegitScript Certified" className="h-16 w-16 md:h-20 md:w-20 object-contain" />
              </a> */}
              <div className="flex flex-col items-center gap-2">
                <img src={health239_logo} alt="elewell" className="h-10 md:h-10 object-contain" />
                <span className="inline-block text-xs md:text-sm px-3 py-1 rounded text-[#3d4d5f]">
                  ©2025
                </span>
              </div>
            </div>
            <div className="space-y-3 text-sm md:text-base md:min-w-[320px]">
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-full bg-white flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-[#263343]" />
                </span>
                <span className="opacity-90 text-[#3d4d5f]">elewell</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-full bg-white flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-[#263343]" />
                </span>
                  <span className="opacity-90 text-[#3d4d5f]">1309 Coffeen Ave STE 1200 Sheridan, WY 82801</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-full bg-white flex items-center justify-center">
                  <Phone className="h-5 w-5 text-[#263343]" />
                </span>
                  <a href="tel:+13072176135" className="opacity-90 text-[#3d4d5f] underline underline-offset-2 hover:text-[#263343]">(307) 217-6135</a>
              </div>
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-full bg-white flex items-center justify-center">
                  <Mail className="h-5 w-5 text-[#263343]" />
                </span>
                  <a href="mailto:support@elewell.shop" className="opacity-90 text-[#3d4d5f] underline underline-offset-2 hover:text-[#263343]">support@elewell.shop</a>
              </div>
            </div>
          </div>

          {/* Right - Legal first, payment icons at bottom */}
          <div className="flex flex-col justify-between md:justify-end text-left md:text-right items-start md:items-end">
            <div style={{ paddingRight: '5rem' }}>
              <h4 className="text-[#263343] font-bold mb-2 text-left md:text-left">Legal</h4>
              <div className="h-[2px] w-24 bg-[#263343] mb-4"></div>
              <ul className="space-y-3 text-sm md:text-base text-left md:text-left">
                <li>
                  <Link to={"/returnsandrefund"} className="hover:underline text-[#3d4d5f]">Returns & Refund</Link>
                </li>
                <li>
                  <Link to={"/termsofservice"} className="hover:underline text-[#3d4d5f]">Terms Of Service</Link>
                </li>
                <li>
                  <Link to={"/privacypolicy"} className="hover:underline text-[#3d4d5f]">Privacy Policy</Link>
                  
                </li>
                <li>
                  <Link to={"/ccpa"} className="hover:underline text-[#3d4d5f]">CCPA Opt-Out</Link>
                  {/* <a href="https://www.fmmeds.com/ccpa/" target="_blank" className="hover:underline">CCPA Opt-Out</a> */}
                </li>
                {/* <li>
                  <Link to={"/telehealthconsent"} className="hover:underline text-[#3d4d5f]">Telehealth Consent</Link>
                  
                </li> */}
              </ul>
            </div>
            <div className="mt-8 flex items-center gap-3 self-start md:self-end">
              <img src={visaIcon} alt="Visa" className="h-8 w-12 object-contain" />
              <img src={masterIcon} alt="Mastercard" className="h-8 w-12 object-contain" />
              <img src={discoverIcon} alt="Discover" className="h-8 w-12 object-contain" />
              <img src={amexIcon} alt="American Express" className="h-8 w-12 object-contain" />
              <img src={jcbIcon} alt="JCB" className="h-8 w-12 object-contain" />
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 text-xs md:text-sm opacity-80 text-[#3d4d5f]">
          <div className="flex flex-col md:flex-row items-center md:items-center justify-between gap-3">
            <p className="text-center md:text-left">© elewell.shop All Rights Reserved.</p>
            <div className="flex items-center gap-6 text-[#3d4d5f]">
              <a href="/faq" className="hover:underline">FAQ</a>
              <a href="mailto:support@elewell.shop" className="hover:underline">Contact us</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
