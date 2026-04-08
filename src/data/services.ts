import { Home, Users, ClipboardList, Compass, HeartHandshake, Accessibility } from "lucide-react";

export interface ServiceData {
  slug: string;
  icon: typeof Home;
  title: string;
  shortDesc: string;
  heroDesc: string;
  features: string[];
  details: string;
}

export const services: ServiceData[] = [
  {
    slug: "home-care",
    icon: Home,
    title: "Home Care",
    shortDesc: "Personalised in-home support for daily living, personal care, and household tasks.",
    heroDesc: "Live independently in the comfort of your own home with personalised, compassionate support tailored to your daily needs.",
    features: [
      "Personal care and hygiene assistance",
      "Meal preparation and nutrition support",
      "Medication management and reminders",
      "Light housekeeping and laundry",
      "Shopping and errands assistance",
      "Companionship and emotional support",
    ],
    details: "Our Home Care service is designed to help you maintain your independence and quality of life in your own home. Our experienced caregivers provide assistance with daily living activities, from personal care to household tasks, ensuring you feel comfortable and supported every step of the way. We work closely with you and your family to develop a personalised care plan that meets your unique needs and preferences.",
  },
  {
    slug: "community-participation",
    icon: Users,
    title: "Community Participation",
    shortDesc: "Social and recreational activities that build connections and confidence.",
    heroDesc: "Engage with your community through meaningful social activities, events, and programs that foster connection and belonging.",
    features: [
      "Social outings and group activities",
      "Sports and recreational programs",
      "Arts, crafts, and creative workshops",
      "Volunteering and community engagement",
      "Cultural and educational excursions",
      "Skill-building group sessions",
    ],
    details: "Community Participation is all about building connections, confidence, and a sense of belonging. We facilitate a wide range of social and recreational activities tailored to your interests, helping you engage with your community in meaningful ways. Whether it's joining a sports team, attending a workshop, or exploring your neighbourhood, our support workers are there to ensure you feel included and empowered.",
  },
  {
    slug: "support-coordination",
    icon: ClipboardList,
    title: "Support Coordination",
    shortDesc: "Expert guidance navigating the NDIS to maximise your plan's value.",
    heroDesc: "Navigate the NDIS with confidence. Our expert coordinators help you understand, implement, and maximise the value of your plan.",
    features: [
      "NDIS plan understanding and implementation",
      "Connecting with service providers",
      "Crisis and risk management",
      "Plan review preparation",
      "Budget management and tracking",
      "Advocacy and capacity building",
    ],
    details: "Navigating the NDIS can feel overwhelming, but you don't have to do it alone. Our Support Coordination team brings deep expertise in the NDIS framework, helping you understand your plan, connect with the right providers, and make the most of your funding. We act as your advocate, ensuring your voice is heard and your goals are prioritised at every stage.",
  },
  {
    slug: "life-skills-development",
    icon: Compass,
    title: "Life Skills Development",
    shortDesc: "Building independence through practical skills training and mentorship.",
    heroDesc: "Develop practical skills and confidence to live more independently, with structured training and one-on-one mentorship.",
    features: [
      "Cooking and meal planning",
      "Financial literacy and budgeting",
      "Public transport training",
      "Personal safety awareness",
      "Time management and organisation",
      "Communication and social skills",
    ],
    details: "Our Life Skills Development program is designed to help you build the practical skills needed for greater independence. Through structured training sessions and one-on-one mentorship, we cover everything from cooking and budgeting to transport training and social skills. Our approach is strengths-based — we focus on what you can do and help you grow from there.",
  },
  {
    slug: "respite-care",
    icon: HeartHandshake,
    title: "Respite Care",
    shortDesc: "Short-term relief for carers while ensuring quality care for participants.",
    heroDesc: "Give carers a well-deserved break with our flexible respite care services, while participants enjoy engaging activities and quality support.",
    features: [
      "In-home respite support",
      "Community-based respite activities",
      "Emergency and planned respite",
      "Overnight and weekend care",
      "Holiday and school break programs",
      "Carer support and wellbeing checks",
    ],
    details: "Caring for a loved one is rewarding but demanding. Our Respite Care service provides short-term relief for family carers, ensuring participants continue to receive high-quality, engaging care. Whether you need a few hours, a weekend, or emergency support, our experienced team is ready to step in with warmth and professionalism.",
  },
  {
    slug: "specialist-disability",
    icon: Accessibility,
    title: "Specialist Disability Accommodation",
    shortDesc: "Complex care and high-intensity support from trained professionals.",
    heroDesc: "Specialised, high-intensity support for participants with complex needs, delivered by trained professionals in safe, accessible environments.",
    features: [
      "24/7 high-intensity support",
      "Behaviour support planning",
      "Assistive technology guidance",
      "Allied health coordination",
      "Complex medical care management",
      "Accessible accommodation support",
    ],
    details: "Our Specialist Disability services are tailored for participants with complex needs who require high-intensity support. Our team includes specially trained professionals experienced in behaviour support, complex medical care, and assistive technology. We work in close collaboration with allied health professionals to ensure every aspect of your care is coordinated, safe, and empowering.",
  },
];
