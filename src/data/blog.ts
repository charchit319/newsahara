export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  category: string;
  image: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "understanding-ndis-plan-management",
    title: "Understanding NDIS Plan Management: A Complete Guide",
    excerpt: "Navigate the complexities of NDIS plan management with our comprehensive guide covering self-managed, plan-managed, and agency-managed options.",
    date: "2026-03-15",
    author: "Sarah Thompson",
    category: "NDIS Guides",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop",
    content: "Understanding how your NDIS plan is managed is one of the most important decisions you'll make as a participant. There are three main management types: Self-Managed, where you have full control over your funding and choose your own providers; Plan-Managed, where a registered plan manager handles payments and financial reporting on your behalf; and Agency-Managed (NDIA-managed), where the NDIA manages your funds directly.\n\nEach option has its benefits. Self-management gives you the most flexibility and choice, but requires more administrative effort. Plan management offers a balance — you still choose your providers (including unregistered ones) while someone else handles the paperwork. Agency management is the simplest option but limits you to registered providers only.\n\nAt Sahara Care, our Support Coordination team can help you understand which management type best suits your needs and goals. We'll walk you through the pros and cons, help with paperwork, and ensure you're getting the most value from your plan.",
  },
  {
    slug: "importance-of-community-participation",
    title: "Why Community Participation Matters for Wellbeing",
    excerpt: "Discover how community engagement improves mental health, builds confidence, and creates lasting connections for people with disabilities.",
    date: "2026-02-28",
    author: "Fatima Al-Rashid",
    category: "Community",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=400&fit=crop",
    content: "Community participation is more than just an activity — it's a fundamental human need. For people with disabilities, meaningful engagement with their community can transform quality of life, boost mental health, and build the confidence needed to pursue bigger goals.\n\nResearch consistently shows that social isolation is one of the biggest challenges faced by people with disabilities. Regular community participation combats loneliness, provides purpose, and creates opportunities to develop new skills and friendships.\n\nAt Sahara Care, we design community participation programs around individual interests and goals. Whether it's joining a local sports team, attending art classes, volunteering, or simply exploring the neighbourhood with a support worker, every activity is chosen with purpose. We believe everyone deserves to feel connected, valued, and included.",
  },
  {
    slug: "tips-for-family-carers",
    title: "5 Essential Self-Care Tips for Family Carers",
    excerpt: "Caring for a loved one can be rewarding but exhausting. Here are five practical strategies to maintain your own health and wellbeing.",
    date: "2026-02-10",
    author: "Dr. Amara Osei",
    category: "Carer Support",
    image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?w=800&h=400&fit=crop",
    content: "As a family carer, it's easy to put everyone else's needs before your own. But looking after yourself isn't selfish — it's essential. Here are five strategies that can make a real difference:\n\n1. Schedule regular breaks: Even short breaks can recharge your energy. Explore respite care options that give you time to rest while your loved one receives quality support.\n\n2. Stay connected: Don't withdraw from your own social circle. Maintain friendships, join a carer support group, or simply call a friend when you need to talk.\n\n3. Prioritise sleep: Sleep deprivation affects everything — your mood, health, and ability to care. If overnight care is disrupting your sleep, talk to your support coordinator about options.\n\n4. Ask for help: You don't have to do everything alone. Accept offers of help, delegate tasks, and don't hesitate to reach out to professional services.\n\n5. Celebrate small wins: Caring is hard work. Acknowledge what you're achieving every day, and be kind to yourself on the tough days.\n\nAt Sahara Care, we offer flexible respite services designed to support the whole family — not just the participant.",
  },
  {
    slug: "culturally-sensitive-care",
    title: "The Importance of Culturally Sensitive Care in Disability Services",
    excerpt: "How culturally aware practices improve outcomes and build trust in disability and aged care settings across diverse communities.",
    date: "2026-01-20",
    author: "Fatima Al-Rashid",
    category: "Culture & Care",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&h=400&fit=crop",
    content: "Australia is one of the most culturally diverse countries in the world, and our care services need to reflect that diversity. Culturally sensitive care goes beyond language — it encompasses understanding traditions, values, dietary requirements, family dynamics, and communication styles.\n\nFor many families from culturally diverse backgrounds, seeking disability or aged care services can feel daunting. There may be stigma, language barriers, or unfamiliarity with systems like the NDIS. A culturally aware provider can bridge these gaps, building trust and ensuring participants feel respected and understood.\n\nAt Sahara Care, cultural sensitivity is at the core of everything we do. Our diverse team speaks multiple languages and has deep experience working across cultures. We take the time to understand each family's unique cultural context and incorporate that understanding into every care plan.",
  },
  {
    slug: "assistive-technology-guide",
    title: "Assistive Technology: What's Available Under the NDIS?",
    excerpt: "A comprehensive overview of assistive technology options funded by the NDIS, from everyday aids to cutting-edge smart home solutions.",
    date: "2026-01-05",
    author: "James Nguyen",
    category: "NDIS Guides",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=400&fit=crop",
    content: "Assistive technology (AT) can be life-changing for people with disabilities, enabling greater independence, safety, and participation. The NDIS funds a wide range of AT, from simple everyday aids to complex technological solutions.\n\nLow-cost AT includes items like adapted cutlery, non-slip mats, magnifiers, and communication boards. Mid-range options cover specialised seating, mobility aids, and tablet-based communication devices. High-cost AT can include powered wheelchairs, home modifications, vehicle modifications, and smart home automation systems.\n\nThe key to accessing AT through the NDIS is demonstrating that it's 'reasonable and necessary' for achieving your goals. This means it must be related to your disability, represent value for money, and be effective for your specific situation.\n\nOur team at Sahara Care can help you explore AT options, connect with occupational therapists for assessments, and navigate the NDIS approval process.",
  },
  {
    slug: "building-independence-life-skills",
    title: "Building Independence: Life Skills That Make a Difference",
    excerpt: "Discover how structured life skills training empowers people with disabilities to live more independently and confidently.",
    date: "2025-12-18",
    author: "Michael Chen",
    category: "Life Skills",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop",
    content: "Independence looks different for everyone, and that's perfectly okay. For some, it might mean cooking a meal; for others, it's catching a bus or managing a bank account. Whatever your goals, structured life skills training can help you get there.\n\nOur Life Skills Development program focuses on practical, everyday skills that build confidence over time. We use a strengths-based approach, starting with what you can already do and gradually expanding your abilities. Sessions are hands-on and fun — because learning should never feel like a chore.\n\nPopular life skills areas include cooking and nutrition, money management, using public transport, personal safety, and digital literacy. Each program is tailored to individual goals and pace, ensuring nobody is rushed or held back.\n\nThe results speak for themselves: participants in our life skills programs consistently report higher confidence, greater independence, and a stronger sense of achievement.",
  },
];
