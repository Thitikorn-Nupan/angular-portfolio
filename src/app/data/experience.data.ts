import {Localized} from '../core/language.service';

export interface Job {
  period: Localized;
  role: string;
  organization: string;
  location: Localized;
  logo: string;
  /** The logo is white, so it needs a dark background. */
  hasWhiteLogo?: boolean;
  isCurrent?: boolean;
  /** The first one stands out above the others. */
  highlights: Localized[];
  /** Names from SKILLS. */
  skills: string[];
}

export interface Education {
  period: string;
  major: string;
  school: string;
  location: Localized;
  logo: string;
  description: Localized;
}

/** Newest first. */
export const JOBS: Job[] = [
  {
    period: {en: 'Sep 2026 – Present', th: 'ก.ย. 2026 – ปัจจุบัน'},
    role: 'Software Developer',
    organization: 'Mediplex Thailand',
    location: {en: 'Bang Phli, Samut Prakan', th: 'บางพลี สมุทรปราการ'},
    logo: 'assets/images/current-company-logo.png',
    isCurrent: true,
    highlights: [
      {
        en: 'Developed and maintained ERP applications for a medical equipment company.',
        th: 'พัฒนาและดูแลระบบ ERP ของบริษัทเครื่องมือแพทย์'
      },
      {
        en: 'Built customer and partner applications, including a news app and a partner sales management app.',
        th: 'สร้างแอปสำหรับลูกค้าและพาร์ตเนอร์ เช่น แอปข่าวสารและแอปจัดการการขายของพาร์ตเนอร์'
      },
      {
        en: 'Designed and developed user interfaces from customer requirements, then tested systems before delivery.',
        th: 'ออกแบบและพัฒนาหน้าจอตามความต้องการของลูกค้า และทดสอบระบบก่อนส่งมอบ'
      },
      {
        en: 'Used Git to manage source code repositories and track changes.',
        th: 'ใช้ Git จัดการซอร์สโค้ดและติดตามการแก้ไข'
      }
    ],
    skills: ['Spring Boot', 'Node.js', 'Vue.js', 'Flutter', 'React', 'Git']
  },
  {
    period: {en: 'Mar – Nov 2025', th: 'มี.ค. – พ.ย. 2025'},
    role: 'Software Development Intern',
    organization: 'G-Able',
    location: {en: 'Bangkok, Thailand', th: 'กรุงเทพฯ'},
    logo: 'assets/images/g-able-logo.png',
    hasWhiteLogo: true,
    highlights: [
      {
        en: 'Maintained an insurance web application built with Spring Boot, Angular, and SQL Server.',
        th: 'ดูแลเว็บแอปประกันภัยที่พัฒนาด้วย Spring Boot, Angular และ SQL Server'
      },
      {
        en: 'Added features from Figma designs and fixed validation and interface issues.',
        th: 'เพิ่มฟีเจอร์ตามดีไซน์ใน Figma และแก้ปัญหาการตรวจสอบข้อมูลและหน้าจอ'
      },
      {
        en: 'Managed code changes and team collaboration using Git.',
        th: 'จัดการการแก้โค้ดและทำงานร่วมกับทีมผ่าน Git'
      }
    ],
    skills: ['Spring Boot', 'Angular', 'SQL Server', 'Git']
  }
];

export const EDUCATIONS: Education[] = [
  {
    period: '2022 – 2026',
    major: 'Computer Science',
    school: 'Rajamangala University of Technology Phra Nakhon (RMUTP)',
    location: {en: 'Dusit, Bangkok', th: 'ดุสิต กรุงเทพฯ'},
    logo: 'assets/images/rmutp-logo.png',
    description: {
      en: 'Focused on backend development, software architecture, and frameworks, including Java, Spring Boot, Node.js, and TypeScript.',
      th: 'เน้นการพัฒนา Backend สถาปัตยกรรมซอฟต์แวร์ และเฟรมเวิร์ก เช่น Java, Spring Boot, Node.js และ TypeScript'
    }
  },
  {
    period: '2019 – 2022',
    major: 'Computer Business',
    school: 'Pateeppaleepol Technological College',
    location: {en: 'Bang Khun Thian, Bangkok', th: 'บางขุนเทียน กรุงเทพฯ'},
    logo: 'assets/images/pateeppaleepol-logo.png',
    description: {
      en: 'Built my programming foundation with Java, PHP, JavaScript, and TypeScript, then applied it to my first web applications.',
      th: 'ปูพื้นฐานการเขียนโปรแกรมด้วย Java, PHP, JavaScript และ TypeScript แล้วนำมาสร้างเว็บแอปชุดแรก'
    }
  }
];
