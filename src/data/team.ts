export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  qualifications: string[];
}

export const teamMembers: TeamMember[] = [
  {
    name: "Dr. Amara Osei",
    role: "Founder & CEO",
    bio: "With over 20 years in disability and aged care, Amara founded Sahara Care to bring culturally aware, person-centred support to communities across Australia.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
    qualifications: ["PhD in Social Work", "NDIS Specialist", "Registered Nurse"],
  },
  {
    name: "Michael Chen",
    role: "Operations Director",
    bio: "Michael oversees day-to-day operations, ensuring our services meet the highest standards of quality, compliance, and participant satisfaction.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    qualifications: ["MBA", "Cert IV Disability", "Quality Auditor"],
  },
  {
    name: "Sarah Thompson",
    role: "Head of Support Coordination",
    bio: "Sarah leads our support coordination team, helping participants navigate the NDIS and connect with the right services for their goals.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
    qualifications: ["Bachelor of Social Work", "NDIS Plan Manager", "Mental Health First Aid"],
  },
  {
    name: "James Nguyen",
    role: "Clinical Lead",
    bio: "James brings a wealth of clinical expertise, ensuring all care plans are evidence-based and aligned with best practice in disability support.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    qualifications: ["Registered Nurse", "Cert IV Training", "Behaviour Support"],
  },
  {
    name: "Fatima Al-Rashid",
    role: "Community Engagement Manager",
    bio: "Fatima connects Sahara Care with diverse communities, developing programs that foster inclusion, participation, and cultural celebration.",
    image: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=400&h=400&fit=crop&crop=face",
    qualifications: ["Bachelor of Community Development", "Cultural Liaison", "Event Management"],
  },
  {
    name: "David Williams",
    role: "Quality & Compliance Manager",
    bio: "David ensures Sahara Care meets and exceeds all regulatory requirements, maintaining our reputation as a trusted NDIS provider.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
    qualifications: ["Cert IV Quality Auditing", "NDIS Practice Standards", "Risk Management"],
  },
];
