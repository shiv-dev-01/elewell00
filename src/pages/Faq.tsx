import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import { ChevronDown } from 'lucide-react';
import React, { useEffect, useState } from 'react'

const faqData = [
  {
    category: "About",
    items: [
      {
        question: "What is elewell?",
        answer:
          "elewell stands as your all-encompassing health and wellness partner, addressing a wide spectrum of conditions. Our platform facilitates virtual medical consultations and ensures the delivery of high-quality, affordable prescription treatments within the comfort of your home. While specializing in conditions that may cause patient discomfort, elewell extends its services to acute, subacute, and chronic disease care. Our team of US-based doctors conducts comprehensive patient evaluations and prescribes suitable medication therapies. elewell envisions extending accessible, top-tier healthcare solutions to individuals and communities across multiple states. With an expanding range of services, we ensure comprehensive care regardless of insurance coverage, all at a fraction of competitors' costs. Explore elewell' offerings and firsthand experience our swift, complimentary shipping and unmatched online convenience."
      },
      {
        question: "What is the elewell process?",
        answer:
          "Choose the therapy required, click on 'Start My Visit,' and respond to a brief set of medical questions. Our team of US-based doctors will thoroughly review your provided information and prescribe medications as necessary. Expect to receive feedback from one of our doctors within approximately 24 hours. In certain States, a video consultation or live chat will be necessary. If so, one of our doctors will reach out to you to conduct and finalize your consultation using the required method."
      },
      {
        question: "How much does elewell cost?",
        answer:
          "If medication therapy is appropriate, you will be able to purchase it through the elewell platform at far lower costs than other sites and even cheaper than your local pharmacy."
      }
    ]
  },

  {
    category: "Other",
    items: [
      { question: "Can I use my health insurance?", answer: "We do not accept insurance. We believe an individual's access to quality care should not depend on a third party's opinion. elewell has removed the barriers traditional insurers can cause and replaced them with transparency and convenience. Our prices for your doctor consultation and medication are industry-leading and oftentimes cheaper than using insurance." },
      { question: "Is it legal to prescribe medications online?", answer: "Yes. Each doctor you interact with is licensed to prescribe medicine and treat patients in the state you live in. This allows you to get the medications you need, on your schedule, hassle-free." },
      { question: "Can I use my local pharmacy?", answer: "Yes. You can choose to use your local pharmacy and our doctors can send your prescription to them. However, the cheapest pricing and most convenient option will be through elewell network of affiliated pharmacies. We cannot guarantee drug pricing at your local pharmacy." },
     {
        question: "Which pharmacies are you affiliated with?",
        answer: (
            <>
            <p><strong>The following pharmacies may fill your prescription based on the therapy and medication:</strong></p>

            <br />

            <p>
                <strong>Manifest Pharmacy</strong><br />
                1018 S. Batesville Road<br />
                Greer, SC 29650<br />
                Tel: 888-770-4009<br />
                Monday–Friday 8:00am–5:00pm EST
            </p>

            <br />

            <p>
                <strong>RX Compounding Store</strong><br />
                8950 SW 74th Court<br />
                Suite 101, Miami, Florida 33156<br />
                Tel: 801-477-9444<br />
                Monday–Friday 9:00am–5:00pm EST
            </p>
            </>
        )
        },

      { question: "Who is your provider network?", answer: "Our network includes board-certified physicians across the U.S." },
      { question: "What doctor network are you affiliated with?", answer: "We partner with independent practitioners in multiple states." },
      { question: "When will I be charged for my medication?", answer: "You are charged once your prescription is approved." },
      { question: "Is my information safe?", answer: "Yes, your data is protected and HIPAA-compliant." },
      { question: "How old do I have to be to use your services?", answer: "You must be at least 18 years old." },
      { question: "If I’m having an emergency, what should I do?", answer: "Call 911 or visit your nearest emergency room." },
      { question: "Why do you need my ID and a photo?", answer: "To verify identity as required by U.S. telehealth laws." }
    ]
  },

  {
    category: "Ordering",
    items: [
      { question: "How do I place an order?", answer: "Complete the intake form and follow the checkout steps." },
      { question: "What payment methods do you accept?", answer: "We accept major debit and credit cards." }
    ]
  },
  {
    category: "Returns",
    items: [
      { question: "How do I reorder or cancel?", answer: "Login to your elewell account and reorder or cancel at any time. You will be contacted before your medication is to be refilled and billed to your credit card. Your medication will then be shipped." },
      { question: "Can I return my medications once I receive them?", answer: "Federal and State law do not allow medication returns. Therefore, all sales are final. If you have a specific concern, please create a ticket in the “Contact us” section and we’ll get back with you." }
    ]
  }
];

const Faq = () => {
    const [openIndex, setOpenIndex] = useState(null);

  const toggle = (key) => {
    setOpenIndex(openIndex === key ? null : key);
  };
   useEffect(() => {
              window.scrollTo(0, 0);
            }, []);
    return (
      <div>
          <Navbar/>
          <div className="mx-auto pt-[80.8px] mb-8">
              <div className="py-16  px-4 bg-[#eaebf5] mb-8">
                  <h2 className="text-3xl  sm:text-4xl md:text-5xl font-bold  text-primary container mx-auto text-center md:text-left">
                      Frequently asked questions
                  </h2>
              </div>
              <div className="container px-3 sm:px-3 md:px-4 lg:px-8 mx-auto">
                   {faqData.map((section, categoryIndex) => (
                    <div key={section.category} className="mb-8">
                    <h2 className="text-2xl font-bold mb-4 text-primary">{section.category}</h2>

                    <div className="border-t border-gray-200">
                        {section.items.map((item, itemIndex) => {
                        const key = `${categoryIndex}-${itemIndex}`;
                        const isOpen = openIndex === key;

                        return (
                            <div key={key} className="border-b border-gray-200">
                            <button
                                onClick={() => toggle(key)}
                                className="w-full flex justify-between items-center py-4 text-left text-gray-800 hover:text-black"
                            >
                                <span className="text-lg md:text-xl text-black ">{item.question}</span>

                                <ChevronDown
                                className={`w-5 h-5 transition-transform duration-300 ${
                                    isOpen ? "rotate-180" : ""
                                }`}
                                />
                            </button>

                            {isOpen && (
                                <div className="pb-4 text-base leading-relaxed">
                                {item.answer}
                                </div>
                            )}
                            </div>
                            );
                            })}
                        </div>
                        </div>
                    ))}
  
              </div>
          </div>
          <Footer/>
      </div>
    )
  }
  

export default Faq