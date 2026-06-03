import { Component, OnInit, OnDestroy, HostListener, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit, OnDestroy {
  constructor(private cdr: ChangeDetectorRef) { }

  // ── Dark mode ──────────────────────────────────────────────
  darkMode = false;
  toggleDark() {
    this.darkMode = !this.darkMode;
    document.documentElement.setAttribute('data-theme', this.darkMode ? 'dark' : 'light');
  }

  // ── Typing animation ───────────────────────────────────────
  typedText = '';
  private roles = ['Backend Engineer', 'Spring Boot Developer', 'Full Stack Engineer', 'GenAI Enthusiast'];
  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private typingTimer: any;

  private type() {
    const current = this.roles[this.roleIndex];
    if (this.isDeleting) {
      this.typedText = current.substring(0, this.charIndex - 1);
      this.charIndex--;
    } else {
      this.typedText = current.substring(0, this.charIndex + 1);
      this.charIndex++;
    }
    this.cdr.detectChanges();

    let delay = this.isDeleting ? 60 : 100;
    if (!this.isDeleting && this.charIndex === current.length) {
      delay = 1800;
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      delay = 400;
    }
    this.typingTimer = setTimeout(() => this.type(), delay);
  }

  // ── Active nav (IntersectionObserver) ─────────────────────
  activeSection = 'about';
  private observer!: IntersectionObserver;

  private initObserver() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          this.activeSection = e.target.id;
          this.cdr.detectChanges();
        }
      });
    }, { threshold: 0.35 });
    this.navLinks.forEach(link => {
      const el = document.getElementById(link.toLowerCase());
      if (el) this.observer.observe(el);
    });
  }

  // ── Scroll animations ──────────────────────────────────────
  private animObserver!: IntersectionObserver;
  private initAnimObserver() {
    this.animObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          this.animObserver.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.animate-on-scroll').forEach(el => this.animObserver.observe(el));
  }

  // ── Navbar scroll shadow ───────────────────────────────────
  navScrolled = false;
  @HostListener('window:scroll')
  onScroll() { this.navScrolled = window.scrollY > 20; }

  // ── Lifecycle ─────────────────────────────────────────────
  ngOnInit() {
    setTimeout(() => { this.type(); }, 600);
    setTimeout(() => { this.initObserver(); this.initAnimObserver(); }, 300);
  }

  ngOnDestroy() {
    clearTimeout(this.typingTimer);
    this.observer?.disconnect();
    this.animObserver?.disconnect();
  }

  // ── Nav ───────────────────────────────────────────────────
  menuOpen = false;
  toggleMenu() { this.menuOpen = !this.menuOpen; }
  closeMenu() { this.menuOpen = false; }
  navLinks = ['About', 'Experience', 'Skills', 'Projects', 'Education', 'Contact'];
  scrollTo(section: string) {
    document.getElementById(section.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    this.closeMenu();
  }

  // ── Data ──────────────────────────────────────────────────
  name = 'Priyansh Kamthan';
  summary = 'Building scalable, high-performance systems with Java & Spring Boot. 3+ years crafting enterprise-grade solutions in insurance tech, with a passion for clean architecture and GenAI integration.';

  contact = {
    email: 'priyansh.kamthan123@gmail.com',
    phone: '+91 9997126483',
    location: 'Noida, India',
    linkedin: 'https://linkedin.com/in/priyansh-kamthan',
    github: 'https://github.com/PriyanshKamthan',
    leetcode: 'https://leetcode.com/priyanshkamthan'
  };

  stats = [
    { value: '3+', label: 'Years Experience' },
    { value: '15+', label: 'REST APIs Built' },
    { value: '40%', label: 'Perf Improvement' },
    { value: '20+', label: 'Bugs Resolved' }
  ];

  experience = [
    {
      company: 'Cognizant Technology Solutions',
      role: 'Software Engineer',
      period: 'Mar 2023 – Present',
      project: 'Pacific Life Insurance – Full Stack Engineering',
      tech: ['Java', 'Spring Boot', 'Spring MVC', 'Microservices', 'Spring Security', 'Angular', 'MySQL', 'JPA/Hibernate', 'Azure', 'Gradle'],
      highlights: [
        "Developed and enhanced backend modules for a high-volume US insurance platform, contributing to policy management and order-processing workflows across multiple business domains.",
        "Designed, built, and maintained 15+ RESTful APIs consumed by frontend and QA teams, supporting faster feature delivery and cleaner integration contracts across services.",
        "Worked within a microservices architecture, contributing to inter-service communication, service boundary adherence, and maintaining stable API contracts across dependent services during feature development and production releases.",
        "Built Angular-based features including order booking workflows, implementing complex multi-step business rules and transactional processes with a focus on reliability and correctness.",
        "Improved application performance by tuning SQL queries, applying targeted database indexing, and refining JPA/Hibernate fetch strategies to reduce API response times under high-load conditions.",
        "Investigated and resolved 20+ production and UAT defects through systematic log analysis, debugging, and root-cause identification — improving application stability and reducing recurrence of critical issues.",
        "Collaborated with business analysts, QA engineers, and US-based stakeholders to deliver enhancements in an Agile environment, contributing to sprint planning, estimation, and release cycles.",
        "Managed source control and release workflows in Azure DevOps — PR tracking, release branching, build monitoring, and environment promotions (Dev → UAT → Prod)."
      ]
    },
    {
      company: 'InfyU Labs Pvt. Ltd.',
      role: 'Android Developer Intern',
      period: 'Apr 2022 – Jan 2023',
      project: 'Android Applications',
      tech: ['Android Development', 'Java', 'Firebase', 'Auth', 'Realtime DB', 'Storage', 'REST APIs', 'SQLite'],
      highlights: [
        'Built Android applications consuming REST APIs and Firebase backend services (Auth, Realtime DB, Storage)',
        'Optimized data-fetching and local caching logic, reducing app load time by ~30% and improving UI responsiveness'
      ]
    }
  ];

  skills = [
    {
      category: 'Backend',
      items: [
        { name: 'Java', icon: 'devicon-java-plain' },
        { name: 'Spring Boot', icon: 'devicon-spring-plain' },
        { name: 'Spring MVC', icon: 'devicon-spring-plain' },
        { name: 'Spring Security', icon: 'devicon-spring-plain' },
        { name: 'JPA/Hibernate', icon: 'devicon-hibernate-plain' },
        { name: 'REST APIs', icon: 'devicon-fastapi-plain' },
        { name: 'Microservices', icon: 'devicon-docker-plain' }
      ]
    },
    {
      category: 'Frontend',
      items: [
        { name: 'Angular', icon: 'devicon-angularjs-plain' },
        { name: 'TypeScript', icon: 'devicon-typescript-plain' },
        { name: 'JavaScript', icon: 'devicon-javascript-plain' },
        { name: 'HTML', icon: 'devicon-html5-plain' },
        { name: 'CSS/SCSS', icon: 'devicon-css3-plain' }
      ]
    },
    {
      category: 'Databases',
      items: [
        { name: 'MySQL', icon: 'devicon-mysql-plain' },
        { name: 'SQLite', icon: 'devicon-sqlite-plain' },
        { name: 'Redis', icon: 'devicon-redis-plain' }
      ]
    },
    {
      category: 'Cloud & Messaging',
      items: [
        { name: 'Azure DevOps', icon: 'devicon-azure-plain' },
        { name: 'Apache Kafka', icon: 'devicon-apachekafka-original' },
        { name: 'Git', icon: 'devicon-git-plain' },
        { name: 'GitHub', icon: 'devicon-github-original' }
      ]
    },
    {
      category: 'GenAI',
      items: [
        { name: 'OpenAI APIs', icon: 'devicon-openai-plain' },
        { name: 'Prompt Engineering', icon: 'devicon-python-plain' },
        { name: 'RAG', icon: 'devicon-python-plain' },
        { name: 'Embeddings', icon: 'devicon-python-plain' }
      ]
    },
    {
      category: 'Tools',
      items: [
        { name: 'Postman', icon: 'devicon-postman-plain' },
        { name: 'Maven', icon: 'devicon-maven-plain' },
        { name: 'Gradle', icon: 'devicon-gradle-plain' },
        { name: 'Android', icon: 'devicon-android-plain' }
      ]
    }
  ];

  projects = [
    {
      name: 'InventoryPro',
      subtitle: 'Enterprise Inventory & Sales Management System',
      tech: ['Java 21', 'Spring Boot 3', 'Spring Security', 'JWT', 'MySQL', 'JPA/Hibernate', 'Angular 20+', 'iText PDF'],
      description: 'Full-stack inventory management system actively deployed and used by a retail business for daily operations.',
      highlights: [
        "Built a production-oriented full-stack inventory platform covering product, customer, supplier, sales & purchase management with a clean layered architecture and DTO-based REST APIs.",
        "Implemented JWT auth, role-based access control (Admin/Employee), soft delete/restore, paginated search, centralized exception handling, and Swagger documentation.",
        "Engineered core business logic — multi-item transaction processing, automatic stock updates, complete audit trail across 5 movement types, transaction reversal with double-reversal prevention, and PDF invoice generation.",
        "Leveraged AI tools (ChatGPT, Claude) to accelerate architecture decisions, code generation, and debugging."
      ],
      github: 'https://github.com/PriyanshKamthan'
    },
    {
      name: 'Friend',
      subtitle: 'Social Media Application',
      tech: ['Android', 'Java', 'Firebase', 'SQLite'],
      description: 'Android social media application with full authentication, posts, likes, comments, and profiles.',
      highlights: [
        'Integrated Firebase backend — Auth, Realtime DB, Storage',
        'Local caching with SQLite for improved performance and offline access'
      ],
      github: 'https://github.com/PriyanshKamthan'
    }
  ];

  education = {
    degree: 'B.Tech – Computer Science Engineering (AIML)',
    university: 'Galgotias University',
    year: '2023',
    cgpa: '8.1',
    class12: '91.6%',
    class10: 'CGPA 10'
  };
}
