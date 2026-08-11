import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'employee-management-system',
    title: 'Employee Management System',
    category: 'Java / Database',
    description:
      'A CRUD application built to streamline employee record management through a structured connection to a MySQL database.',
    features: [
      'Full CRUD workflow: create, read, update, and delete employee records',
      'JDBC integration with MySQL for database connectivity',
      'Input handling using Java exception-handling practices',
      'Version-controlled development using Git and GitHub',
    ],
    technologies: ['Java', 'JDBC', 'MySQL', 'Git'],
    github: {
      href: 'https://github.com/santhoshmanivel/EmployeeManagement',
      isPlaceholder: false,
    },
  },

  {
    id: 'digital-hostel-outpass-system',
    title: 'Digital Hostel Outpass System',
    category: 'Web Application',
    description:
      'A collaborative web-based system developed to digitize hostel outpass requests and move the process from manual paperwork to a standardized digital workflow.',
    features: [
      'Digital outpass request workflow for students and administrators',
      'Standardized process for managing student outpass records',
      'Collaborative interface development using HTML and CSS',
      'MySQL-backed data layer accessed through JDBC',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'JDBC', 'MySQL'],
  },
]