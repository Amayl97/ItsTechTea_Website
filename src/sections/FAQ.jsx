import { useState } from "react";
import "./cssFiles/Faq.css";

function FAQ() {
  const faqs = [
    {
      question: "Who can join this workshop?",
      answer: "Anyone interested in web development can join. Basic html, css knowledge is required only."
    },
    {
      question: "How long is the workshop?",
      answer: "The workshop runs for 3 to 5 days with 1 to 2 hours of sessions each day."
    },
    {
      question: "Is it free?",
      answer: "Yes, most of the workshop sessions are free."
    },
    {
      question: "Is there a certificate?",
      answer: "Yes, participants who complete the workshop will receive a certificate."
    }
  ];

  const [active, setActive] = useState(null);

  const toggleFAQ = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section id="faq">
      <h2>Frequently Asked Questions</h2>

      <div className="faqContainer">
        {faqs.map((faq, index) => (
          <div
            className="faqCard"
            key={index}
            onClick={() => toggleFAQ(index)}
          >
            <div className="question">
              <h3>{faq.question}</h3>
              <span>{active === index ? "−" : "+"}</span>
            </div>

            {active === index && (
              <p className="answer">{faq.answer}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default FAQ;