export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqData: FaqItem[] = [
  {
    id: "001",
    question: "Do you run the pipelines for me?",
    answer:
      "We are not a workflow automation company or no-code solutions. At Tracer, we believe that as scientific companies are turning into software companies, scientists are becoming software engineers. They want ultimate flexibility to run their pipelines where they want and in whatever configuration they want. Tracer runs in the background as part of any pipeline you run, similar to observability for cloud engineering. We provide a dashboard to know what is happening in real time for monitoring and insights at all levels of the organisation.",
  },
  {
    id: "002",
    question: "How secure is my data with Tracer?",
    answer:
      "Tracer prioritizes security with encrypted data transfers, secure storage practices, and strict access control protocols.",
  },
  {
    id: "003",
    question: "Can I integrate Tracer into my existing workflows?",
    answer:
      "Yes, Tracer is designed to integrate easily with your current pipeline and tools.",
  },
  {
    id: "004",
    question: "Is Tracer suitable for startups?",
    answer:
      "Absolutely. Tracer offers scalable options for both startups and large enterprises.",
  },
  {
    id: "005",
    question: "Do you offer customer support?",
    answer:
      "Yes, we offer 24/7 support and a dedicated onboarding team to help you get started.",
  },
  {
    id: "006",
    question: "What makes Tracer different from competitors?",
    answer:
      "Tracer focuses on flexibility and real-time observability, making it ideal for scientific and engineering workflows.",
  },
];
