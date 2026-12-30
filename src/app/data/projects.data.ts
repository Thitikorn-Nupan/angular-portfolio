import {Localized} from '../core/language.service';

export interface Screenshot {
  /** The picture, or what a video shows before it starts. */
  src: string;
  video?: string;
  caption: Localized;
}

export interface Project {
  id: string;
  name: string;
  category: Localized;
  summary: Localized;
  logo: string;
  /** The same app on a computer and on a phone, shown in device frames. */
  cover: {desktop: string; mobile: string};
  /** What people can do with the app, in plain words. */
  features: Localized[];
  /** Main technologies, shown after the features. */
  stack: string[];
  /** Full list in the dialog. Each topic links to a Google search. */
  topics: string[];
  stars: number;
  screenshots: Screenshot[];
  /** Add the address here when the app is hosted again. Without it the site shows "Coming soon". */
  liveUrl?: string;
}

const shots = (folder: string, files: [file: string, en: string, th: string][]) =>
  files.map(([file, en, th]) => ({src: `assets/images/${folder}${file}`, caption: {en, th}}));

/** A short recording of the app being used, at twice the real speed. */
const demo = (name: string): Screenshot => ({
  src: `assets/videos/${name}.webp`,
  video: `assets/videos/${name}.mp4`,
  caption: {en: 'Video: using the app', th: 'วิดีโอ: ตัวอย่างการใช้งาน'}
});

const cover = (name: string) => ({
  desktop: `assets/images/covers/${name}-desktop.webp`,
  mobile: `assets/images/covers/${name}-mobile.webp`
});

export const PROJECTS: Project[] = [
  {
    id: 'perfume-shop',
    name: 'Perfume Shop',
    category: {en: 'E-commerce', th: 'อีคอมเมิร์ซ'},
    summary: {
      en: 'An online perfume store with product browsing, checkout, order tracking, and store management.',
      th: 'ร้านน้ำหอมออนไลน์ ครบตั้งแต่เลือกสินค้า ชำระเงิน ติดตามคำสั่งซื้อ ไปจนถึงระบบจัดการร้าน'
    },
    logo: 'assets/images/app-logos/perfume-shop.webp',
    cover: cover('perfume-shop'),
    features: [
      {en: 'Customers search, choose a size, and pay by card or PromptPay', th: 'ลูกค้าค้นหาสินค้า เลือกขนาด และจ่ายด้วยบัตรหรือพร้อมเพย์'},
      {en: 'Customers follow the status of their orders', th: 'ลูกค้าติดตามสถานะคำสั่งซื้อได้'},
      {en: 'The store manages products, prices, and stock', th: 'ร้านจัดการสินค้า ราคา และสต็อก'},
      {en: 'The store exports sales reports to PDF and Excel', th: 'ร้านส่งออกรายงานยอดขายเป็น PDF และ Excel'}
    ],
    stack: ['Angular', 'Strapi', 'Node.js', 'MySQL', 'Stripe'],
    topics: [
      'Strapi 5', 'Node.js', 'TypeScript', 'REST API', 'JWT Authentication', 'Roles & Permissions',
      'MySQL Database', 'Relations Tables', 'Stripe Payments', 'PromptPay', 'Product Variants & Stock',
      'Angular 17', 'Angular Route Guards', 'HTTP Interceptors', 'Reactive Forms', 'RxJS Observable',
      'PDF & Excel Export', 'Bootstrap 5'
    ],
    stars: 5,
    screenshots: [demo('perfume-shop'), ...shots('perfumes-shop-v2/', [
      ['15-search-category-english.jpg', 'Search and categories', 'ค้นหาและหมวดหมู่'],
      ['03-product-detail-reviews.jpg', 'Product detail and reviews', 'รายละเอียดสินค้าและรีวิว'],
      ['16-product-size-selection.jpg', 'Size selection', 'เลือกขนาดสินค้า'],
      ['04-shopping-cart.jpg', 'Shopping cart', 'ตะกร้าสินค้า'],
      ['05-checkout-promptpay.jpg', 'Checkout with PromptPay', 'ชำระเงินด้วยพร้อมเพย์'],
      ['06-payment-methods.jpg', 'Payment methods', 'วิธีชำระเงิน'],
      ['07-customer-orders.jpg', 'Customer orders', 'คำสั่งซื้อของลูกค้า'],
      ['08-admin-product-inventory.jpg', 'Admin: product inventory', 'หลังบ้าน: คลังสินค้า'],
      ['09-admin-product-variants.jpg', 'Admin: product variants', 'หลังบ้าน: ตัวเลือกสินค้า'],
      ['14-admin-sku-pricing-stock.jpg', 'Admin: SKU pricing and stock', 'หลังบ้าน: ราคาและสต็อก'],
      ['10-admin-categories.jpg', 'Admin: categories', 'หลังบ้าน: หมวดหมู่'],
      ['11-admin-sales-orders.jpg', 'Admin: sales orders', 'หลังบ้าน: ยอดขายและคำสั่งซื้อ'],
      ['12-sales-report-export.jpg', 'Admin: sales report export', 'หลังบ้าน: ส่งออกรายงานยอดขาย'],
      ['13-admin-member-orders.jpg', 'Admin: member orders', 'หลังบ้าน: คำสั่งซื้อของสมาชิก'],
      ['01-login.jpg', 'Login', 'เข้าสู่ระบบ']
    ])]
  },
  {
    id: 'reviews-book',
    name: 'Reviews Book',
    category: {en: 'Books & reviews', th: 'หนังสือและรีวิว'},
    summary: {
      en: 'A book review app where readers browse, rate, and review books, with statistics for admins.',
      th: 'แอปรีวิวหนังสือที่ผู้อ่านค้นหา ให้คะแนน และเขียนรีวิวได้ พร้อมหน้าสถิติสำหรับผู้ดูแล'
    },
    logo: 'assets/images/app-logos/reviews-book.webp',
    cover: cover('reviews-book'),
    features: [
      {en: 'Readers find books by name or category', th: 'ผู้อ่านค้นหาหนังสือตามชื่อหรือหมวดหมู่'},
      {en: 'Readers rate books and write reviews', th: 'ผู้อ่านให้คะแนนและเขียนรีวิว'},
      {en: 'Admins manage books and reviews', th: 'ผู้ดูแลจัดการหนังสือและรีวิว'},
      {en: 'Admins see review statistics as charts', th: 'ผู้ดูแลดูสถิติรีวิวเป็นกราฟ'}
    ],
    stack: ['Angular', 'Strapi', 'Node.js', 'MySQL', 'Tailwind CSS'],
    topics: [
      'Strapi 5', 'Node.js', 'TypeScript', 'REST API', 'JWT Authentication', 'Refresh Token Cookies',
      'Roles & Permissions', 'MySQL Database', 'Relations Tables', 'File Upload',
      'Angular 17', 'Lazy Loading Routes', 'Angular Route Guards', 'HTTP Interceptors', 'RxJS Observable',
      'Apache ECharts', 'Dark Mode', 'Tailwind CSS'
    ],
    stars: 5,
    screenshots: [demo('reviews-book'), ...shots('reviews-book-v2/', [
      ['02-category-filter.jpg', 'Category filter', 'กรองตามหมวดหมู่'],
      ['03-book-detail-write-review.jpg', 'Book detail and review form', 'รายละเอียดหนังสือและฟอร์มรีวิว'],
      ['04-review-history.jpg', 'Review history', 'ประวัติการรีวิว'],
      ['05-dark-mode.jpg', 'Dark mode', 'โหมดมืด'],
      ['06-admin-statistics.jpg', 'Admin: review statistics', 'หลังบ้าน: สถิติรีวิว'],
      ['07-admin-statistics-calendar-categories.jpg', 'Admin: calendar and categories', 'หลังบ้าน: ปฏิทินและหมวดหมู่'],
      ['08-admin-manage-books.jpg', 'Admin: manage books', 'หลังบ้าน: จัดการหนังสือ'],
      ['09-admin-edit-book.jpg', 'Admin: edit a book', 'หลังบ้าน: แก้ไขหนังสือ'],
      ['10-admin-manage-reviews.jpg', 'Admin: manage reviews', 'หลังบ้าน: จัดการรีวิว'],
      ['11-login.jpg', 'Login', 'เข้าสู่ระบบ'],
      ['12-register-validation.jpg', 'Registration validation', 'ตรวจข้อมูลตอนสมัครสมาชิก'],
      ['13-mobile-catalog.jpg', 'Mobile: catalog', 'มือถือ: รายการหนังสือ'],
      ['14-mobile-menu.jpg', 'Mobile: menu', 'มือถือ: เมนู'],
      ['15-mobile-statistics.jpg', 'Mobile: statistics', 'มือถือ: สถิติ']
    ])]
  },
  {
    id: 'maintenance-system',
    name: 'Maintenance System',
    category: {en: 'Management', th: 'จัดการงาน'},
    summary: {
      en: 'A dormitory maintenance app for billing repair work and managing residents, rooms, and service companies.',
      th: 'ระบบแจ้งซ่อมบำรุงหอพัก ออกใบแจ้งหนี้ค่า\u2060ซ่อม และจัดการผู้พักอาศัย ห้องพัก และบริษัทผู้ให้บริการ'
    },
    logo: 'assets/images/app-logos/maintenance.webp',
    cover: cover('maintenance'),
    features: [
      {en: 'Admins bill repair jobs and print the invoice as a PDF', th: 'ผู้ดูแลออกใบแจ้งหนี้ค่าซ่อมและพิมพ์เป็น PDF'},
      {en: 'Admins export income reports to PDF and Excel', th: 'ผู้ดูแลส่งออกรายงานรายได้เป็น PDF และ Excel'},
      {en: 'Admins manage residents, rooms, and service companies', th: 'ผู้ดูแลจัดการผู้พักอาศัย ห้องพัก และบริษัทผู้ให้บริการ'},
      {en: 'Residents log in to see their own invoices', th: 'ผู้พักอาศัยเข้าสู่ระบบเพื่อดูใบแจ้งหนี้ของตัวเอง'}
    ],
    stack: ['Angular', 'Spring Boot', 'MySQL', 'Bootstrap'],
    topics: [
      'Spring Boot 3', 'Spring Security', 'JWT Authentication', 'Roles & Permissions', 'Spring Data JDBC', 'REST API',
      'Handler Exceptions', 'MySQL Database', 'Relations Tables', 'Email Confirmation', 'PDF & Excel Export',
      'Angular 17', 'Angular Route Guards', 'HTTP Interceptors', 'Reactive Forms', 'RxJS Observable', 'Bootstrap 5'
    ],
    stars: 5,
    screenshots: [demo('maintenance'), ...shots('maintenance-system-v2/', [
      ['02-invoice-detail.jpg', 'Invoice detail', 'รายละเอียดใบแจ้งหนี้'],
      ['03-invoice-pdf.jpg', 'Invoice as PDF', 'ใบแจ้งหนี้แบบ PDF'],
      ['04-income-report.jpg', 'Income report', 'รายงานสรุปรายได้'],
      ['05-new-invoice.jpg', 'Create an invoice', 'สร้างใบแจ้งหนี้'],
      ['06-maintenance-history.jpg', 'Maintenance history', 'ประวัติงานซ่อม'],
      ['07-companies.jpg', 'Service companies', 'บริษัทผู้ให้บริการ'],
      ['08-new-company.jpg', 'Add a company', 'เพิ่มบริษัท'],
      ['09-users.jpg', 'Residents and admins', 'ผู้พักอาศัยและผู้ดูแล'],
      ['10-edit-user.jpg', 'Edit a resident', 'แก้ไขข้อมูลผู้พักอาศัย'],
      ['11-rooms.jpg', 'Rooms', 'ห้องพัก'],
      ['12-my-invoices.jpg', 'Resident: my invoices', 'ผู้พักอาศัย: ใบแจ้งหนี้ของฉัน'],
      ['13-account-settings.jpg', 'Account settings', 'ตั้งค่าบัญชี'],
      ['14-login.jpg', 'Login', 'เข้าสู่ระบบ'],
      ['15-mobile-history.jpg', 'Mobile: maintenance history', 'มือถือ: ประวัติงานซ่อม'],
      ['16-mobile-invoices.jpg', 'Mobile: invoices', 'มือถือ: ใบแจ้งหนี้'],
      ['17-mobile-menu.jpg', 'Mobile: menu', 'มือถือ: เมนู']
    ])]
  }
];
