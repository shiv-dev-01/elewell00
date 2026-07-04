import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroCoverImage from "@/assets/hero_cover_image.webp";
import productCard from "@/assets/products.png";
import heroCoverMobile from "@/assets/hero_cover_image_mobile.webp";
import productCardMobile from "@/assets/products_mobile.png";
import helprxBackground from "@/assets/fmmeds_hero_background.png";
import trizepatide_bottle from "@/assets/trizepatide-_bottle_desktop.png";
import semaglutide_bottle from "@/assets/semaglutide_bottle_desktop.png";

const Hero = () => {
  const navigate = useNavigate();
  const products = [
  {
    name: "Semaglutide",
    subtitle: "Compounded With B12",
    price: "112",   
    price2:".50",
    tag: "Most Prescribed",
    image: semaglutide_bottle, // replace with your image path
  },
  {
    name: "Tirzepatide",
    subtitle: "Compounded With B12",
    price: "195",
    price2:".82",
    tag: "Most Effective",
    image: trizepatide_bottle, // replace with your image path
  },
]

  return (
    <section className="pt-16 pb-8 md:pt-24 md:pb-12 lg:pt-32 lg:pb-20 overflow-hidden relative" style={{
      backgroundImage: `url(${helprxBackground})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat'
    }}>
      <div className="container mx-auto px-0 md:px-4 lg:px-8">
        {/* Mobile layout */}
        <div className="grid md:hidden gap-6 items-start px-4">
          <div className="space-y-3 pt-6">
            <h1 className="text-2xl font-bold leading-tight text-[#263343]">
              <span className="whitespace-nowrap">START YOUR <span className="text-[#3d4d5f]">WEIGHT LOSS</span></span>
              <br />
              <span className="whitespace-nowrap">JOURNEY WITH <span className="text-[#3d4d5f]">GLP-1</span> TODAY</span>
            </h1>
            <p className="text-sm text-[#263343]">
              Experience breakthrough <span className="font-bold">weight</span> management with our <span className="font-bold">cutting-edge treatments</span>
            </p>
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex justify-start">
                <Button
                  variant="hero"
                  size="lg"
                  className="text-sm text-white font-semibold h-11 px-5 w-auto border-2 border-[#3d4d5f] bg-gradient-to-r from-[#263343] to-[#5772DE]"
                  onClick={() => navigate("/questionnaire")}
                >
                  GET STARTED
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
              {/* <a href="#" className="text-xs text-gray-500 hover:text-gray-700 transition-colors italic">Important Safety Information</a> */}
            </div>
            {/* <div className="w-full flex justify-center">
              <img src={productCardMobile} alt="Product card mobile" className="w-full max-w-sm h-auto rounded-lg shadow-sm" />
            </div> */}
            <div className="w-full flex flex-row justify-center gap-4  max-w-[530px]">
              {products.map((item, index) => (
                <div
                  key={index}
                  className="w-full  bg-gradient-to-b   from-white to-[#3d4d5fa8]  rounded-2xl shadow-sm  p-4 "
                >
                  <h2 className="text-[#263343] text-lg text-center font-bold mb-1">{item.name}</h2>
                  <hr className="mb-2"/>
                  <p className="text-[666666] font-semibold text-center text-xs mb-4">{item.subtitle}</p>

                  <div className="flex gap-4 w-full justify-between">
                    <div>
                      <p className="text-[#263343] font-medium text-sm mb-2">Starting at</p>

                      <p className="text-[#263343] text-[25px] font-bold  leading-[31px]"><span className="text-[18px]">$</span>{item.price}<span className="text-[15px]">{item.price2}</span></p>
                      <p className="text-[666666] font-semibold text-xs mb-4">/Month</p>
                    </div>
                    <div className="flex justify-center">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-auto h-[90px] object-cover mx-auto "
                      />
                    </div>
                  </div>

                  <p className="text-[#263343] font-semibold text-xs text-center mt-8">{item.tag}</p>
                  <div className="text-gray-800 text-xs leading-5 text-center">
                    <p><b>No Membership Fees</b></p>
                    <p>No Hidden Fees</p>
                    <p>Everything Included</p>
                  </div>
                </div>
              ))}
            </div> 
            <div className="w-full flex justify-center">
              <img src={heroCoverMobile} alt="Hero mobile" className="w-full max-w-md h-auto object-contain" />
            </div>
          </div>
        </div>

        {/* Desktop/tablet layout */}
        <div className="hidden md:grid lg:grid-cols-2 mb-12 gap-8 md:gap-12 lg:gap-16 items-center px-4 md:px-0">
          {/* Left Content */}
          <div className="space-y-3 md:space-y-4 pt-4 md:pt-6 lg:pt-8">

            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight text-gray-900">
              <span className="whitespace-nowrap text-[#263343]">START YOUR <span className="text-[#3d4d5f]">WEIGHT LOSS</span></span> <span className="whitespace-nowrap text-[#263343]">JOURNEY WITH <span className="text-[#3d4d5f]">GLP-1</span> TODAY</span>
            </h1>

            <p className="text-sm md:text-base lg:text-lg text-[#263343] max-w-2xl whitespace-nowrap">
              Experience breakthrough <span className="font-bold">weight</span> management with our <span className="font-bold">cutting-edge treatments:</span>
            </p>

            <div className="flex flex-col gap-2 md:gap-3 pt-1 md:pt-2">
              <div className="flex justify-start">
                <Button
                  variant="hero"
                  size="lg"
                  className="text-sm md:text-base text-white font-semibold h-12 md:h-14 px-6 md:px-8 w-auto border-2 border-[#3d4d5f] bg-gradient-to-r from-[#263343] to-[#3d4d5f] hover:from-[#263343]/90 hover:to-[#3d4d5f]/90"
                  onClick={() => navigate("/questionnaire")}
                >
                  GET STARTED
                  <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                </Button>
              </div>
              {/* <a 
                href="#" 
                className="text-xs text-gray-500 hover:text-gray-700 transition-colors italic"
              >
                Important Safety Information
              </a> */}

            </div>
            <div className="w-full flex flex-col md:flex-row  justify-center gap-4  max-w-[530px]">
              {products.map((item, index) => (
                <div
                  key={index}
                  className="w-full  bg-gradient-to-b from-white to-[#3d4d5fa8]  rounded-2xl shadow-sm  p-6 "
                >
                  <h2 className="text-[#263343] text-xl font-bold mb-1">{item.name}</h2>
                  <hr className="mb-2"/>
                  <p className="text-[666666] font-semibold text-xs mb-4">{item.subtitle}</p>

                  <div className="flex gap-4 w-full justify-between">
                    <div>
                      <p className="text-[#263343] font-medium text-sm mb-2">Starting at</p>

                      <p className="text-[#263343] text-[40px] font-bold  leading-[31px]"><span className="text-[25px]">$</span>{item.price}<span className="text-[21px]">{item.price2}</span></p>
                      <p className="text-[666666] font-semibold text-xs mb-4">/Month</p>
                    </div>
                    <div className="flex justify-center">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-auto h-[117px] object-cover mx-auto "
                      />
                    </div>
                  </div>

                  <p className="text-[#263343] font-semibold text-sm">{item.tag}</p>
                  <div className="text-gray-800 text-sm leading-5">
                    <p><b>No Membership Fees</b></p>
                    <p>No Hidden Fees</p>
                    <p>Everything Included</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Product Card Image */}
            {/* <div className="flex justify-start mt-4 max-w-2xl">
              <img
                src={productCard}
                alt="Product Card"
                className="w-full max-w-lg h-auto rounded-lg shadow-sm"
              />
            </div> */}


          </div>

          {/* Right Content - Composite Hero Image */}
          <div className="flex justify-end items-center h-[300px] sm:h-[350px] md:h-[400px] lg:h-[450px] relative">
            <div className="relative w-full h-full max-w-3xl">
              {/* Composite Hero Image */}
              <img
                src={heroCoverImage}
                alt="Hero Cover"
                className="w-full h-41 object-contain drop-shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
