import Navbar from "@/components/Navbar";
import React, { useEffect } from "react";
import Footer from "@/components/Footer";

const ReturnsAndRefund = () => {
     useEffect(() => {
        window.scrollTo(0, 0);
      }, []);
  return (
    <div>
    <Navbar/>
    <div className="mx-auto pt-[80.8px] mb-8">
        {/* HEADER SECTION */}
        <div className="py-16 px-4 bg-[#eaebf5] mb-8">
          <h2 className="text-3xl lg:text-6xl sm:text-4xl md:text-3xl font-bold text-primary container mx-auto text-center md:text-left">
            Returns & Refund Policy
          </h2>
        </div>

        {/* CONTENT SECTION */}
        <div className="container px-3 sm:px-3 md:px-4 lg:px-8 mx-auto">

          {/* ELEWELL SUPPLEMENTS */}
          <h2 className="text-lg font-bold mt-10 mb-4">Elewell Supplements:</h2>
          
          <h3 className="text-lg font-bold mt-6 mb-4">Customer Satisfaction Guarantee</h3>
          <p className="text-lg leading-relaxed mb-6">
            At Elewell, we stand behind the quality of our supplements and are confident you'll be delighted with your purchase. If something isn't quite right, we offer a 30-day money-back guarantee on orders up to $100. Simply email us at <a href="mailto:support@elewell.shop" className="text-[#3d4d5f] hover:underline underline">support@elewell.shop</a>, and we'll handle everything for you. Your satisfaction is our utmost priority, and we'll ensure that you're a happy customer!
          </p>

          <h3 className="text-lg font-bold mt-6 mb-4">Returns</h3>
          <p className="text-lg leading-relaxed mb-6">
            We accept returns within 30 days of the order date for unopened, unaltered products. Due to health and safety concerns, we cannot accept returns for opened, altered, or specially handled items, including those requiring specific temperature conditions, as these may degrade or become contaminated.
          </p>

          <h4 className="text-lg font-bold mt-6 mb-4">Return Eligibility</h4>
          <ul className="list-disc pl-6 space-y-2 text-lg leading-relaxed mb-6">
            <li>
              <p><span className="font-bold">Incorrect Products</span>: If you receive an incorrect product, we will cover the cost of return shipping.</p>
            </li>
            <li>
              <p><span className="font-bold">Unsatisfactory Products</span>: If you are dissatisfied with your purchase, buyer is responsible for the cost of return shipping.</p>
            </li>
            <li>
              <p><span className="font-bold">Missing Products</span>: If any items are missing from your order, we will cover the cost of reshipping the missing item(s).</p>
            </li>
          </ul>

          <h4 className="text-lg font-bold mt-6 mb-4">Return Process</h4>
          <p className="text-lg leading-relaxed mb-3">
            To initiate a return:
          </p>
          <ol className="list-decimal pl-6 space-y-2 text-lg leading-relaxed mb-6">
            <li>
              <p>Contact us at <a href="mailto:support@elewell.shop" className="text-[#3d4d5f] hover:underline underline">support@elewell.shop</a> within 7 days of receiving your order.</p>
            </li>
            <li>
              <p>Provide the reason for the return and include pictures of the product, packing slip (if any), and packaging.</p>
            </li>
            <li>
              <p>Our team will review your request and determine if a return is applicable.</p>
            </li>
            <li>
              <p>If approved, we will provide instructions on how to return the item.</p>
            </li>
          </ol>

          <h4 className="text-lg font-bold mt-6 mb-4">Refund Process</h4>
          <p className="text-lg leading-relaxed mb-6">
            Once we receive and verify the returned items, we will process your refund to the original payment method. If the original payment method is unavailable, we will use another secure and traceable option. Refunds are typically processed within 5-7 business days.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            Please note that Elewell reserves the right to deny a return that does not arrive in the original condition it was shipped or if the products appear to be tampered with or opened.
          </p>

          <h3 className="text-lg font-bold mt-6 mb-4">Important Notes</h3>
          <ul className="list-disc pl-6 space-y-2 text-lg leading-relaxed mb-6">
            <li>
              <p><strong>No Returns for Opened Items</strong>: For health and safety reasons, we do not accept returns of opened or partially consumed products.</p>
            </li>
            <li>
              <p><strong>Elewell Responsibility:</strong> We will cover the cost of return shipping only if the products received were incorrect or missing from the order.</p>
            </li>
            <li>
              <p><strong>Customer Responsibility:</strong> For all other eligible returns, the customer is responsible for the associated return shipping costs.</p>
            </li>
            <li>
              <p><strong>Money-Back Guarantee:</strong> If you utilize the money-back guarantee (up to $100), the return of the unsatisfactory product may be mandatory, and the customer must assume responsibility for those return shipping costs.</p>
            </li>
            <li>
              <p><strong>Exchanges:</strong> Exchanges are not offered; however, you may return an eligible product for a refund and place a new order.</p>
            </li>
          </ul>

          {/* ELEWELL MEDICATIONS */}
          <h2 className="text-lg font-bold mt-10 mb-4">Elewellᴿˣ Medications:</h2>

          <h3 className="text-lg font-bold mt-6 mb-4">Returns</h3>
          <p className="text-lg leading-relaxed mb-6">
            State and Federal regulations do not allow the return of prescription medications after being dispensed by the pharmacy. Once your method of payment has been charged and your package has been handed over to the carrier (USPS, FedEx, UPS), all sales are final. You can always login to your <a href="https://elewell.shop" className="text-[#3d4d5f] hover:underline underline">elewell.shop</a> account before your products ship to change your address, method of payment or to cancel your subscription. If your prescription medication arrives damaged or is lost during transit, please contact our patient care team.
          </p>

          {/* CONTACT US */}
          <h3 className="text-lg font-bold mt-10 mb-4">Contact Us</h3>
          <p className="text-lg leading-relaxed mb-4">
            For questions or assistance with returns, please reach out to us:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-lg leading-relaxed mb-6">
            <li>
              <p><span className="font-bold">Email</span>: <a href="mailto:support@elewell.shop" className="text-[#3d4d5f] hover:underline underline">support@elewell.shop</a></p>
            </li>
            <li>
              <p><span className="font-bold">Phone</span>: <a href="tel:+13072176133" className="text-[#3d4d5f] hover:underline underline">(307) 217-6133</a></p>
            </li>
            <li>
              <p><span className="font-bold">Hours</span>: Monday–Friday, 9:00 AM–5:00 PM CST</p>
            </li>
          </ul>

          <p className="text-lg leading-relaxed mb-6">
            We appreciate your understanding and are committed to ensuring a smooth and satisfactory experience for all our customers.
          </p>
          <p className="text-sm text-gray-500 italic mb-8">
            Last updated: December 30, 2025
          </p>
        </div>
      </div>
      <Footer/>
    </div>
  );
};

export default ReturnsAndRefund;
