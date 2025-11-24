import React, { useState } from "react";

const faqs = [
  {
    question: "How does it works?",
    answer:
      "To rent a car, simply browse our selection, choose your desired vehicle, select rental dates, and complete the booking process online. Pick up your car at the designated location and enjoy your ride!",
  },
  {
    question: "Can I rent a car without a credit card?",
    answer:
      "Yes, in most locations you can rent a car without a credit card by using a debit card. However, additional verification and deposit requirements may apply.",
  },
  {
    question: "What are the requirements for renting a car?",
    answer:
      "You must have a valid driver’s license, be at least 21 years old, and present a payment method in your name.",
  },
  {
    question:
      "Does Car Rental allow me to tow with or attach a hitch to the rental vehicle?",
    answer:
      "No, towing or attaching hitches to rental vehicles is generally prohibited unless specified in the rental agreement.",
  },
  {
    question:
      "Does Car Rental offer coverage products for purchase with my rental?",
    answer:
      "Yes, we offer several optional coverage plans to protect you and your vehicle during your rental period.",
  },
];

const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full bg-gray-50 py-20 px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-12">
          Top Car Rental Questions
        </h2>

        {/* FAQ Items */}
        <div className="space-y-5">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none"
              >
                <span className="text-lg md:text-xl font-medium text-gray-800">
                  {faq.question}
                </span>
                <span className="text-2xl text-gray-500 transition-transform duration-200">
                  {openIndex === index ? "^" : "˅"}
                </span>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-5 text-gray-600 leading-relaxed text-base md:text-lg">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQAccordion;
