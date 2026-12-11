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
                    "Build rest api for crud many database" , 
                    "Build rest api for crud many relations table of database (One to Many , ...)" , 
                    "Build rest api for crud and work with spring security & jwt" , 
                    "Build rest api for crud and work with spring clouds (Eureka server, Gitbackend)" , 
                    "Build wep applications work with rest api" , 
                    "Build rest api for crud and work with mobile application (Android app)"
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
                    "Build many mobile apps for learning about components" , 
                    "Build many mobile apps work with rest api" , 
                    "Build mobile apps work with rest api for crud mysql" , 
                    "Build mobile app work for crud sqlite" 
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
                    "Build rest api for crud many database" , 
                    "Build rest api for crud many relations table of database (One to Many , ...)" , 
                    "Build rest api for crud and work with security & jwt" , 
                    "Build wep applications work with rest api" 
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
                    "Build rest api for crud many database" , 
                    "Build rest api for crud many relations table of database (One to  Many , ...)" , 
                    "Build wep applications work with rest api" 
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
                    "Build rest api for crud many database" , 
                    "Build rest api for crud many relations table of database (One to  Many , ...)" , 
                    "Build wep applications work with rest api" 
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
                    "Build rest api for crud many database" , 
                    "Build rest api for crud many relations table of database (One to Many , ...)" , 
                    "Build rest api for mobile applications" , 
                    "Build wep applications work with rest api" 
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
                    "Build rest api for crud many database" , 
                    "Build rest api for crud many relations table of database (One to Many , ...)" , 
                    "Build rest api for mobile applications" , 
                    "Build wep applications work with rest api" 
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
                    "Build many sql relations (One to One , One to Many , ...)" , 
                    "Build many sql statement for fix some business problems" , 
                    "Build many sql work with many programing languages" 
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
                    "Build many sql relations (One to One , One to Many , ...)" , 
                    "Build many sql statement for fix some business problems" , 
                    "Build many sql work with many programing languages" 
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
                    "Build many sql relations (One to One , One to Many , ...)" , 
                    "Build many sql work with many programing languages" 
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
          'assets/images/rw-e1.jpeg',
          'assets/images/rw-e2.jpeg',
          'assets/images/rw-e3.jpeg',
          'assets/images/rw-e4.jpeg',
          'assets/images/rw-e5.jpeg',
          'assets/images/rw-e6.jpeg',
          'assets/images/rw-e7.jpeg',
          'assets/images/rw-e8.jpeg',
          'assets/images/rw-e9.jpeg',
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
      }

    ]
  }

  private getArrayNumber(length : number): number[] {
    return Array(length).fill(0) // This will create [0, 0, 0, 0, 0],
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
