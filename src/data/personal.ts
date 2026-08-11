import { Github, Linkedin, Mail, Phone, MapPin } from 'lucide-react'
import type { NavLink, SocialLink } from '@/types'

export const personal = {
  name: 'Santhosh M',
  initials: 'SM',
  roles: [
    'Software Engineer',
    'Full-Stack Developer',
    'Java Backend Developer',
    'Final-Year CS Student',
  ],
  heroIntro:
    "I build reliable, database-driven applications and enjoy turning real workflows into clean, working software — currently completing my B.E. in Computer Science Engineering, with hands-on experience across Java, SQL, and JDBC.",
  about: [
    "I'm a final-year Computer Science Engineering student at Adhi College of Engineering and Technology, currently maintaining a CGPA of 8.4/10. My interest in software development started with wanting to solve real problems with code, and it's grown into hands-on experience building database-driven applications with Java, SQL, and JDBC.",
    "Two projects have shaped how I think about engineering so far. The Employee Management System taught me how to design reliable CRUD operations and secure MySQL integrations from the ground up. The Digital Hostel Outpass System pushed me further, working within a team to replace a manual, paper-based process with an automated verification workflow — an experience that earned official recognition from my college and sharpened how I think about collaboration, not just code.",
    "I'm methodical about problem-solving, comfortable picking up new tools quickly, and genuinely enjoy the process of learning something new every week. I'm actively looking for Software Engineering internship and full-time opportunities where I can keep building things that matter.",
  ],
  resumeFile: '/Santhosh_M_Resume.pdf',
  email: 'santhoshmanivel16@gmail.com',
  phone: '+91 81240 98814',
  location: 'Arani, Tiruvannamalai, Tamil Nadu',
  availability: 'Open to Software Engineering internships & full-time roles',
} as const

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/santhoshmanivel', icon: Github },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/santhoshmanivel',
    icon: Linkedin,
  },
  { label: 'Email', href: `mailto:${'santhoshmanivel16@gmail.com'}`, icon: Mail },
]

export const contactMethods = [
  {
    label: 'Email',
    value: 'santhoshmanivel16@gmail.com',
    href: 'mailto:santhoshmanivel16@gmail.com',
    icon: Mail,
  },
  {
    label: 'Phone',
    value: '+91 81240 98814',
    href: 'tel:+918124098814',
    icon: Phone,
  },
  {
    label: 'Location',
    value: 'Arani, Tiruvannamalai, Tamil Nadu',
    href: undefined,
    icon: MapPin,
  },
]

export const softSkills = [
  'Problem Solving',
  'Leadership & Teamwork',
  'Communication',
  'Adaptability & Continuous Learning',
] as const

export const languages = [
  { name: 'Tamil', level: 'Native' },
  { name: 'English', level: 'Professional' },
] as const

export const navLinks: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]
