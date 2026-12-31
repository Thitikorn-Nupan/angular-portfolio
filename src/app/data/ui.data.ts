/** Interface text in both languages. */
export const UI = {
  nav: {
    projects: {en: 'Projects', th: 'ผลงาน'},
    journey: {en: 'Journey', th: 'เส้นทาง'},
    skills: {en: 'Skills', th: 'ทักษะ'},
    contact: {en: 'Contact', th: 'ติดต่อ'},
    resume: {en: 'Resume', th: 'เรซูเม่'},
    switchLanguage: {en: 'เปลี่ยนเป็นภาษาไทย', th: 'Switch to English'},
    toDark: {en: 'Switch to dark mode', th: 'เปลี่ยนเป็นโหมดมืด'},
    toLight: {en: 'Switch to light mode', th: 'เปลี่ยนเป็นโหมดปกติ'},
    main: {en: 'Main navigation', th: 'เมนูหลัก'},
    skip: {en: 'Skip to content', th: 'ข้ามไปยังเนื้อหา'}
  },
  hero: {
    role: {en: 'Backend & Fullstack Developer', th: 'Backend & Fullstack Developer'},
    intro: {
      en: 'I am a software developer with more than 3 years of experience. I build web applications from start to finish: the screens people use, and the systems behind them that store and process information.',
      th: 'ผมเป็นนักพัฒนาซอฟต์แวร์ที่มีประสบการณ์มากกว่า 3 ปี สร้างเว็บแอปพลิเคชันได้ครบทั้งระบบ ตั้งแต่หน้าจอที่ผู้ใช้เห็น ไปจนถึงระบบเบื้องหลังที่เก็บและประมวล\u2060ผลข้อมูล'
    },
    projects: {en: 'See my projects', th: 'ดูผลงาน'},
    resume: {en: 'View resume', th: 'ดูเรซูเม่'},
    portrait: {en: 'Portrait of Thitikorn Nupan', th: 'ภาพถ่ายของ Thitikorn Nupan'},
    status: {en: 'Open to opportunities', th: 'เปิดรับโอกาสใหม่'},
    facts: [
      {
        label: {en: 'Experience', th: 'ประสบการณ์'},
        value: {en: '3+ years', th: '3+ ปี'},
        icon: 'M4 8h16v11.5H4zM9 8V4.5h6V8M4 13h16M12 11.8v2.4'
      },
      {
        label: {en: 'Based in', th: 'อยู่ที่'},
        value: {en: 'Full-time & Contract', th: 'ประจำ & สัญญาจ้าง'},
        icon: 'M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11ZM12 7.8a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4Z'
      }
    ],
    worksWith: {en: 'Works with', th: 'ใช้งานหลัก'}
  },
  projects: {
    title: {en: 'Selected projects', th: 'ผลงานที่คัดเลือก'},
    intro: {
      en: 'Applications I designed and built. Open one to see its screens and what it does.',
      th: 'แอปพลิเคชันที่ผมออกแบบและพัฒนา กดดูหน้าจอจริงและสิ่งที่แต่ละแอปทำได้'
    },
    open: {en: 'See the app screens', th: 'ดูหน้าจอแอป'},
    images: {en: 'video + {n} images', th: 'วิดีโอ + {n} ภาพ'},
    features: {en: 'What it does', th: 'แอปนี้ทำอะไรได้'},
    builtWith: {en: 'Built with', th: 'สร้างด้วย'},
    comingSoon: {en: 'Live demo coming soon', th: 'เว็บตัวอย่างจะเปิดเร็ว ๆ นี้'},
    visit: {en: 'Open live site', th: 'เปิดเว็บจริง'}
  },
  journey: {
    title: {en: 'Journey', th: 'เส้นทางของผม'},
    intro: {
      en: 'Every step has helped me build a stronger foundation in software development.',
      th: 'ทุกก้าวช่วยให้พื้นฐานด้านซอฟต์แวร์ของผมแข็งแรงขึ้น'
    },
    work: {en: 'Work experience', th: 'ประสบการณ์ทำงาน'},
    education: {en: 'Education', th: 'การศึกษา'},
    present: {en: 'Present', th: 'ปัจจุบัน'}
  },
  skills: {
    title: {en: 'I take care of every part of your app, from screen to data', th: 'ดูแลแอปของคุณได้\u2060ทุก\u2060ส่วน ตั้งแต่หน้าจอถึงข้อมูล'},
    intro: {
      en: 'This is how an app works, with the tools I use at each step. Select one to see what I can do with it.',
      th: 'นี่คือเส้นทางของแอปหนึ่งตัว และเครื่องมือที่ผมใช้ในแต่ละช่วง กด\u2060เพื่อดูว่าผมทำอะไรได้บ้าง'
    },
    topics: {en: 'Technical details', th: 'รายละเอียดทางเทคนิค'},
    topicsHint: {en: 'Not sure what a term means? Select it to search on Google.', th: 'ไม่คุ้นกับคำไหน กดเพื่อค้นหาใน Google ได้เลย'},
    canBuild: {en: 'What I can do with it', th: 'สิ่งที่ผมทำได้'},
    source: {en: 'View source code', th: 'ดูซอร์สโค้ด'},
    searchGoogle: {en: 'Search Google for', th: 'ค้นหาใน Google:'},
    rating: {en: 'out of 5, self-assessed', th: 'จาก 5 ประเมินด้วยตนเอง'}
  },
  /** The path through an app, told by what each part gives the people who use it. */
  skillStages: {
    screen: {
      heading: {en: 'People can use it right away', th: 'ผู้ใช้เปิดแล้วใช้เป็นทันที'},
      hint: {en: 'What people see and touch', th: 'สิ่งที่ผู้ใช้เห็นและกด'},
      frontend: {en: 'Websites (Frontend)', th: 'เว็บไซต์ (Frontend)'},
      mobile: {en: 'Phone apps (Mobile)', th: 'แอปมือถือ (Mobile)'}
    },
    system: {
      heading: {en: 'It works safely in the background', th: 'ระบบทำงานอย่างปลอดภัย'},
      hint: {en: 'What happens behind the screens', th: 'สิ่งที่ทำงานอยู่เบื้องหลัง'},
      backend: {en: 'Systems (Backend)', th: 'ระบบหลังบ้าน (Backend)'}
    },
    data: {
      heading: {en: 'Data stays complete and easy to find', th: 'ข้อมูลอยู่ครบ หาเจอเสมอ'},
      hint: {en: 'Where information is kept', th: 'ที่เก็บข้อมูลทั้งหมด'},
      database: {en: 'Storage (Database)', th: 'ฐานข้อมูล (Database)'}
    },
    teamwork: {
      heading: {en: 'A team can carry it on, and it is ready to go online', th: 'ทีมทำงานต่อได้ และ\u2060แอป\u2060พร้อมขึ้นออนไลน์'},
      hint: {en: 'Tools I use along the way (Tools)', th: 'เครื่องมือที่ใช้ตลอดเส้นทาง (Tools)'}
    }
  },
  gallery: {
    previous: {en: 'Previous screenshot', th: 'ภาพก่อนหน้า'},
    next: {en: 'Next screenshot', th: 'ภาพถัดไป'},
    enlarge: {en: 'See full image', th: 'ดูภาพเต็ม'},
    enlargeVideo: {en: 'Enlarge video', th: 'ขยายวิดีโอ'},
    error: {en: 'This could not be loaded.', th: 'โหลดไม่สำเร็จ'}
  },
  contact: {
    title: {en: 'Let’s connect', th: 'มาพูดคุยกัน'},
    intro: {
      en: 'Explore my work, get in touch, or read my resume.',
      th: 'ติดตามผลงาน ติดต่อ\u2060พูด\u2060คุย หรือดูเรซูเม่ของผม'
    },
    resumeHint: {en: 'My work history', th: 'ประวัติการทำงาน'},
    backToTop: {en: 'Back to top', th: 'กลับขึ้นด้านบน'}
  },
  resume: {
    gateTitle: {en: 'Enter the access code', th: 'กรอกรหัสเพื่อดูเรซูเม่'},
    gateText: {
      en: 'Enter the 4-digit code to continue to the resume preview.',
      th: 'กรอกรหัส 4 หลักเพื่อดำเนินการดูเอกสาร'
    },
    gateLabel: {en: '4-digit access code', th: 'รหัสเข้าถึง 4 หลัก'},
    gateError: {en: 'That code doesn’t match. Please try again.', th: 'รหัสไม่ถูกต้อง กรุณาลองอีกครั้ง'},
    view: {en: 'View resume', th: 'ดูเรซูเม่'},
    preview: {en: 'Resume', th: 'เรซูเม่'},
    loading: {en: 'Loading resume…', th: 'กำลังโหลดเรซูเม่…'},
    error: {
      en: 'The preview could not be loaded. Use Download PDF to view the document.',
      th: 'โหลดตัวอย่างไม่สำเร็จ กรุณากดดาวน์โหลด PDF เพื่อดูเอกสาร'
    },
    zoomIn: {en: 'Zoom in', th: 'ขยาย'},
    zoomOut: {en: 'Zoom out', th: 'ย่อ'},
    zoomReset: {en: 'Reset zoom', th: 'คืนค่าการซูม'},
    download: {en: 'Download PDF', th: 'ดาวน์โหลด PDF'},
    newTab: {en: 'Open in new tab', th: 'เปิดในแท็บใหม่'}
  },
  switching: {
    light: {en: 'Switching to light mode', th: 'กำลังเปลี่ยนเป็นโหมดปกติ'},
    dark: {en: 'Switching to dark mode', th: 'กำลังเปลี่ยนเป็นโหมดมืด'},
    wait: {en: 'Please wait a moment...', th: 'กรุณารอสักครู่...'}
  },
  close: {en: 'Close', th: 'ปิด'}
};
