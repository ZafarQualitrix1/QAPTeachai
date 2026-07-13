export interface Testimonial {
  name: string;
  role: string;
  company: string;
  rating: number;
  feedback: string;
  initials: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Mitchell",
    role: "VP of Engineering",
    company: "Northwind SaaS",
    rating: 5,
    feedback:
      "QAPTechAI transformed our release process. Their automation framework cut our regression cycle from days to hours without sacrificing quality.",
    initials: "SM",
  },
  {
    name: "David Chen",
    role: "CTO",
    company: "Finlytics",
    rating: 5,
    feedback:
      "The team embedded seamlessly with our Agile squads. Communication was transparent and defect detection improved dramatically within weeks.",
    initials: "DC",
  },
  {
    name: "Amara Okafor",
    role: "Product Director",
    company: "Meridian Health",
    rating: 5,
    feedback:
      "Their API and performance testing gave us the confidence to scale our platform to millions of users without a single major incident.",
    initials: "AO",
  },
  {
    name: "James Turner",
    role: "Head of QA",
    company: "Vertex Logistics",
    rating: 5,
    feedback:
      "Outsourcing QA to QAPTechAI was the best decision we made this year. Their consulting reshaped our entire test strategy for the better.",
    initials: "JT",
  },
  {
    name: "Priya Nair",
    role: "Engineering Manager",
    company: "ShopSphere",
    rating: 5,
    feedback:
      "Consistent, dedicated engineers who understand our product deeply. Our test coverage has never been stronger.",
    initials: "PN",
  },
  {
    name: "Michael Ross",
    role: "Founder",
    company: "Bright Education",
    rating: 5,
    feedback:
      "Fast onboarding, clear reporting, and a genuine quality-first mindset. QAPTechAI feels like an extension of our own team.",
    initials: "MR",
  },
];
