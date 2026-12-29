import {Localized} from '../core/language.service';

export interface Screenshot {
  src: string;
  caption: Localized;
}

export interface Project {
  id: string;
  name: string;
  category: Localized;
  summary: Localized;
  logo: string;
  cover: string;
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
    cover: 'assets/images/covers/perfume-shop.webp',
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
    screenshots: shots('perfumes-shop-v2/', [
      ['02-product-catalog.jpg', 'Product catalog', 'รายการสินค้า'],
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
    ])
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
    cover: 'assets/images/covers/reviews-book.webp',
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
    screenshots: shots('reviews-book-v2/', [
      ['01-book-catalog.jpg', 'Book catalog', 'รายการหนังสือ'],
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
    ])
  },
  {
    id: 'maintenance-system',
    name: 'Maintenance System',
    category: {en: 'Management', th: 'จัดการงาน'},
    summary: {
      en: 'A maintenance app for recording service work and managing members, companies, and invoices.',
      th: 'ระบบซ่อมบำรุงสำหรับบันทึกงานบริการ จัดการสมาชิก บริษัท และใบแจ้งหนี้'
    },
    logo: 'assets/images/app-logos/maintenance.webp',
    cover: 'assets/images/covers/maintenance.webp',
    features: [
      {en: 'Staff record repair jobs by type of work', th: 'พนักงานบันทึกงานซ่อมแยกตามประเภท'},
      {en: 'Staff look up past jobs and invoices', th: 'พนักงานค้นดูประวัติงานและใบแจ้งหนี้'},
      {en: 'Admins manage members and service companies', th: 'ผู้ดูแลจัดการสมาชิกและบริษัทผู้ให้บริการ'}
    ],
    stack: ['Angular', 'Spring Boot', 'MySQL', 'Bootstrap'],
    topics: [
      'Spring Security', 'JWT Authentication', 'Rules & Authorities', 'Time Expiry JWT', 'JPA Hibernate',
      'Handler Exceptions', 'MySQL Database', 'Relations Tables', 'HTTP Protocol', 'Template-driven Forms',
      'Routing', 'Observable', 'Bootstrap 5', 'Parents & Child Components'
    ],
    stars: 5,
    screenshots: Array.from({length: 17}, (_, i) => ({
      src: `assets/images/mst-e${i + 1}.jpeg`,
      caption: {en: 'App screen', th: 'หน้าจอแอป'}
    }))
  }
];
