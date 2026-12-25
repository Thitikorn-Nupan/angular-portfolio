import { Component } from '@angular/core';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent {

  protected details : {
    id : string,
    header : string,
    totalStart : number[],
    skills : string,
    experiences : string,
    href : string ,
    label : string ,
    imagesDemo? : string[] ,
    activeImageIndex? : number,
    isImageLoading? : boolean,
    isImageExpanded? : boolean,
    imageLoadComplete? : boolean,
    imageMinimumDelayPassed? : boolean,
    extraHref? : {
      href : string ,
      label : string ,
    },
    disableResource? : boolean
  } []

  constructor() {
    this.details = [
      {
        id : 'portfolioModal1',
        header :'Spring & Spring boot',
        totalStart : this.getArrayNumber(5),
        skills : `  [
                    "Spring Core (Configures , CDI & SID ,AOP , MVC , Beans Annotations)" , 
                    "Spring Security" , 
                    "Microservice" , 
                    "Spring Cloud (Eureka , Gitbackend servers)" , 
                    "Spring Data (JPA , JDBC , MongoDB)" , 
                    "Spring MVC (JSP Servlet)" , 
                    "Testing (JUnit , Mockito)" 
                    ]
        `,
        experiences : `
                    [
                    "Build web services to create, view, update, and delete database records" , 
                    "Connect related data, such as customers and orders, and retrieve it together" , 
                    "Protect accounts and control who can access each feature" , 
                    "Connect services so larger applications can work together" , 
                    "Build websites that get and display information from a web service" , 
                    "Connect Android apps to online services"
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=spring-boot',
        label : '"https://github.com/thitikorn-nupan"',
      }
      ,
      {
        id : 'portfolioModal2',
        header :'Android studio',
        totalStart : this.getArrayNumber(4),
        skills : `  [
                    "Fundamentals (kotlin/Java OOP , Tools/IDEs , Gradle)" , 
                    "App Components (Activity/Activity Lifecycle , Intent , Services , ... )" , 
                    "Layout (Linear , Relative , Constraint , Frame , ... )" , 
                    "Elements (TextView , Fragments , Dialogs , Toast , Drawer , ... )" , 
                    "Architecture and Design (MVC)" , 
                    "Network (Volley)" 
                    ]
        `,
        experiences : `
                    [
                    "Build Android app screens and connect them to online services" , 
                    "Create mobile apps that send and receive information online" , 
                    "Create mobile apps that save and update information in a database" , 
                    "Build mobile apps that save information directly on the device" 
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=android',
        label : '"https://github.com/thitikorn-nupan"',
      }
      ,
      {
        id : 'portfolioModal3',
        header :'Node (Js & Ts)',
        totalStart : this.getArrayNumber(5),
        skills : `  [
                    "Node.js Core" , 
                    "Modules (Common JS , ES)" , 
                    "Global Install & Local Install" , 
                    "NPM" , 
                    "Using Logging (Winston)" , 
                    "Asynchronous (Promise , Async & Await)" , 
                    "Working with files (__dirname,__filename)" , 
                    "Working with APIs (http & express module )" , 
                    "Working with Database (Sequelize , Mongoose)" , 
                    "Environment variables" , 
                    "Template Engines (ejs)" 
                    ]
        `,
        experiences : `
                    [
                    "Build web services to create, view, update, and delete database records" , 
                    "Connect related data, such as customers and orders, and retrieve it together" , 
                    "Protect accounts and control who can access each feature" , 
                    "Build websites that get and display information from a web service" 
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=node',
        label : '"https://github.com/thitikorn-nupan"',
      }
      ,
      {
        id : 'portfolioModal4',
        header :'Angular',
        totalStart : this.getArrayNumber(5),
        skills : `  [
                    "Typescript Basics (Structural Typing , Type Inference , ...)" , 
                    "Angular CLI (Angular Basics , ng commands , ...)" , 
                    "Forms (ReactiveFormsModule , Template-Driven Forms , Dynamic Forms , ...)" , 
                    "Template (Data & Property & Attribute & Two-way Binding , Input output , ...)" , 
                    "Built-in directives (Structural Directives , ...)" , 
                    "Routing (Router links , Route Guards)" ,
                    "Unit Testing" ,
                    "RxJS Basics (Observer Pattern , Observable lifecycle , ...)" ,
                    "Security (HTTP Vulnerabilities , ...)" 
                    ]
        `,
        experiences : `
                    [
                    "Build many web applications & rest apis for crud database" , 
                    "Build many web applications & apply with many frameworks (Spring Boot , Node.js , Docker)" , 
                    "Build web applications & apply with private rest api (Spring  security & JWT)" 
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=angular',
        label : '"https://github.com/thitikorn-nupan"',
      }
      ,
      {
        id : 'portfolioModal5',
        header :'React (Js & Ts)',
        totalStart : this.getArrayNumber(3),
        skills : `  [
                    "Typescript Basics (Structural Typing , Type Inference , ...)" , 
                    "React CLI" , 
                    "Hooks (useState , useEffect , ...)" , 
                    "Built-in directives (Structural Directives , ...)" , 
                    "Routing" ,
                    "Forms" ,
                    "API Calls" ,
                    "Security (HTTP Vulnerabilities , ...)" 
                    ]
        `,
        experiences : `
                    [
                    "Build many web applications & rest apis for crud database" , 
                    "Build many web applications & apply with many frameworks (Spring Boot , Node.js , Docker)" , 
                    "Build web applications & apply with private rest api (Spring  security & JWT)" 
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=react',
        label : '"https://github.com/thitikorn-nupan"',
      }
      ,
      {
        id : 'portfolioModal6',
        header :'TypeScript',
        totalStart : this.getArrayNumber(4),
        skills : `  [
                    "Typescript Types (Primitive & Object & Other Types)" , 
                    "Combining Types (Type Union)" , 
                    "Data Structures (Map , Set , Array , ...)" , 
                    "Loops and Iterations" , 
                    "Functions (Overloading , Typing)" , 
                    "Asynchronous Typescript (Promise , Callback)" 
                    "Interfaces" , 
                    "Classes" , 
                    "Generics" 
                    ]
        `,
        experiences : `
                    [
                    "Build web services to create, view, update, and delete database records" , 
                    "Connect related data, such as customers and orders, and retrieve it together" , 
                    "Build websites that get and display information from a web service" 
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=typescript',
        label : '"https://github.com/thitikorn-nupan"',
      }
      ,
      {
        id : 'portfolioModal7',
        header :'JavaScript',
        totalStart : this.getArrayNumber(4),
        skills : `  [
                    "Javascript Variables (Naming Rules , Scopes)" , 
                    "Data types" , 
                    "Data Structures (Map , Set , Array , ...)" , 
                    "Loops and Iterations" , 
                    "Control Flow (Exception Handling , Conditional Statements , ...)" , 
                    "Functions" , 
                    "Classes" , 
                    "Modules (ES , CommonJS)" , 
                    "Asynchronous JavaScript (Promise , Callback)" 
                    ]
        `,
        experiences : `
                    [
                    "Build web services to create, view, update, and delete database records" , 
                    "Connect related data, such as customers and orders, and retrieve it together" , 
                    "Build websites that get and display information from a web service" 
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=javascript',
        label : '"https://github.com/thitikorn-nupan"',
      }
      ,
      {
        id : 'portfolioModal8',
        header :'Java',
        totalStart : this.getArrayNumber(5),
        skills : `  [
                    "Java Fundamentals (Data Structures , OOP (Classes) , Packages , ...)" , 
                    "Exception Handling" , 
                    "Generics" , 
                    "Build Tools (Maven , Gradle)" , 
                    "ORM (JPA , JDBC)" , 
                    "Web Frameworks (Spring , Spring Boot)" , 
                    "Logging Frameworks (Log4J , LogBack)" , 
                     "Testing (JUnit)" 
                    ]
        `,
        experiences : `
                    [
                    "Build web services to create, view, update, and delete database records" , 
                    "Connect related data, such as customers and orders, and retrieve it together" , 
                    "Connect mobile apps to online services" , 
                    "Build websites that get and display information from a web service" 
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=java',
        label : '"https://github.com/thitikorn-nupan"',
      }
      ,
      {
        id : 'portfolioModal9',
        header :'Kotlin',
        totalStart : this.getArrayNumber(4),
        skills : `  [
                    "Fundamentals (Data Structures , OOP (Classes) , Packages , ...)" , 
                    "Exception Handling" , 
                    "Build Tools (Maven , Gradle)" , 
                    "ORM (JPA , JDBC)" , 
                    "Web Frameworks (Spring Boot , Android)" , 
                    "Logging Frameworks (Log4J , LogBack)" , 
                    "Testing (JUnit)" 
                    ]
        `,
        experiences : `
                    [
                    "Build web services to create, view, update, and delete database records" , 
                    "Connect related data, such as customers and orders, and retrieve it together" , 
                    "Connect mobile apps to online services" , 
                    "Build websites that get and display information from a web service" 
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=kotlin',
        label : '"https://github.com/thitikorn-nupan"',
      }
      ,
      {
        id : 'portfolioModal10',
        header :'SQL Server',
        totalStart : this.getArrayNumber(5),
        skills : `  [
                    "Basic SQL Syntax (Keywords , Data types , Operators)" , 
                    "Data Manipulation Language (Insert , Select , ...)" , 
                    "Aggregate Queries (COUNT(...) , SUM(...) , ...)" , 
                    "Data Constraints (UNIQUE Constraint , PRIMARY KEY Constraint , ...)" , 
                    "SQL JOIN Queries" , 
                    "Subquery" , 
                    "Views" 
                    ]
        `,
        experiences : `
                    [
                    "Connect related information, such as customers and their orders" , 
                    "Find and summarize information to answer everyday business questions" , 
                    "Use databases with applications written in different languages" 
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=mysql',
        label : '"https://github.com/thitikorn-nupan"',
      }
      ,
      {
        id : 'portfolioModal11',
        header :'MySQL',
        totalStart : this.getArrayNumber(5),
        skills : `  [
                    "Basic SQL Syntax (Keywords , Data types , Operators)" , 
                    "Data Manipulation Language (Insert , Select , ...)" , 
                    "Aggregate Queries (COUNT(...) , SUM(...) , ...)" , 
                    "Data Constraints (UNIQUE Constraint , PRIMARY KEY Constraint , ...)" , 
                    "SQL JOIN Queries" , 
                    "Subquery" , 
                    "Views" 
                    ]
        `,
        experiences : `
                    [
                    "Connect related information, such as customers and their orders" , 
                    "Find and summarize information to answer everyday business questions" , 
                    "Use databases with applications written in different languages" 
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=mysql',
        label : '"https://github.com/thitikorn-nupan"',
      }
      ,
      {
        id : 'portfolioModal12',
        header :'PostgreSQL',
        totalStart : this.getArrayNumber(4),
        skills : `  [
                    "Basic SQL Syntax (Keywords , Data types , Operators)" , 
                    "Data Manipulation Language (Insert , Select , ...)" , 
                    "Aggregate Queries (COUNT(...) , SUM(...) , ...)" , 
                    "Data Constraints (UNIQUE Constraint , PRIMARY KEY Constraint , ...)" , 
                    "SQL JOIN Queries" , 
                    ]
        `,
        experiences : `
                    [
                    "Connect related information, such as customers and their orders" , 
                    "Use databases with applications written in different languages" 
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=mysql',
        label : '"https://github.com/thitikorn-nupan"',
      }
      ,
      {
        id : 'portfolioModal13',
        header :'Git',
        totalStart : this.getArrayNumber(5),
        skills : `  [
                    "GitHub CLI" , 
                    "Repositories (Cloning , Pushing , Pulling , ...)" , 
                    "Branching Basics" , 
                    "Merge Strategies (Fast Forward (FF) , Non-Fast Forward , Cherry Picking , ...)" , 
                    "Working in a Team" , 
                     ]
        `,
        experiences : `
                    [
                    "Apply to many frameworks (Spring boot , Node.js , Angular , ...)" , 
                    "Remote application to Github server" , 
                    "Manage application on Github server" 
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories',
        label : '"https://github.com/thitikorn-nupan"',
      }
      ,
      {
        id : 'portfolioModal14',
        header :'Docker',
        totalStart : this.getArrayNumber(4),
        skills : `  [
                    "Docker Desktop (Window)" , 
                    "Structure of a Dockerfile" , 
                    "Docker Compose (Files)" , 
                    "Containers concept" , 
                    "Shell Commands (Docker CLI)" , 
                    "Volume Mounts" , 
                     "Using Third Party Images (Databases , Frameworks)" 
                     ]
        `,
        experiences : `
                    [
                    "Build many web applications & rest apis for crud database on  containers" , 
                    "Build many web applications & apply with many frameworks on containers (Spring Boot , Node.js , ...)" 
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=docker',
        label : '"https://github.com/thitikorn-nupan"',
      }
      ,
      {
        id : 'portfolioModal15',
        header :'Linux (Ubuntu)',
        totalStart : this.getArrayNumber(4),
        skills : `  [
                    "Command Line Basics" , 
                    "File System Hierarchy" , 
                    "Shell Scripting" 
                    ]
        `,
        experiences : `
                    [
                    "Apply with Docker" , 
                    "Deploy Applications" , 
                    "Setup Apache for static website" , 
                    "Manage Port Applications" 
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories',
        label : '"https://github.com/thitikorn-nupan"',
      },
      {
        id : 'portfolioModal16',
        header :'Perfumes Shop',
        totalStart : this.getArrayNumber(5),
        // Spring & Angular
        skills : `  [
                    "Spring security" , 
                    "JWT Authentication" , 
                    "Rules & Authorities" , 
                    "Time Expiry JWT" , 
                    "JDBC Template & JPA Hibernate" , 
                    "Handler Exceptions" , 
                    "MySQL Database" , 
                    "Relations Tables" , 
                    "APIs Strip For Payments" , 
                    "Transfer Files" , 
                    "HTTP Protocol" , 
                    "Angular Route guards" , 
                    "Reactive Forms" ,
                    "Routing" ,
                    "Observable" ,
                    "Bootstrap 5" ,
                    "Files" ,
                    "Parents & Child Components" 
                    ]
        `,
        experiences : `
                    [

                    ]
        `,
        href:'http://www.thitikorn-nupan.com/app/ecommerce/',
        label : '"www.thitikorn-nupan.com/app/ecommerce/"',
        imagesDemo: [
          // Storefront: catalog, category search, Thai / English, and product variants.
          'assets/images/perfumes-shop-v2/02-product-catalog.jpg',
          'assets/images/perfumes-shop-v2/15-search-category-english.jpg',
          'assets/images/perfumes-shop-v2/03-product-detail-reviews.jpg',
          'assets/images/perfumes-shop-v2/16-product-size-selection.jpg',
          // Customer: cart quantities, checkout, payment options, and order tracking.
          'assets/images/perfumes-shop-v2/04-shopping-cart.jpg',
          'assets/images/perfumes-shop-v2/05-checkout-promptpay.jpg',
          'assets/images/perfumes-shop-v2/06-payment-methods.jpg',
          'assets/images/perfumes-shop-v2/07-customer-orders.jpg',
          // Admin: product editing, per-SKU pricing / stock, and categories.
          'assets/images/perfumes-shop-v2/08-admin-product-inventory.jpg',
          'assets/images/perfumes-shop-v2/09-admin-product-variants.jpg',
          'assets/images/perfumes-shop-v2/14-admin-sku-pricing-stock.jpg',
          'assets/images/perfumes-shop-v2/10-admin-categories.jpg',
          // Admin: sales totals, PDF / Excel report preview, and member order history.
          'assets/images/perfumes-shop-v2/11-admin-sales-orders.jpg',
          'assets/images/perfumes-shop-v2/12-sales-report-export.jpg',
          'assets/images/perfumes-shop-v2/13-admin-member-orders.jpg',
          'assets/images/perfumes-shop-v2/01-login.jpg',
        ]
      },
      {
        id : 'portfolioModal17',
        header :'Reviews Book',
        totalStart : this.getArrayNumber(5),
        skills : `  [
                    "Spring security" , 
                    "JWT Authentication" , 
                    "Rules & Authorities" , 
                    "Time Expiry JWT" , 
                    "JPA Hibernate" , 
                    "Handler Exceptions" , 
                    "MySQL Database" , 
                    "Relations Tables" , 
                    "Transfer Files" , 
                    "HTTP Protocol" , 
                    "Template-driven Forms" ,
                    "Routing" ,
                    "Observable" ,
                    "Tailwind Flowbite" ,
                    "Files" ,
                    "Parents & Child Components" 
                    ]
        `,
        experiences : `
                    [

                    ]
        `,
        href:'http://www.thitikorn-nupan.com/app/reviews-book/',
        label : '"www.thitikorn-nupan.com/app/reviews-book/"',
        imagesDemo: [
          // Readers: catalog, category filter, book reviews with the review form, history, and dark mode.
          'assets/images/reviews-book-v2/01-book-catalog.jpg',
          'assets/images/reviews-book-v2/02-category-filter.jpg',
          'assets/images/reviews-book-v2/03-book-detail-write-review.jpg',
          'assets/images/reviews-book-v2/04-review-history.jpg',
          'assets/images/reviews-book-v2/05-dark-mode.jpg',
          // Admin: review statistics, book management and editing, and review moderation.
          'assets/images/reviews-book-v2/06-admin-statistics.jpg',
          'assets/images/reviews-book-v2/07-admin-statistics-calendar-categories.jpg',
          'assets/images/reviews-book-v2/08-admin-manage-books.jpg',
          'assets/images/reviews-book-v2/09-admin-edit-book.jpg',
          'assets/images/reviews-book-v2/10-admin-manage-reviews.jpg',
          // Account: login and registration validation.
          'assets/images/reviews-book-v2/11-login.jpg',
          'assets/images/reviews-book-v2/12-register-validation.jpg',
          // Mobile layouts.
          'assets/images/reviews-book-v2/13-mobile-catalog.jpg',
          'assets/images/reviews-book-v2/14-mobile-menu.jpg',
          'assets/images/reviews-book-v2/15-mobile-statistics.jpg',
        ]
      },
      {
        id : 'portfolioModal18',
        header :'Maintenance System',
        totalStart : this.getArrayNumber(5),
        skills : `  [
                    "Spring security" , 
                    "JWT Authentication" , 
                    "Rules & Authorities" , 
                    "Time Expiry JWT" , 
                    "JPA Hibernate" , 
                    "Handler Exceptions" , 
                    "MySQL Database" , 
                    "Relations Tables" , 
                    "HTTP Protocol" , 
                    "Template-driven Forms" ,
                    "Routing" ,
                    "Observable" ,
                    "Bootstrap 5" ,
                    "Parents & Child Components" 
                    ]
        `,
        experiences : `
                    [

                    ]
        `,
        href:'http://www.thitikorn-nupan.com/app/mentenance-system/',
        label : '"www.thitikorn-nupan.com/app/mentenance-system"',
        imagesDemo: [
        'assets/images/mst-e1.jpeg',
        'assets/images/mst-e2.jpeg',
        'assets/images/mst-e3.jpeg',
        'assets/images/mst-e4.jpeg',
        'assets/images/mst-e5.jpeg',
        'assets/images/mst-e6.jpeg',
        'assets/images/mst-e7.jpeg',
        'assets/images/mst-e8.jpeg',
        'assets/images/mst-e9.jpeg',
        'assets/images/mst-e10.jpeg',
        'assets/images/mst-e11.jpeg',
        'assets/images/mst-e12.jpeg',
        'assets/images/mst-e13.jpeg',
        'assets/images/mst-e14.jpeg',
        'assets/images/mst-e15.jpeg',
        'assets/images/mst-e16.jpeg',
        'assets/images/mst-e17.jpeg',
      ]
      },
      {
        id : 'portfolioModal19',
        header :'REST API\'s Free',
        totalStart : this.getArrayNumber(5),
        skills : `  [
                    "JDBC Template" , 
                    "Handler Exceptions" , 
                    "MySQL Database" , 
                    "Relations Tables" , 
                    "Microservices" , 
                    "Parent & Child Modules" , 
                    "HTTP Protocol" 
                    ]
        `,
        experiences : `
                    [
                    ]
        `,
        href:'assets/pdf/doc-rest-api.pdf',
        label : '"Document (PDF)Document (PDF)"',
        extraHref : {
          href:'http://www.thitikorn-nupan.com/app/example/',
          label : '"www.thitikorn-nupan.com/app/example"',
        },
      },
      {
        id : 'portfolioModal20',
        header :'GitLab',
        totalStart : this.getArrayNumber(4),
        skills : `  [
                    "Git CLI" , 
                    "Repositories (Cloning , Pushing , Pulling , ...)" , 
                    "Branching Basics" , 
                    "Merge Strategies (Fast Forward (FF) , Non-Fast Forward , Cherry Picking , ...)" , 
                    "Working in a Team" , 
                     ]
        `,
        experiences : `
                    [
                    "Apply to many frameworks (Spring boot , Node.js , Angular , ...)" , 
                    "Remote application to Gitlab server" , 
                    "Manage application on Gitlab server" 
                    ]
        `,
        href:'https://gitlab.com/thitikorn-nupan',
        label : '"https://gitlab.com/thitikorn-nupan"',
      },
      {
        id : 'portfolioModal21',
        header :'Jenkins',
        totalStart : this.getArrayNumber(3),
        skills : `  [
                    "CI/CD Principles (Syntax , Components , ...)" , 
                    "Jenkins Architecture" , 
                    "Installation and Configuration" , 
                    "Version Control Systems (Git and GitHub , GitLab)" , 
                    "Security and Credentials Management"  
                    ]
        `,
        experiences : `
                    [
                    "Apply with Docker" , 
                    "Auto Deploy Applications"  
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=jenkins',
        label : '"https://github.com/thitikorn-nupan"',
      },
      {
        id : 'portfolioModal22',
        header :'Jira',
        totalStart : this.getArrayNumber(3),
        skills : `  [
                    "The fundamental unit tracking work (Task, Bug , Story , Epic)" , 
                    "A collection of issues for a specific goal or team." , 
                    "Visualizes workflow (Scrum/Kanban) for tasks." , 
                    "The lifecycle of an issue (To Do, In Progress, Done)" 
                    ]
        `,
        experiences : `
                    [
                    "Used by teams to plan, track, and manage any type of work, especially in Agile development"  
                    ]
        `,
        href:'',
        label : '',
        disableResource:true
      },
      {
        id : 'portfolioModal23',
        header :'Strapi',
        totalStart : this.getArrayNumber(4),
        skills : `  [
                    "Content Modeling (Collection & Single Types , Components , Dynamic Zones)" , 
                    "REST API (documentId , populate , Filters , Pagination)" , 
                    "Relations (Linking existing records)" , 
                    "Request Pipeline (Routes , Policies , Middlewares)" , 
                    "Controllers & Services (Reusable business logic)" , 
                    "Document Service API (CRUD , Draft & Publish , Locales)" , 
                    "Auth & Security (Roles & Permissions , API Tokens , Secrets)" , 
                    "Database (MySQL , MariaDB , PostgreSQL , SQLite)" , 
                    "Media Storage (Local , S3 , Cloudinary)" , 
                    "Build & Deploy (develop , build , start , transfer)"
                    ]
        `,
        experiences : `
                    [
                    "Build web services with an admin panel for managing content" , 
                    "Control what each role can see and do" , 
                    "Add custom business rules on top of ready-made APIs" , 
                    "Connect websites and mobile apps to the same web service"
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=strapi',
        label : '"https://github.com/thitikorn-nupan"',
      },
      {
        id : 'portfolioModal24',
        header :'Vue.js',
        totalStart : this.getArrayNumber(4),
        skills : `  [
                    "Composition API (script setup , ref , reactive)" , 
                    "Computed & Watchers (computed , watch , watchEffect)" , 
                    "Template Syntax (v-if , v-for , v-bind , v-on , v-model)" , 
                    "Components (Props , Emits , Slots)" , 
                    "Lifecycle Hooks (onMounted , onUnmounted , ...)" , 
                    "Composables (Reusable logic)" , 
                    "Vue Router (Dynamic Routes , Navigation Guards)" , 
                    "State Management (Pinia)" , 
                    "API Calls (Axios , Interceptors)" , 
                    "Built-in Components (Transition , Teleport , KeepAlive)" , 
                    "Tooling (Vite , TypeScript , Tailwind CSS)"
                    ]
        `,
        experiences : `
                    [
                    "Build admin websites for managing users, content, and orders" , 
                    "Create reusable interface pieces shared across many pages" , 
                    "Build forms that check information before it is sent" , 
                    "Connect websites to online services and show live updates"
                    ]
        `,
        href:'https://github.com/Thitikorn-Nupan?tab=repositories&q=vue',
        label : '"https://github.com/thitikorn-nupan"',
      }

    ]
  }

  private getArrayNumber(length : number): number[] {
    return Array(length).fill(0) // This will create [0, 0, 0, 0, 0],
  }

  protected getPlainSummary(index: number): string {
    const summaries = [
      'Tools for building secure web services and connecting applications to databases and mobile apps.',
      'Tools and concepts I use to build Android apps and connect them to online services.',
      'A JavaScript and TypeScript toolkit for building web services and working with data.',
      'Tools for building interactive websites, forms, and web applications.',
      'Tools for creating interactive websites from reusable interface pieces.',
      'A safer way to write JavaScript that helps catch mistakes while building an app.',
      'The programming language behind many interactive websites and web services.',
      'A general-purpose language I use for web services and Android development.',
      'A language I use to build Android apps and server-side features.',
      'Tools for storing, finding, and managing information in a database.',
      'Tools for storing, finding, and managing information in a database.',
      'Tools for storing and querying information used by an application.',
      'Tools for tracking code changes, collaborating, and safely combining work.',
      'Tools for packaging an app so it can run consistently across computers.',
      'Command-line tools for managing files, apps, and servers.',
      'An online perfume store with product browsing, checkout, orders, and store management.',
      'A book review app where readers can browse and share reviews.',
      'A maintenance app for recording and managing service work.',
      'A sample web service with API documentation and a working example.',
      'A hosted code workspace for sharing changes and collaborating with a team.',
      'A tool for automating software build and deployment steps.',
      'A project planning tool teams use to organize and track work.',
      'A headless CMS for building web services with a ready-made admin panel.',
      'Tools for building fast, interactive websites from reusable components.'
    ];
    return summaries[index] ?? 'A closer look at the tools and work behind this profile.';
  }

  protected getSkillLogo(index: number): string {
    const logos = [
      'spring-boot-ic.png', 'android-studio-ic.png', 'node-js-ic.png', 'ng-ic.png',
      'react-ic.png', 'ts-ic.png', 'js-ic.png', 'java-ic.png', 'kotlin-ic.png',
      'sql-server-ic.png', 'mysql-ic.png', 'postgresql-ic.png', 'git-ic.png',
      'dk-ic.png', 'ln-ic.png', 'perfume-shop-app-ic.png', 'review-books-app-ic.png',
      'maintenance-app-ic.png', 'rest-app-ic.png', 'gitlab-ic.png', 'jenkins-ic.png', 'jira-ic.png',
      'strapi-ic.png', 'vue-ic.png'
    ];
    return `assets/images/${logos[index] ?? 'me.png'}`;
  }

  protected getActiveImageIndex(detail: { imagesDemo?: string[], activeImageIndex?: number }): number {
    return detail.activeImageIndex ?? 0;
  }

  protected previousImage(detail: { imagesDemo?: string[], activeImageIndex?: number, isImageLoading?: boolean }): void {
    if (!detail.imagesDemo?.length || detail.isImageLoading) return;
    this.startImageLoading(detail);
    detail.activeImageIndex = this.getActiveImageIndex(detail) === 0
      ? detail.imagesDemo.length - 1
      : this.getActiveImageIndex(detail) - 1;
  }

  protected nextImage(detail: { imagesDemo?: string[], activeImageIndex?: number, isImageLoading?: boolean }): void {
    if (!detail.imagesDemo?.length || detail.isImageLoading) return;
    this.startImageLoading(detail);
    detail.activeImageIndex = (this.getActiveImageIndex(detail) + 1) % detail.imagesDemo.length;
  }

  protected selectImage(detail: { imagesDemo?: string[], activeImageIndex?: number, isImageLoading?: boolean }, index: number): void {
    if (!detail.imagesDemo || detail.isImageLoading || index < 0 || index >= detail.imagesDemo.length) return;
    detail.activeImageIndex = index;
  }

  protected toggleImageExpanded(detail: { isImageExpanded?: boolean }): void {
    detail.isImageExpanded = !detail.isImageExpanded;
  }

  private startImageLoading(detail: {
    isImageLoading?: boolean;
    imageLoadComplete?: boolean;
    imageMinimumDelayPassed?: boolean;
  }): void {
    detail.isImageLoading = true;
    detail.imageLoadComplete = false;
    detail.imageMinimumDelayPassed = false;

    setTimeout(() => {
      detail.imageMinimumDelayPassed = true;
      this.finishImageLoading(detail);
    }, 2000);
  }

  protected imageLoaded(detail: {
    isImageLoading?: boolean;
    imageLoadComplete?: boolean;
    imageMinimumDelayPassed?: boolean;
  }): void {
    detail.imageLoadComplete = true;
    this.finishImageLoading(detail);
  }

  private finishImageLoading(detail: {
    isImageLoading?: boolean;
    imageLoadComplete?: boolean;
    imageMinimumDelayPassed?: boolean;
  }): void {
    if (detail.imageLoadComplete && detail.imageMinimumDelayPassed) {
      detail.isImageLoading = false;
    }
  }

  protected getResourceLabel(label: string): string {
    const resource = label.replace(/^"|"$/g, '').trim().toLowerCase();

    if (resource.includes('document') || resource.endsWith('.pdf')) return 'Open PDF document';
    if (resource.includes('github.com')) return 'Open GitHub repository';
    if (resource.includes('gitlab.com')) return 'Open GitLab repository';
    if (resource.startsWith('http')) return 'Open website';

    return label.replace(/^"|"$/g, '').trim() || 'Open resource';
  }

  protected getResourceUrl(label: string): string {
    return label.replace(/"/g, '').trim();
  }
}
