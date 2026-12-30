import { useState, useEffect } from 'react';
import { ChevronDown, BarChart3, Database, Workflow, Network, Cloud, TrendingUp, ShieldCheck, GitBranch, ClipboardCheck, Table, BookOpen, Mail, Phone, Menu, Linkedin, ExternalLink, X } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [selectedProject, setSelectedProject] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'summary', 'experience', ...(projects.length > 0 ? ['projects'] : []), 'skills', 'education', ...(papers.length > 0 ? ['papers'] : []), ...(certifications.length > 0 ? ['certifications'] : []), 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const summary = "Senior Business Intelligence Developer with 15+ years of experience architecting enterprise BI solutions, scalable data warehouses, and automated reporting systems using Power BI, SQL, DAX, SSIS, SSAS and Azure. Delivered end-to-end ETL pipelines, dimensional models, predictive analytics and enterprise dashboards across 3 organisations, strengthening data quality, reporting reliability and operational intelligence. Led and mentored a team of 4 data analysts, driving BI modernisation, performance optimisation, regulatory compliance and strategic decision-making.";

  const experience = [
    {
      company: "AMDARI",
      role: "Business Intelligence Developer / Data Consultant",
      location: "United Kingdom",
      dates: "Jul 2025 - Present",
      highlights: [
        "Architected end-to-end BI solutions using Power BI, SQL, DAX and Python, translating complex business requirements into scalable reporting frameworks and actionable insights.",
        "Executed advanced statistical analysis, predictive modelling, forecasting and performance benchmarking to identify business trends, operational risks and improvement opportunities.",
        "Refined DAX calculations, Power Query transformations, data models and automated refresh workflows to improve dashboard efficiency and streamline reporting processes.",
        "Enforced data governance and GDPR compliance through row-level security (RLS), role-based permissions, data validation and access controls.",
        "Orchestrated BI solution deployments using Git, Azure DevOps, CI/CD pipelines and version control, ensuring controlled releases and operational continuity.",
        "Directed BI development activities across project delivery, technical enhancements and production support, aligning technical specifications and KPIs with business objectives.",
        "Evaluated emerging BI technologies, resolved complex reporting issues and implemented process improvements to strengthen analytical capabilities and data accessibility."
      ]
    },
    {
      company: "FINTRAK Software Solutions",
      role: "BI Developer (Team Lead)",
      location: "",
      dates: "Feb 2018 - Jun 2025",
      highlights: [
        "Architected enterprise BI reporting solutions using Power BI, SSRS and SSAS, delivering strategic insights across 4 business functions: operations, risk management, audit and regulatory compliance.",
        "Engineered dimensional data warehouses, data marts, star schemas, SSAS Tabular models and multidimensional OLAP cubes using SQL Server, T-SQL, DAX and MDX.",
        "Modernised legacy reporting infrastructure by integrating data sources, automating manual reporting workflows and consolidating spreadsheet-based processes into centralised enterprise BI platforms.",
        "Supervised a team of 4 junior data analysts, overseeing technical development, workload allocation, effort estimation, technical reviews and professional development.",
        "Strengthened database structures, SQL query execution, reporting architecture and data processing workflows to support scalable BI solutions and efficient enterprise reporting.",
        "Established enterprise BI development and data governance standards through source-to-target mappings, data dictionaries, data lineage, technical documentation and standard operating procedures.",
        "Led system integration testing, user acceptance testing (UAT) and analytical quality assurance, validating data integration, reporting accuracy and regulatory compliance before production deployment.",
        "Expanded self-service analytics and regulatory reporting capabilities through executive KPI dashboards, stakeholder engagement, specialist BI consultancy and end-user training."
      ]
    },
    {
      company: "Adroit Consulting Limited",
      role: "BI Developer / ETL & Application Support Analyst",
      location: "",
      dates: "Jun 2011 - Jan 2018",
      highlights: [
        "Designed advanced T-SQL queries, stored procedures, database views and enterprise reporting solutions using SQL Server and Eclipse BIRT, supporting operational and management reporting.",
        "Developed and maintained ETL pipelines using SSIS and Talend, integrating, transforming and loading data from heterogeneous source systems into structured reporting environments.",
        "Enhanced data quality and integrity through source-system validation, data reconciliation, anomaly detection, root cause analysis and ETL debugging.",
        "Optimised SQL Server database objects, query performance and scheduled data processing, resolving production incidents and ensuring BI system availability and operational continuity."
      ]
    }
  ];

  const projects: { title: string; subtitle: string; category: string; highlights: string[] }[] = [
    {
      title: "NHS Patient Flow & Waiting List Analytics",
      subtitle: "SQL Server · SSIS · Power BI",
      category: "Healthcare BI",
      highlights: [
        "Engineered an end-to-end healthcare BI solution using NHS Referral to Treatment (RTT) datasets, SQL Server, SSIS and Power BI, integrating ETL pipelines, data transformation and interactive performance dashboards.",
        "Analysed patient waiting times, treatment backlogs and specialty-level performance, benchmarking NHS Trusts against the national 18-week RTT target to identify service delivery gaps."
      ]
    },
    {
      title: "Credit Monitoring & Risk Analytics",
      subtitle: "SQL Server · SSAS Tabular · Power BI · SSRS",
      category: "Risk Analytics",
      highlights: [
        "Architected an integrated credit risk analytics solution using SQL Server, SSAS Tabular, Power BI and SSRS, developing semantic models and enterprise reporting dashboards.",
        "Developed KPI frameworks across 5 credit risk dimensions: loan exposure, overdue facilities, repayment performance, portfolio movements and credit risk indicators, enabling data-driven risk assessment."
      ]
    }
  ];

  const skillCategories = [
    {
      icon: BarChart3,
      title: "Business Intelligence & Enterprise Reporting",
      skills: ["Power BI", "DAX", "Power Query", "SSRS", "SSAS Tabular", "SSAS Multidimensional", "OLAP Cubes", "MDX", "Eclipse BIRT", "Data Visualisation", "Dashboard Development", "KPI Reporting", "Self-Service Analytics", "Reporting Automation", "Strategic & Operational Intelligence", "Audit & Regulatory Reporting"]
    },
    {
      icon: Database,
      title: "Database Development & Administration",
      skills: ["SQL Server", "SQL", "T-SQL", "PostgreSQL", "Oracle", "PL/SQL", "Stored Procedures", "Database Views", "Query Optimisation", "Database Administration", "Performance Tuning", "Systems Monitoring"]
    },
    {
      icon: Workflow,
      title: "ETL & Data Integration",
      skills: ["SSIS", "Azure Data Factory (ADF)", "Python", "Talend", "ETL/ELT Pipelines", "Data Extraction", "Data Transformation", "Data Loading", "Data Integration", "ETL Debugging"]
    },
    {
      icon: Network,
      title: "Data Warehousing & Modelling",
      skills: ["Data Warehouse Architecture", "Dimensional Modelling", "Star Schema", "Fact Tables", "Dimension Tables", "Data Marts", "Semantic Modelling", "Entity Relationships"]
    },
    {
      icon: Cloud,
      title: "Cloud & Data Platforms",
      skills: ["Microsoft Azure", "Azure Synapse Analytics", "Snowflake"]
    },
    {
      icon: TrendingUp,
      title: "Statistical & Advanced Analytics",
      skills: ["Statistical Analysis", "Predictive Modelling", "Forecasting", "Trend Analysis", "Performance Benchmarking", "Anomaly Detection", "Analytical Quality Assurance"]
    },
    {
      icon: ShieldCheck,
      title: "Data Governance & Quality",
      skills: ["Information Governance", "Data Governance", "Row-Level Security (RLS)", "Access Controls", "GDPR Compliance", "Data Collection", "Data Validation", "Data Reconciliation", "Metadata Management", "Data Lineage"]
    },
    {
      icon: GitBranch,
      title: "DevOps & BI Systems Development",
      skills: ["Git", "GitHub", "Azure DevOps", "CI/CD Pipelines", "Version Control", "Change Management", "Release Management", "BI Systems Development & Enhancement", "System Testing", "User Acceptance Testing (UAT)", "Software Debugging", "Root Cause Analysis", "Technical Documentation"]
    },
    {
      icon: ClipboardCheck,
      title: "Technical Project Management",
      skills: ["Requirements Gathering", "Project Planning & Delivery", "Workload Management", "Technical Evaluation & Tool Selection", "Service Improvement", "End-User Training & Support"]
    },
    {
      icon: Table,
      title: "Data Analysis",
      skills: ["Advanced Microsoft Excel", "Power Pivot", "VBA", "Macros", "PivotTables", "PivotCharts", "VLOOKUP", "XLOOKUP", "SUMIFS", "COUNTIFS", "Nested IF", "Conditional Formatting", "Data Manipulation"]
    },
    {
      icon: BookOpen,
      title: "Currently Learning",
      skills: ["Microsoft Fabric"]
    }
  ];

  const education = [
    {
      school: "University of Hertfordshire",
      degree: "Master of Science (MSc) in Data Science & Analytics",
      location: "United Kingdom",
      dates: "2024",
      details: ""
    },
    {
      school: "Ogun State University",
      degree: "Bachelor of Science (BSc) in Computer Science",
      location: "Ago-Iwoye, Nigeria",
      dates: "2001",
      details: ""
    }
  ];
  const papers: { title: string; publication: string; year: string; link: string }[] = [];

  const certifications: { title: string; platform: string; description: string; link: string }[] = [
    { title: "Microsoft PL-300 Power BI Data Analyst Training", platform: "Microsoft", description: "Completed", link: "" },
    { title: "Data Engineering Nanodegree", platform: "Udacity", description: "Completed", link: "" },
    { title: "Implement Data Engineering Solutions Using Microsoft Fabric", platform: "Microsoft", description: "In Progress", link: "" },
    { title: "Microsoft PL-300 Certification Exam Preparation", platform: "Microsoft", description: "In Progress", link: "" }
  ];

  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">

          <div className="relative flex items-center justify-center">

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center justify-center gap-5 lg:gap-8 flex-shrink-0">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                ...(projects.length > 0 ? [{ id: 'projects', label: 'Projects' }] : []),
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                ...(certifications.length > 0 ? [{ id: 'certifications', label: 'Certifications' }] : []),
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${activeSection === item.id
                    ? "text-black font-medium"
                    : "text-brown hover:text-black"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              className="absolute right-0 md:hidden text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col space-y-4 border-t border-brown/20 pt-4">

              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                ...(projects.length > 0 ? [{ id: 'projects', label: 'Projects' }] : []),
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                ...(certifications.length > 0 ? [{ id: 'certifications', label: 'Certifications' }] : []),
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className="text-left text-brown hover:text-black transition"
                >
                  {item.label}
                </button>
              ))}

            </div>
          )}

        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>

            <div className="mb-12">
              <div className="relative w-36 h-36 rounded-full mx-auto mb-6 flex items-center justify-center bg-black text-white text-4xl font-display tracking-widest border-4 border-brown/30 shadow-lg overflow-hidden">
                MA
                <img
                  src="images/image.png"
                  alt="Mukaila Adesina"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display text-black mb-6 tracking-wide leading-tight break-words">
              MUKAILA ADESINA
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
              Senior Business Intelligence Developer
            </div>
            <div className="text-sm uppercase tracking-[0.18em] sm:tracking-[0.3em] text-brown/80 mb-1">
              UNITED KINGDOM
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-10"></div>
            <p className="text-lg text-brown mb-10 max-w-4xl mx-auto leading-relaxed font-light">
              {summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => scrollToSection('experience')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                🚀 VIEW EXPERIENCE
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                📬 CONTACT
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center">
            {[
              { label: 'YEARS OF EXPERIENCE', value: '15+', detail: 'Business Intelligence & Data' },
              { label: 'ANALYSTS LED', value: '4', detail: 'Team Lead at FINTRAK' },
              { label: 'ORGANISATIONS', value: '3', detail: 'Enterprise BI Delivery' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-brown/10">
                <div className="text-xs tracking-widest text-brown/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-display text-black mb-1">{stat.value}</div>
                <div className="text-sm text-brown font-light">{stat.detail}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <ChevronDown
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('summary')}
            />
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section id="summary" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">SUMMARY</h2>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Senior BI developer combining enterprise delivery experience with an MSc in Data Science & Analytics.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: BarChart3,
                title: 'Enterprise BI & Reporting',
                detail: 'Power BI, SSRS and SSAS solutions, executive KPI dashboards and self-service analytics.'
              },
              {
                icon: Database,
                title: 'Data Warehousing & ETL',
                detail: 'Dimensional warehouses, star schemas and ETL pipelines built with SQL Server, SSIS and Talend.'
              },
              {
                icon: ShieldCheck,
                title: 'Governance & Leadership',
                detail: 'Data governance, GDPR compliance and row-level security, with experience leading a team of 4 data analysts.'
              }
            ].map((card, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10 text-center">
                <div className="w-14 h-14 bg-black mx-auto mb-6 flex items-center justify-center">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display text-black mb-4 tracking-wide">{card.title.toUpperCase()}</h3>
                <p className="text-brown leading-relaxed font-light">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              BI development and leadership roles at AMDARI, FINTRAK and Adroit Consulting.
            </p>
          </div>
          <div className="space-y-10">
            {experience.map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{role.role}</h3>
                    <p className="text-brown font-medium">{role.company}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {role.location}{role.location && role.dates ? ' · ' : ''}{role.dates}
                  </div>
                </div>
                <ul className="space-y-3">
                  {role.highlights.map((highlight, i) => (
                    <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      {projects.length > 0 && (
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              BI solutions in healthcare performance and credit risk.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                onClick={() => setSelectedProject(index)}
              >
                <div className="mb-3">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-sm text-brown mb-4 font-light">
                  {project.subtitle}
                </p>
                <p className="text-brown leading-relaxed font-light text-sm line-clamp-3">
                  {project.highlights[0]}
                </p>

              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in more detail on these projects?
              <button
                onClick={() => scrollToSection('contact')}
                className="text-black ml-1 font-regular italic"
              >
                Reach out for comprehensive project details.
              </button>
            </p>
          </div>
        </div>
      </section>

      )}

      {/* Project Modal */}
      {selectedProject !== null && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-4xl max-h-[90vh] overflow-y-auto rounded-sm">
            <div className="sticky top-0 bg-white border-b border-brown/20 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-display text-black tracking-wide">
                {projects[selectedProject].title}
              </h2>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-brown hover:text-black transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div>
                <span className="text-sm font-medium text-brown bg-cream px-3 py-1 tracking-wide">
                  {projects[selectedProject].category}
                </span>
                <p className="text-brown font-light mt-2">
                  {projects[selectedProject].subtitle}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-display text-black mb-3 tracking-wide">KEY CONTRIBUTIONS</h3>
                <ul className="space-y-2">
                  {projects[selectedProject].highlights.map((item, index) => (
                    <li key={index} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Business intelligence, data engineering, governance and delivery expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">EDUCATION</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{edu.school}</h3>
                    <p className="text-brown font-medium">{edu.degree}</p>
                  </div>
                  {(edu.location || edu.dates) && (
                    <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                      {edu.location}{edu.location && edu.dates ? ' · ' : ''}{edu.dates}
                    </div>
                  )}
                </div>
                {edu.details && (
                  <p className="text-brown leading-relaxed font-light">
                    {edu.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Papers Published Section */}
      {papers.length > 0 && (
      <section id="papers" className="py-24 bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">PAPERS PUBLISHED</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Research and publications in AI, machine learning, and technology.
            </p>
          </div>
          <div className="space-y-8">
            {papers.map((paper, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-xl font-display text-black tracking-wide mb-2">{paper.title}</h3>
                <p className="text-brown font-medium mb-2">{paper.publication} · {paper.year}</p>
                <a
                  href={paper.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brown font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                >
                  View Paper <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Certifications Section */}
      {certifications.length > 0 && (
      <section id="certifications" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">CERTIFICATIONS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-2xl font-display text-black tracking-wide">{cert.title}</h3>
                <p className="text-brown font-medium">{cert.platform}</p>
                {cert.description && <p className="text-brown leading-relaxed font-light">{cert.description}</p>}
                {cert.link && (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-brown leading-relaxed font-light hover:text-black transition-colors hover:underline">
                    View Certificate <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      )}
      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display mb-8 tracking-wide leading-tight break-words">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Let's discuss senior business intelligence roles.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a
                href="tel:+447944426488"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +44 7944 426488
              </a>
            </div>
            <div className="flex items-center">
              <Linkedin className="w-6 h-6 text-brown mr-6" />
              <a
                href="https://www.linkedin.com/in/mukaila-adesina-"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a
                href="mailto:mukaila.adesina.careers@gmail.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                mukaila.adesina.careers@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            © 2026 Mukaila Adesina · Senior Business Intelligence Developer.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
