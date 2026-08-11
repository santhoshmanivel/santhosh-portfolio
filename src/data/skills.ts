import {
  Code2,
  Server,
  Database,
  Layout,
  Wrench,
  GitBranch,
  Coffee,
  Terminal,
  Component,
  Workflow,
  Plug,
  ShieldAlert,
  Layers,
  FileCode,
  Palette,
  Boxes,
  Github,
} from 'lucide-react'
import type { SkillCategory } from '@/types'

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    tableName: 'languages',
    icon: Code2,
    skills: [
      { name: 'Java', level: 'confident', icon: Coffee },
      { name: 'C', level: 'comfortable', icon: Terminal },
      { name: 'Object-Oriented Programming', level: 'confident', icon: Component },
      { name: 'Basic DSA', level: 'comfortable', icon: Workflow },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    tableName: 'backend',
    icon: Server,
    skills: [
      { name: 'JDBC', level: 'confident', icon: Plug },
      { name: 'Exception Handling', level: 'comfortable', icon: ShieldAlert },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    tableName: 'database',
    icon: Database,
    skills: [
      { name: 'MySQL', level: 'confident', icon: Database },
      { name: 'DBMS Fundamentals', level: 'confident', icon: Layers },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    tableName: 'frontend',
    icon: Layout,
    skills: [
      { name: 'HTML', level: 'comfortable', icon: FileCode },
      { name: 'CSS', level: 'comfortable', icon: Palette },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & IDEs',
    tableName: 'tools',
    icon: Wrench,
    skills: [
      { name: 'Eclipse', level: 'confident', icon: Boxes },
      { name: 'VS Code', level: 'comfortable', icon: Terminal },
    ],
  },
  {
    id: 'version-control',
    title: 'Version Control',
    tableName: 'version_control',
    icon: GitBranch,
    skills: [
      { name: 'Git', level: 'confident', icon: GitBranch },
      { name: 'GitHub', level: 'confident', icon: Github },
    ],
  },
 
]
