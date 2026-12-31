import {Localized} from '../core/language.service';

export type SkillCategory = 'backend' | 'frontend' | 'mobile' | 'database' | 'tools';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  logo: string;
  /** The brand colour behind the badge. */
  tint: string;
  /** Self-assessed level, 1 to 5. */
  stars: number;
  summary: Localized;
  /** Each topic links to a Google search. */
  topics: string[];
  canBuild: Localized[];
  source?: string;
}

export const SKILLS: Skill[] = [
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    category: 'backend',
    logo: 'assets/images/spring-boot-ic.png',
    tint: '#5fa83a',
    stars: 5,
    summary: {
      en: 'Tools for building secure web services and connecting applications to databases and mobile apps.',
      th: 'เครื่องมือสำหรับสร้างเว็บเซอร์วิสที่ปลอดภัย และเชื่อมแอปพลิเคชันกับฐานข้อมูลและแอปมือถือ'
    },
    topics: [
      'Spring Core (Configures, CDI & SID, AOP, MVC, Beans Annotations)',
      'Spring Security',
      'Microservice',
      'Spring Cloud (Eureka, Gitbackend servers)',
      'Spring Data (JPA, JDBC, MongoDB)',
      'Spring MVC (JSP Servlet)',
      'Testing (JUnit, Mockito)'
    ],
    canBuild: [
      {en: 'Build web services to create, view, update, and delete database records', th: 'สร้างเว็บเซอร์วิสสำหรับเพิ่ม ดู แก้ไข และลบข้อมูล'},
      {en: 'Connect related data, such as customers and orders, and retrieve it together', th: 'เชื่อมข้อมูลที่เกี่ยวข้องกัน เช่น ลูกค้าและคำสั่งซื้อ แล้วเรียกดูพร้อมกัน'},
      {en: 'Protect accounts and control who can access each feature', th: 'ปกป้องบัญชีและกำหนดว่าใครใช้ฟีเจอร์ใดได้'},
      {en: 'Connect services so larger applications can work together', th: 'เชื่อมบริการหลายส่วนให้ระบบขนาดใหญ่ทำงานร่วมกัน'},
      {en: 'Build websites that get and display information from a web service', th: 'สร้างเว็บไซต์ที่ดึงข้อมูลจากเว็บเซอร์วิสมาแสดง'},
      {en: 'Connect Android apps to online services', th: 'เชื่อมแอป Android กับบริการออนไลน์'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=spring-boot'
  },
  {
    id: 'android-studio',
    name: 'Android Studio',
    category: 'mobile',
    logo: 'assets/images/android-studio-ic.png',
    tint: '#3b82c4',
    stars: 4,
    summary: {
      en: 'Tools and concepts I use to build Android apps and connect them to online services.',
      th: 'เครื่องมือและแนวคิดที่ผมใช้สร้างแอป Android และเชื่อมต่อกับบริการออนไลน์'
    },
    topics: [
      'Fundamentals (kotlin/Java OOP, Tools/IDEs, Gradle)',
      'App Components (Activity/Activity Lifecycle, Intent, Services, ...)',
      'Layout (Linear, Relative, Constraint, Frame, ...)',
      'Elements (TextView, Fragments, Dialogs, Toast, Drawer, ...)',
      'Architecture and Design (MVC)',
      'Network (Volley)'
    ],
    canBuild: [
      {en: 'Build Android app screens and connect them to online services', th: 'สร้างหน้าจอแอป Android และเชื่อมต่อกับบริการออนไลน์'},
      {en: 'Create mobile apps that send and receive information online', th: 'สร้างแอปมือถือที่รับส่งข้อมูลออนไลน์'},
      {en: 'Create mobile apps that save and update information in a database', th: 'สร้างแอปมือถือที่บันทึกและแก้ไขข้อมูลในฐานข้อมูล'},
      {en: 'Build mobile apps that save information directly on the device', th: 'สร้างแอปมือถือที่บันทึกข้อมูลไว้ในเครื่อง'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=android'
  },
  {
    id: 'node',
    name: 'Node.js',
    category: 'backend',
    logo: 'assets/images/node-js-ic.png',
    tint: '#4c9a4a',
    stars: 5,
    summary: {
      en: 'A JavaScript and TypeScript toolkit for building web services and working with data.',
      th: 'ชุดเครื่องมือ JavaScript และ TypeScript สำหรับสร้างเว็บเซอร์วิสและจัดการข้อมูล'
    },
    topics: [
      'Node.js Core',
      'Modules (Common JS, ES)',
      'Global Install & Local Install',
      'NPM',
      'Using Logging (Winston)',
      'Asynchronous (Promise, Async & Await)',
      'Working with files (__dirname, __filename)',
      'Working with APIs (http & express module)',
      'Working with Database (Sequelize, Mongoose)',
      'Environment variables',
      'Template Engines (ejs)'
    ],
    canBuild: [
      {en: 'Build web services to create, view, update, and delete database records', th: 'สร้างเว็บเซอร์วิสสำหรับเพิ่ม ดู แก้ไข และลบข้อมูล'},
      {en: 'Connect related data, such as customers and orders, and retrieve it together', th: 'เชื่อมข้อมูลที่เกี่ยวข้องกัน เช่น ลูกค้าและคำสั่งซื้อ แล้วเรียกดูพร้อมกัน'},
      {en: 'Protect accounts and control who can access each feature', th: 'ปกป้องบัญชีและกำหนดว่าใครใช้ฟีเจอร์ใดได้'},
      {en: 'Build websites that get and display information from a web service', th: 'สร้างเว็บไซต์ที่ดึงข้อมูลจากเว็บเซอร์วิสมาแสดง'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=node'
  },
  {
    id: 'angular',
    name: 'Angular',
    category: 'frontend',
    logo: 'assets/images/ng-ic.png',
    tint: '#d6233c',
    stars: 5,
    summary: {
      en: 'Tools for building interactive websites, forms, and web applications.',
      th: 'เครื่องมือสำหรับสร้างเว็บไซต์ ฟอร์ม และเว็บแอปพลิเคชันที่โต้ตอบได้'
    },
    topics: [
      'Typescript Basics (Structural Typing, Type Inference, ...)',
      'Angular CLI (Angular Basics, ng commands, ...)',
      'Forms (ReactiveFormsModule, Template-Driven Forms, Dynamic Forms, ...)',
      'Template (Data & Property & Attribute & Two-way Binding, Input output, ...)',
      'Built-in directives (Structural Directives, ...)',
      'Routing (Router links, Route Guards)',
      'Unit Testing',
      'RxJS Basics (Observer Pattern, Observable lifecycle, ...)',
      'Security (HTTP Vulnerabilities, ...)'
    ],
    canBuild: [
      {en: 'Build websites for adding, viewing, editing, and deleting information', th: 'สร้างเว็บสำหรับเพิ่ม ดู แก้ไข และลบข้อมูล'},
      {en: 'Build complete web applications together with Spring Boot, Node.js, and Docker', th: 'สร้างเว็บแอปครบทั้งระบบร่วมกับ Spring Boot, Node.js และ Docker'},
      {en: 'Build websites with secure login and private data', th: 'สร้างเว็บที่มีการเข้าสู่ระบบอย่างปลอดภัยและข้อมูลส่วนตัว'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=angular'
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    logo: 'assets/images/react-ic.png',
    tint: '#3aa7c9',
    stars: 3,
    summary: {
      en: 'Tools for creating interactive websites from reusable interface pieces.',
      th: 'เครื่องมือสำหรับสร้างเว็บไซต์จากชิ้นส่วนที่นำกลับมาใช้ซ้ำได้'
    },
    topics: [
      'Typescript Basics (Structural Typing, Type Inference, ...)',
      'React CLI',
      'Hooks (useState, useEffect, ...)',
      'Built-in directives (Structural Directives, ...)',
      'Routing',
      'Forms',
      'API Calls',
      'Security (HTTP Vulnerabilities, ...)'
    ],
    canBuild: [
      {en: 'Build websites for adding, viewing, editing, and deleting information', th: 'สร้างเว็บสำหรับเพิ่ม ดู แก้ไข และลบข้อมูล'},
      {en: 'Build complete web applications together with Spring Boot, Node.js, and Docker', th: 'สร้างเว็บแอปครบทั้งระบบร่วมกับ Spring Boot, Node.js และ Docker'},
      {en: 'Build websites with secure login and private data', th: 'สร้างเว็บที่มีการเข้าสู่ระบบอย่างปลอดภัยและข้อมูลส่วนตัว'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=react'
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    logo: 'assets/images/ts-ic.png',
    tint: '#3178c6',
    stars: 4,
    summary: {
      en: 'A safer way to write JavaScript that helps catch mistakes while building an app.',
      th: 'การเขียน JavaScript ที่ปลอดภัยขึ้น ช่วยจับข้อผิดพลาดตั้งแต่ตอนพัฒนา'
    },
    topics: [
      'Typescript Types (Primitive & Object & Other Types)',
      'Combining Types (Type Union)',
      'Data Structures (Map, Set, Array, ...)',
      'Loops and Iterations',
      'Functions (Overloading, Typing)',
      'Asynchronous Typescript (Promise, Callback)',
      'Interfaces',
      'Classes',
      'Generics'
    ],
    canBuild: [
      {en: 'Build web services to create, view, update, and delete database records', th: 'สร้างเว็บเซอร์วิสสำหรับเพิ่ม ดู แก้ไข และลบข้อมูล'},
      {en: 'Connect related data, such as customers and orders, and retrieve it together', th: 'เชื่อมข้อมูลที่เกี่ยวข้องกัน เช่น ลูกค้าและคำสั่งซื้อ แล้วเรียกดูพร้อมกัน'},
      {en: 'Build websites that get and display information from a web service', th: 'สร้างเว็บไซต์ที่ดึงข้อมูลจากเว็บเซอร์วิสมาแสดง'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=typescript'
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    logo: 'assets/images/js-ic.png',
    tint: '#d4a900',
    stars: 4,
    summary: {
      en: 'The programming language behind many interactive websites and web services.',
      th: 'ภาษาโปรแกรมที่อยู่เบื้องหลังเว็บไซต์และเว็บเซอร์วิสจำนวนมาก'
    },
    topics: [
      'Javascript Variables (Naming Rules, Scopes)',
      'Data types',
      'Data Structures (Map, Set, Array, ...)',
      'Loops and Iterations',
      'Control Flow (Exception Handling, Conditional Statements, ...)',
      'Functions',
      'Classes',
      'Modules (ES, CommonJS)',
      'Asynchronous JavaScript (Promise, Callback)'
    ],
    canBuild: [
      {en: 'Build web services to create, view, update, and delete database records', th: 'สร้างเว็บเซอร์วิสสำหรับเพิ่ม ดู แก้ไข และลบข้อมูล'},
      {en: 'Connect related data, such as customers and orders, and retrieve it together', th: 'เชื่อมข้อมูลที่เกี่ยวข้องกัน เช่น ลูกค้าและคำสั่งซื้อ แล้วเรียกดูพร้อมกัน'},
      {en: 'Build websites that get and display information from a web service', th: 'สร้างเว็บไซต์ที่ดึงข้อมูลจากเว็บเซอร์วิสมาแสดง'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=javascript'
  },
  {
    id: 'java',
    name: 'Java',
    category: 'backend',
    logo: 'assets/images/java-ic.png',
    tint: '#d9772b',
    stars: 5,
    summary: {
      en: 'A general-purpose language I use for web services and Android development.',
      th: 'ภาษาที่ผมใช้พัฒนาเว็บเซอร์วิสและแอป Android'
    },
    topics: [
      'Java Fundamentals (Data Structures, OOP (Classes), Packages, ...)',
      'Exception Handling',
      'Generics',
      'Build Tools (Maven, Gradle)',
      'ORM (JPA, JDBC)',
      'Web Frameworks (Spring, Spring Boot)',
      'Logging Frameworks (Log4J, LogBack)',
      'Testing (JUnit)'
    ],
    canBuild: [
      {en: 'Build web services to create, view, update, and delete database records', th: 'สร้างเว็บเซอร์วิสสำหรับเพิ่ม ดู แก้ไข และลบข้อมูล'},
      {en: 'Connect related data, such as customers and orders, and retrieve it together', th: 'เชื่อมข้อมูลที่เกี่ยวข้องกัน เช่น ลูกค้าและคำสั่งซื้อ แล้วเรียกดูพร้อมกัน'},
      {en: 'Connect mobile apps to online services', th: 'เชื่อมแอปมือถือกับบริการออนไลน์'},
      {en: 'Build websites that get and display information from a web service', th: 'สร้างเว็บไซต์ที่ดึงข้อมูลจากเว็บเซอร์วิสมาแสดง'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=java'
  },
  {
    id: 'kotlin',
    name: 'Kotlin',
    category: 'mobile',
    logo: 'assets/images/kotlin-ic.png',
    tint: '#8a5cd6',
    stars: 4,
    summary: {
      en: 'A language I use to build Android apps and server-side features.',
      th: 'ภาษาที่ผมใช้สร้างแอป Android และฟีเจอร์ฝั่งเซิร์ฟเวอร์'
    },
    topics: [
      'Fundamentals (Data Structures, OOP (Classes), Packages, ...)',
      'Exception Handling',
      'Build Tools (Maven, Gradle)',
      'ORM (JPA, JDBC)',
      'Web Frameworks (Spring Boot, Android)',
      'Logging Frameworks (Log4J, LogBack)',
      'Testing (JUnit)'
    ],
    canBuild: [
      {en: 'Build web services to create, view, update, and delete database records', th: 'สร้างเว็บเซอร์วิสสำหรับเพิ่ม ดู แก้ไข และลบข้อมูล'},
      {en: 'Connect related data, such as customers and orders, and retrieve it together', th: 'เชื่อมข้อมูลที่เกี่ยวข้องกัน เช่น ลูกค้าและคำสั่งซื้อ แล้วเรียกดูพร้อมกัน'},
      {en: 'Connect mobile apps to online services', th: 'เชื่อมแอปมือถือกับบริการออนไลน์'},
      {en: 'Build websites that get and display information from a web service', th: 'สร้างเว็บไซต์ที่ดึงข้อมูลจากเว็บเซอร์วิสมาแสดง'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=kotlin'
  },
  {
    id: 'flutter',
    name: 'Flutter',
    category: 'mobile',
    logo: 'assets/images/flutter-ic.svg',
    tint: '#2a7fd0',
    stars: 3,
    summary: {
      en: 'A toolkit I use to build mobile apps for Android and iPhone from one codebase.',
      th: 'เครื่องมือที่ผมใช้สร้างแอปมือถือสำหรับ Android และ iPhone จากโค้ดชุดเดียว'
    },
    topics: [
      'Fundamentals (Dart, Widgets, Stateless/Stateful)',
      'Layout and Theme (Material Design, ThemeData)',
      'State Management (ChangeNotifier, ValueNotifier)',
      'Navigation (Navigator, Routes)',
      'Network (HTTP, REST API, Socket.IO)',
      'Device Features (Image Picker, Video Player, Secure Storage)',
      'Testing (flutter_test)'
    ],
    canBuild: [
      {en: 'Build mobile app screens, such as a news feed and forms', th: 'สร้างหน้าจอแอปมือถือ เช่น หน้ารวมข่าวและแบบฟอร์ม'},
      {en: 'Connect mobile apps to online services', th: 'เชื่อมแอปมือถือกับบริการออนไลน์'},
      {en: 'Let users sign in and keep their session safe on the device', th: 'ทำระบบเข้าสู่ระบบและเก็บข้อมูลการเข้าใช้ไว้ในเครื่องอย่างปลอดภัย'},
      {en: 'Upload photos and play videos in the app', th: 'อัปโหลดรูปภาพและเล่นวิดีโอในแอป'},
      {en: 'Show new notifications in real time', th: 'แสดงการแจ้งเตือนใหม่แบบเรียลไทม์'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=flutter'
  },
  {
    id: 'dart',
    name: 'Dart',
    category: 'mobile',
    logo: 'assets/images/dart-ic.svg',
    tint: '#1389b5',
    stars: 3,
    summary: {
      en: 'The programming language behind Flutter, which I use to write how mobile apps work.',
      th: 'ภาษาโปรแกรมที่ใช้คู่กับ Flutter ผมใช้เขียนการทำงานของแอปมือถือ'
    },
    topics: [
      'Fundamentals (Variables, Functions, Collections)',
      'Null Safety',
      'OOP (Classes, Constructors, Mixins, Enums)',
      'Asynchronous (Future, async/await, Stream)',
      'JSON (jsonDecode, fromJson)',
      'Exception Handling (try, on, catch)',
      'Packages (pub.dev, pubspec.yaml)'
    ],
    canBuild: [
      {en: 'Write the logic behind mobile app screens', th: 'เขียนการทำงานเบื้องหลังหน้าจอแอปมือถือ'},
      {en: 'Get information from online services and prepare it for display', th: 'ดึงข้อมูลจากบริการออนไลน์และเตรียมข้อมูลเพื่อแสดงผล'},
      {en: 'Check what users enter before it is sent', th: 'ตรวจสอบข้อมูลที่ผู้ใช้กรอกก่อนส่ง'},
      {en: 'Handle errors and show clear messages to users', th: 'จัดการข้อผิดพลาดและแสดงข้อความที่ผู้ใช้เข้าใจง่าย'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=dart'
  },
  {
    id: 'sql-server',
    name: 'SQL Server',
    category: 'database',
    logo: 'assets/images/sql-server-ic.png',
    tint: '#c0504d',
    stars: 5,
    summary: {
      en: 'Tools for storing, finding, and managing information in a database.',
      th: 'เครื่องมือสำหรับจัดเก็บ ค้นหา และจัดการข้อมูลในฐานข้อมูล'
    },
    topics: [
      'Basic SQL Syntax (Keywords, Data types, Operators)',
      'Data Manipulation Language (Insert, Select, ...)',
      'Aggregate Queries (COUNT(...), SUM(...), ...)',
      'Data Constraints (UNIQUE Constraint, PRIMARY KEY Constraint, ...)',
      'SQL JOIN Queries',
      'Subquery',
      'Views'
    ],
    canBuild: [
      {en: 'Connect related information, such as customers and their orders', th: 'เชื่อมข้อมูลที่เกี่ยวข้องกัน เช่น ลูกค้ากับคำสั่งซื้อ'},
      {en: 'Find and summarize information to answer everyday business questions', th: 'ค้นหาและสรุปข้อมูลเพื่อตอบคำถามทางธุรกิจ'},
      {en: 'Use databases with applications written in different languages', th: 'ใช้ฐานข้อมูลร่วมกับแอปที่เขียนด้วยภาษาต่าง ๆ'}
    ]
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'database',
    logo: 'assets/images/mysql-ic.png',
    tint: '#2f7f98',
    stars: 5,
    summary: {
      en: 'Tools for storing, finding, and managing information in a database.',
      th: 'เครื่องมือสำหรับจัดเก็บ ค้นหา และจัดการข้อมูลในฐานข้อมูล'
    },
    topics: [
      'Basic SQL Syntax (Keywords, Data types, Operators)',
      'Data Manipulation Language (Insert, Select, ...)',
      'Aggregate Queries (COUNT(...), SUM(...), ...)',
      'Data Constraints (UNIQUE Constraint, PRIMARY KEY Constraint, ...)',
      'SQL JOIN Queries',
      'Subquery',
      'Views'
    ],
    canBuild: [
      {en: 'Connect related information, such as customers and their orders', th: 'เชื่อมข้อมูลที่เกี่ยวข้องกัน เช่น ลูกค้ากับคำสั่งซื้อ'},
      {en: 'Find and summarize information to answer everyday business questions', th: 'ค้นหาและสรุปข้อมูลเพื่อตอบคำถามทางธุรกิจ'},
      {en: 'Use databases with applications written in different languages', th: 'ใช้ฐานข้อมูลร่วมกับแอปที่เขียนด้วยภาษาต่าง ๆ'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=mysql'
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'database',
    logo: 'assets/images/postgresql-ic.png',
    tint: '#336791',
    stars: 4,
    summary: {
      en: 'Tools for storing and querying information used by an application.',
      th: 'เครื่องมือสำหรับจัดเก็บและเรียกดูข้อมูลที่แอปพลิเคชันใช้งาน'
    },
    topics: [
      'Basic SQL Syntax (Keywords, Data types, Operators)',
      'Data Manipulation Language (Insert, Select, ...)',
      'Aggregate Queries (COUNT(...), SUM(...), ...)',
      'Data Constraints (UNIQUE Constraint, PRIMARY KEY Constraint, ...)',
      'SQL JOIN Queries'
    ],
    canBuild: [
      {en: 'Connect related information, such as customers and their orders', th: 'เชื่อมข้อมูลที่เกี่ยวข้องกัน เช่น ลูกค้ากับคำสั่งซื้อ'},
      {en: 'Use databases with applications written in different languages', th: 'ใช้ฐานข้อมูลร่วมกับแอปที่เขียนด้วยภาษาต่าง ๆ'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=postgres'
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    logo: 'assets/images/git-ic.png',
    tint: '#e2562d',
    stars: 5,
    summary: {
      en: 'Tools for tracking code changes, collaborating, and safely combining work.',
      th: 'เครื่องมือสำหรับติดตามการแก้โค้ด ทำงานร่วมกัน และรวมงานอย่างปลอดภัย'
    },
    topics: [
      'GitHub CLI',
      'Repositories (Cloning, Pushing, Pulling, ...)',
      'Branching Basics',
      'Merge Strategies (Fast Forward (FF), Non-Fast Forward, Cherry Picking, ...)',
      'Working in a Team'
    ],
    canBuild: [
      {en: 'Keep a full history of code changes across different kinds of projects', th: 'เก็บประวัติการแก้โค้ดของโปรเจกต์หลายรูปแบบ'},
      {en: 'Store application code safely on GitHub', th: 'เก็บโค้ดของแอปอย่างปลอดภัยบน GitHub'},
      {en: 'Manage application code on GitHub', th: 'จัดการโค้ดของแอปบน GitHub'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories'
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'tools',
    logo: 'assets/images/dk-ic.png',
    tint: '#1d8fd8',
    stars: 4,
    summary: {
      en: 'Tools for packaging an app so it can run consistently across computers.',
      th: 'เครื่องมือสำหรับแพ็กแอปให้ทำงานเหมือนกันในทุกเครื่อง'
    },
    topics: [
      'Docker Desktop (Window)',
      'Structure of a Dockerfile',
      'Docker Compose (Files)',
      'Containers concept',
      'Shell Commands (Docker CLI)',
      'Volume Mounts',
      'Using Third Party Images (Databases, Frameworks)'
    ],
    canBuild: [
      {en: 'Run web applications and their databases together in containers', th: 'รันเว็บแอปและฐานข้อมูลร่วมกันในคอนเทนเนอร์'},
      {en: 'Package complete applications so they run the same on any computer', th: 'แพ็กแอปทั้งระบบให้ทำงานเหมือนกันในทุกเครื่อง'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=docker'
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'tools',
    logo: 'assets/images/ln-ic.png',
    tint: '#c99a16',
    stars: 4,
    summary: {
      en: 'Command-line tools for managing files, apps, and servers.',
      th: 'เครื่องมือบรรทัดคำสั่งสำหรับจัดการไฟล์ แอป และเซิร์ฟเวอร์'
    },
    topics: [
      'Command Line Basics',
      'File System Hierarchy',
      'Shell Scripting'
    ],
    canBuild: [
      {en: 'Run applications in Docker', th: 'รันแอปพลิเคชันด้วย Docker'},
      {en: 'Put applications online', th: 'นำแอปพลิเคชันขึ้นออนไลน์'},
      {en: 'Set up a web server for websites', th: 'ตั้งค่าเว็บเซิร์ฟเวอร์สำหรับเว็บไซต์'},
      {en: 'Run several applications on one server', th: 'ดูแลหลายแอปบนเซิร์ฟเวอร์เดียว'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories'
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    category: 'tools',
    logo: 'assets/images/gitlab-ic.png',
    tint: '#e8702a',
    stars: 4,
    summary: {
      en: 'A hosted code workspace for sharing changes and collaborating with a team.',
      th: 'พื้นที่เก็บโค้ดออนไลน์สำหรับแบ่งปันการแก้ไขและทำงานร่วมกับทีม'
    },
    topics: [
      'Git CLI',
      'Repositories (Cloning, Pushing, Pulling, ...)',
      'Branching Basics',
      'Merge Strategies (Fast Forward (FF), Non-Fast Forward, Cherry Picking, ...)',
      'Working in a Team'
    ],
    canBuild: [
      {en: 'Keep a full history of code changes across different kinds of projects', th: 'เก็บประวัติการแก้โค้ดของโปรเจกต์หลายรูปแบบ'},
      {en: 'Store application code safely on GitLab', th: 'เก็บโค้ดของแอปอย่างปลอดภัยบน GitLab'},
      {en: 'Manage application code on GitLab', th: 'จัดการโค้ดของแอปบน GitLab'}
    ],
    source: 'https://gitlab.com/thitikorn-nupan'
  },
  {
    id: 'jenkins',
    name: 'Jenkins',
    category: 'tools',
    logo: 'assets/images/jenkins-ic.png',
    tint: '#b5483f',
    stars: 3,
    summary: {
      en: 'A tool for automating software build and deployment steps.',
      th: 'เครื่องมือสำหรับทำให้ขั้นตอน build และ deploy เป็นอัตโนมัติ'
    },
    topics: [
      'CI/CD Principles (Syntax, Components, ...)',
      'Jenkins Architecture',
      'Installation and Configuration',
      'Version Control Systems (Git and GitHub, GitLab)',
      'Security and Credentials Management'
    ],
    canBuild: [
      {en: 'Run applications in Docker', th: 'รันแอปพลิเคชันด้วย Docker'},
      {en: 'Publish new versions of an application automatically', th: 'เผยแพร่แอปเวอร์ชันใหม่แบบอัตโนมัติ'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=jenkins'
  },
  {
    id: 'jira',
    name: 'Jira',
    category: 'tools',
    logo: 'assets/images/jira-ic.png',
    tint: '#2468d8',
    stars: 3,
    summary: {
      en: 'A project planning tool teams use to organize and track work.',
      th: 'เครื่องมือวางแผนโครงการที่ทีมใช้จัดระเบียบและติดตามงาน'
    },
    topics: [
      'The fundamental unit tracking work (Task, Bug, Story, Epic)',
      'A collection of issues for a specific goal or team.',
      'Visualizes workflow (Scrum/Kanban) for tasks.',
      'The lifecycle of an issue (To Do, In Progress, Done)'
    ],
    canBuild: [
      {en: 'Plan, track, and manage work together with a team', th: 'วางแผน ติดตาม และจัดการงานร่วมกับทีม'}
    ]
  },
  {
    id: 'strapi',
    name: 'Strapi',
    category: 'backend',
    logo: 'assets/images/strapi-ic.png',
    tint: '#5a50f0',
    stars: 4,
    summary: {
      en: 'A headless CMS for building web services with a ready-made admin panel.',
      th: 'Headless CMS สำหรับสร้างเว็บเซอร์วิสพร้อมหน้าผู้ดูแลระบบสำเร็จรูป'
    },
    topics: [
      'Content Modeling (Collection & Single Types, Components, Dynamic Zones)',
      'REST API (documentId, populate, Filters, Pagination)',
      'Relations (Linking existing records)',
      'Request Pipeline (Routes, Policies, Middlewares)',
      'Controllers & Services (Reusable business logic)',
      'Document Service API (CRUD, Draft & Publish, Locales)',
      'Auth & Security (Roles & Permissions, API Tokens, Secrets)',
      'Database (MySQL, MariaDB, PostgreSQL, SQLite)',
      'Media Storage (Local, S3, Cloudinary)',
      'Build & Deploy (develop, build, start, transfer)'
    ],
    canBuild: [
      {en: 'Build web services with an admin panel for managing content', th: 'สร้างเว็บเซอร์วิสพร้อมหน้าผู้ดูแลสำหรับจัดการเนื้อหา'},
      {en: 'Control what each role can see and do', th: 'กำหนดว่าผู้ใช้แต่ละบทบาทเห็นและทำอะไรได้บ้าง'},
      {en: 'Add a business\'s own rules on top of ready-made services', th: 'เพิ่มกฎเฉพาะของธุรกิจบนระบบสำเร็จรูป'},
      {en: 'Connect websites and mobile apps to the same web service', th: 'เชื่อมเว็บไซต์และแอปมือถือกับเว็บเซอร์วิสเดียวกัน'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=strapi'
  },
  {
    id: 'vue',
    name: 'Vue.js',
    category: 'frontend',
    logo: 'assets/images/vue-ic.png',
    tint: '#3fae7f',
    stars: 4,
    summary: {
      en: 'Tools for building fast, interactive websites from reusable components.',
      th: 'เครื่องมือสำหรับสร้างเว็บไซต์ที่รวดเร็วจาก component ที่ใช้ซ้ำได้'
    },
    topics: [
      'Composition API (script setup, ref, reactive)',
      'Computed & Watchers (computed, watch, watchEffect)',
      'Template Syntax (v-if, v-for, v-bind, v-on, v-model)',
      'Components (Props, Emits, Slots)',
      'Lifecycle Hooks (onMounted, onUnmounted, ...)',
      'Composables (Reusable logic)',
      'Vue Router (Dynamic Routes, Navigation Guards)',
      'State Management (Pinia)',
      'API Calls (Axios, Interceptors)',
      'Built-in Components (Transition, Teleport, KeepAlive)',
      'Tooling (Vite, TypeScript, Tailwind CSS)'
    ],
    canBuild: [
      {en: 'Build admin websites for managing users, content, and orders', th: 'สร้างเว็บหลังบ้านสำหรับจัดการผู้ใช้ เนื้อหา และคำสั่งซื้อ'},
      {en: 'Create reusable interface pieces shared across many pages', th: 'สร้างชิ้นส่วนหน้าจอที่ใช้ซ้ำได้หลายหน้า'},
      {en: 'Build forms that check information before it is sent', th: 'สร้างแบบฟอร์มที่ตรวจข้อมูลก่อนส่ง'},
      {en: 'Connect websites to online services and show live updates', th: 'เชื่อมเว็บไซต์กับบริการออนไลน์และแสดงข้อมูลล่าสุดทันที'}
    ],
    source: 'https://github.com/Thitikorn-Nupan?tab=repositories&q=vue'
  },
];
