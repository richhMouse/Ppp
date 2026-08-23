import React, { useState, useEffect, useContext, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { analyzeResume } from '../utils/api';
import {
  FileText, Upload, Search, Target, Shield, BarChart3,
  CheckCircle, XCircle, Lightbulb, ChevronDown, Loader2,
  AlertCircle, Zap, Award, TrendingUp, PenTool, X, Eye, EyeOff
} from 'lucide-react';

const ALLOWED_ROLES = [
  { group: 'Management Roles', roles: ['Product Manager', 'Project Manager', 'Business Analyst', 'Operations Manager', 'HR Manager'] },
  { group: 'Tech Roles', roles: ['Software Engineer', 'Full Stack Developer', 'Data Scientist', 'Data Analyst', 'DevOps Engineer', 'Cloud Engineer'] }
];

const SAMPLE_RESUMES = {
  'Product Manager': `SARAH JOHNSON
product.sarah@email.com | (555) 123-4567 | linkedin.com/in/sarahjohnson | San Francisco, CA

SUMMARY
Results-driven Product Manager with 6+ years of experience leading cross-functional teams to deliver innovative digital products. Proven track record of driving product strategy, roadmapping, and delivering MVPs that exceed business KPIs.

EXPERIENCE
Senior Product Manager | TechCorp Inc. | 2021 – Present
• Led product roadmap for flagship SaaS platform serving 500K+ users, increasing user engagement by 35%
• Spearheaded development of 3 major features through complete product lifecycle from user research to launch
• Managed cross-functional team of 12 engineers, 3 designers, and 2 data analysts using agile/scrum methodology
• Defined and tracked KPIs resulting in 25% improvement in customer retention
• Created PRDs and specifications for 15+ features, prioritizing backlog based on stakeholder feedback

Product Manager | InnovateTech | 2018 – 2021
• Owned product strategy for mobile app with 200K monthly active users
• Conducted user research with 500+ participants to identify pain points and feature opportunities
• Delivered MVP for new marketplace feature that generated $2M in first-year revenue
• Facilitated sprint planning and backlog grooming sessions for 2 agile teams

EDUCATION
MBA, Product Management | Stanford University | 2018
BS, Computer Science | UC Berkeley | 2016

SKILLS
Product Strategy, Roadmapping, Agile/Scrum, User Research, A/B Testing, SQL, Jira, Figma, Data Analysis, Stakeholder Management

CERTIFICATIONS
Certified Scrum Product Owner (CSPO) | Product Management Certificate - Product School`,

  'Project Manager': `MICHAEL CHEN
pm.michael@email.com | (555) 234-5678 | linkedin.com/in/michaelchen | New York, NY

SUMMARY
PMP-certified Project Manager with 8 years of experience managing complex projects with budgets up to $5M. Expert in timeline management, stakeholder coordination, and delivering projects on time and under budget.

EXPERIENCE
Senior Project Manager | GlobalTech Solutions | 2020 – Present
• Managed portfolio of 5 concurrent projects with combined budget of $4.5M, delivering 95% on schedule
• Coordinated cross-functional teams of 20+ members across 3 time zones
• Established PMO processes that reduced project delivery time by 20%
• Created WBS, Gantt charts, and critical path analysis for enterprise-level implementations
• Identified and mitigated 30+ project risks, preventing $500K in potential cost overruns

Project Manager | BuildRight Corp | 2016 – 2020
• Led execution of 12 projects from planning through monitoring and reporting phases
• Managed project budgets averaging $1.2M with 98% budget adherence
• Implemented agile/waterfall hybrid methodology reducing milestone delays by 30%
• Facilitated stakeholder meetings and delivered weekly status reports to C-suite executives

EDUCATION
MS, Project Management | NYU | 2016
BS, Business Administration | Penn State | 2014

SKILLS
Project Planning, Risk Management, Budget Management, Scheduling, Stakeholder Coordination, MS Project, Jira, Resource Allocation, Scope Management, Agile, Waterfall

CERTIFICATIONS
PMP - Project Management Professional | Certified ScrumMaster (CSM)`,

  'Business Analyst': `EMILY DAVIS
ba.emily@email.com | (555) 345-6789 | linkedin.com/in/emilydavis | Chicago, IL

SUMMARY
Detail-oriented Business Analyst with 5+ years of experience in requirements gathering, process analysis, and solution consulting. Skilled at translating business needs into functional and technical specifications.

EXPERIENCE
Senior Business Analyst | DataDriven Inc. | 2021 – Present
• Conducted stakeholder analysis and requirements gathering for 8 enterprise projects
• Created BRDs and FRDs for system implementations affecting 2,000+ users
• Performed gap analysis identifying 15 process improvement opportunities saving $300K annually
• Developed use case diagrams, workflow documentation, and data modeling artifacts
• Led solution consulting sessions with business and technical teams

Business Analyst | ProcessPro Corp | 2019 – 2021
• Analyzed business processes and documented requirements for 10+ projects
• Facilitated JAD sessions with stakeholders to define functional specifications
• Supported BAU operations while driving continuous improvement initiatives
• Created data analysis reports using SQL and Tableau for executive decision-making

EDUCATION
MS, Information Systems | Northwestern University | 2019
BA, Business Administration | University of Illinois | 2017

SKILLS
Requirements Analysis, Process Modeling, Stakeholder Management, SQL, Tableau, BRD/FRD Documentation, Use Cases, Data Analysis, Gap Analysis, Consulting

CERTIFICATIONS
CBDA - Certification in Business Data Analytics | IIBA Certified Business Analysis Professional`,

  'Operations Manager': `JAMES WILSON
ops.james@email.com | (555) 456-7890 | linkedin.com/in/jameswilson | Dallas, TX

SUMMARY
Operations Manager with 7+ years of experience in process optimization, supply chain management, and team leadership. Proven ability to reduce costs, improve efficiency, and manage cross-functional teams.

EXPERIENCE
Operations Manager | MegaLogistics Inc. | 2020 – Present
• Directed operations for 3 fulfillment centers with 150+ employees and $8M annual budget
• Optimized supply chain processes resulting in 28% cost reduction and 40% throughput improvement
• Implemented inventory management system reducing stockouts by 55%
• Managed vendor relationships with 25+ suppliers, negotiating contracts saving $1.2M annually
• Established KPI dashboards tracking efficiency metrics across all operations

Assistant Operations Manager | FastTrack Corp | 2017 – 2020
• Led continuous improvement initiatives reducing operational costs by 18%
• Managed resource allocation and capacity planning for team of 50+ associates
• Coordinated logistics and workflow optimization across 2 distribution centers
• Developed and implemented SOPs improving process efficiency by 22%

EDUCATION
MBA, Operations Management | UT Dallas | 2017
BS, Industrial Engineering | Texas A&M | 2015

SKILLS
Process Optimization, Supply Chain Management, Inventory Control, Logistics, Vendor Management, Budget Management, KPI Tracking, Team Management, Continuous Improvement, Lean Six Sigma

CERTIFICATIONS
Lean Six Sigma Black Belt | APICS Certified in Production and Inventory Management`,

  'HR Manager': `AMANDA MARTINEZ
hr.amanda@email.com | (555) 567-8901 | linkedin.com/in/amandamartinez | Atlanta, GA

SUMMARY
Strategic HR Manager with 6+ years of experience in talent acquisition, employee relations, and organizational development. Expertise in building inclusive cultures and implementing HR policies that drive retention and engagement.

EXPERIENCE
HR Manager | PeopleFirst Corp | 2020 – Present
• Managed full HR operations for 500+ employees including recruitment, performance management, and compliance
• Spearheaded talent acquisition strategy reducing time-to-hire by 35% and cost-per-hire by 20%
• Implemented employee engagement program increasing retention rate from 78% to 92%
• Designed and executed training and development programs for 200+ employees annually
• Managed compensation and benefits administration for $3M annual budget
• Ensured compliance with labor law and HR policy across 5 office locations

HR Specialist | TalentHub Inc. | 2018 – 2020
• Led recruitment hiring process for 80+ positions annually across engineering and sales teams
• Managed onboarding and offboarding processes for 150+ employees
• Developed succession planning framework for senior leadership team
• Conducted employee relations investigations and resolved 40+ workplace issues

EDUCATION
MS, Human Resource Management | Georgia State University | 2018
BA, Psychology | Emory University | 2016

SKILLS
Recruitment, Talent Management, Employee Relations, Performance Management, Compensation & Benefits, Training & Development, HR Policy, Labor Law Compliance, Onboarding, Culture Building

CERTIFICATIONS
SHRM-CP - Society for Human Resource Management Certified Professional | PHR - Professional in Human Resources`,

  'Software Engineer': `ALEX KUMAR
dev.alex@email.com | (555) 678-9012 | linkedin.com/in/alexkumar | github.com/alexkumar | Seattle, WA

SUMMARY
Software Engineer with 5+ years of experience in full-stack development, system architecture, and building scalable applications. Proficient in multiple programming languages with strong focus on code quality and testing.

EXPERIENCE
Senior Software Engineer | CloudScale Inc. | 2021 – Present
• Architected and developed microservices handling 10M+ requests/day using Node.js and Python
• Led refactoring of legacy monolith to microservices architecture, reducing deployment time by 70%
• Implemented CI/CD pipelines and automated testing achieving 95% code coverage
• Mentored team of 4 junior engineers through code reviews and pair programming sessions
• Designed RESTful APIs and database schemas using SQL and NoSQL databases
• Reduced API response time by 60% through algorithm optimization and caching strategies

Software Engineer | DevForward Corp | 2019 – 2021
• Developed backend services using Java and Spring Boot for enterprise SaaS platform
• Built and maintained data structures and algorithms for real-time data processing
• Implemented OOP design patterns improving code maintainability and reducing bugs by 40%
• Participated in agile/scrum ceremonies and delivered features across 15 sprint cycles

EDUCATION
MS, Computer Science | University of Washington | 2019
BS, Computer Science | Georgia Tech | 2017

SKILLS
JavaScript, Python, Java, Node.js, React, SQL, NoSQL, MongoDB, PostgreSQL, Git, CI/CD, Docker, REST APIs, Algorithms, Data Structures, OOP, Design Patterns, Agile/Scrum, Testing, Debugging

CERTIFICATIONS
AWS Certified Developer - Associate | Google Cloud Professional Developer`,

  'Full Stack Developer': `PRIYA PATEL
fullstack.priya@email.com | (555) 789-0123 | linkedin.com/in/priyapatel | github.com/priyapatel | Austin, TX

SUMMARY
Full Stack Developer with 4+ years of experience building responsive web applications using modern frontend and backend technologies. Passionate about creating seamless user experiences with clean, scalable code.

EXPERIENCE
Full Stack Developer | WebCraft Studios | 2021 – Present
• Developed and maintained full stack applications using React, Node.js, and MongoDB
• Built responsive design interfaces with HTML, CSS, and TypeScript serving 100K+ users
• Implemented REST API and GraphQL endpoints processing 5M+ daily requests
• Deployed applications on AWS using Docker and Kubernetes with 99.9% uptime
• Optimized frontend performance reducing page load time by 45% through code splitting and lazy loading
• Integrated third-party APIs including payment gateways generating $500K in monthly transactions

Junior Full Stack Developer | CodeBase Inc. | 2020 – 2021
• Built frontend components using React and Angular for e-commerce platform
• Developed backend services with Python and Node.js handling 50K daily active users
• Managed PostgreSQL and MongoDB databases with optimized queries reducing response time by 30%
• Collaborated with UI/UX team implementing responsive design across 20+ pages

EDUCATION
BS, Computer Science | UT Austin | 2020

SKILLS
React, Angular, Vue, Node.js, Python, Java, TypeScript, JavaScript, HTML, CSS, REST API, GraphQL, MongoDB, PostgreSQL, AWS, Docker, Kubernetes, Git, Responsive Design, CI/CD

CERTIFICATIONS
AWS Certified Solutions Architect | Meta Front-End Developer Certificate`,

  'Data Scientist': `DAVID ZHANG
ds.david@email.com | (555) 890-1234 | linkedin.com/in/davidzhang | github.com/davidzhang | Boston, MA

SUMMARY
Data Scientist with 5+ years of experience in machine learning, statistical analysis, and predictive modeling. Expert in developing data-driven solutions that translate complex data into actionable business insights.

EXPERIENCE
Senior Data Scientist | AI Analytics Corp | 2021 – Present
• Developed machine learning models improving customer churn prediction accuracy by 42%
• Built deep learning NLP pipeline using TensorFlow and PyTorch for sentiment analysis of 1M+ reviews
• Implemented predictive modeling system generating $3M in additional annual revenue
• Led feature engineering efforts improving model performance by 25% across 5 production models
• Created data visualization dashboards using Python and Pandas for C-suite decision making
• Managed big data pipelines processing 500GB+ daily using Spark and SQL

Data Scientist | InsightLab Inc. | 2019 – 2021
• Built computer vision model for defect detection achieving 96% accuracy
• Conducted statistical analysis and A/B testing for product optimization
• Developed recommendation engine using scikit-learn increasing user engagement by 30%
• Created analytics reports using R, NumPy, and data visualization libraries

EDUCATION
PhD, Machine Learning | MIT | 2019
BS, Mathematics & Statistics | UC Berkeley | 2015

SKILLS
Python, R, TensorFlow, PyTorch, scikit-learn, Pandas, NumPy, SQL, Machine Learning, Deep Learning, NLP, Computer Vision, Statistics, Predictive Modeling, Data Visualization, Big Data, Feature Engineering, A/B Testing

CERTIFICATIONS
Google Professional Machine Learning Engineer | AWS Certified Machine Learning - Specialty`,

  'Data Analyst': `RACHEL GREEN
analyst.rachel@email.com | (555) 901-2345 | linkedin.com/in/rachelgreen | Portland, OR

SUMMARY
Data Analyst with 4+ years of experience transforming raw data into actionable insights through analytics, visualization, and reporting. Skilled in SQL, Python, and business intelligence tools.

EXPERIENCE
Senior Data Analyst | MetricsMaster Inc. | 2021 – Present
• Conducted data analysis on datasets of 10M+ records using SQL and Python to drive business decisions
• Built interactive Tableau and Power BI dashboards tracking KPIs for 5 business units
• Performed trend analysis and forecasting that improved inventory planning accuracy by 35%
• Developed ETL pipelines automating data cleaning and reporting processes, saving 20 hours/week
• Delivered presentations to executive stakeholders translating complex insights into actionable recommendations
• Created metrics frameworks tracking conversion, retention, and engagement rates

Data Analyst | DataFlow Corp | 2020 – 2021
• Analyzed customer behavior data using Excel, SQL, and Python to identify growth opportunities
• Built business intelligence reports and visualization dashboards for marketing and sales teams
• Conducted A/B test analysis improving website conversion rate by 18%
• Automated reporting workflows reducing manual data entry by 60%

EDUCATION
MS, Data Analytics | Oregon State University | 2020
BS, Statistics | University of Oregon | 2018

SKILLS
SQL, Python, Excel, Tableau, Power BI, Data Analysis, Data Cleaning, ETL, Statistics, Reporting, Data Visualization, Dashboards, Business Intelligence, KPIs, Trend Analysis, Forecasting, Presentations

CERTIFICATIONS
Google Data Analytics Professional Certificate | Tableau Desktop Certified Professional`,

  'DevOps Engineer': `CHRIS TAYLOR
devops.chris@email.com | (555) 012-3456 | linkedin.com/in/christaylor | github.com/christaylor | Denver, CO

SUMMARY
DevOps Engineer with 5+ years of experience in CI/CD, cloud infrastructure, and automation. Proven ability to streamline deployment pipelines, improve system reliability, and manage cloud-native architectures.

EXPERIENCE
Senior DevOps Engineer | CloudOps Solutions | 2021 – Present
• Architected and managed CI/CD pipelines using Jenkins and GitLab CI deploying 200+ releases/month
• Managed AWS infrastructure serving 50M+ monthly users with 99.99% uptime
• Implemented infrastructure as code using Terraform and Ansible reducing provisioning time by 80%
• Containerized 30+ microservices using Docker and orchestrated with Kubernetes
• Built monitoring and logging systems using Prometheus, Grafana, and ELK stack
• Automated configuration management reducing deployment errors by 90%

DevOps Engineer | InfraScale Corp | 2019 – 2021
• Managed cloud infrastructure on AWS and Azure for production environments
• Created automated scripting solutions using Python and Bash for routine operations
• Implemented release management processes reducing deployment downtime by 75%
• Configured Linux servers and managed security compliance for 100+ instances

EDUCATION
BS, Computer Engineering | Colorado State University | 2019

SKILLS
Docker, Kubernetes, AWS, Azure, GCP, Jenkins, CI/CD, Terraform, Ansible, Linux, Python, Bash, Infrastructure as Code, Monitoring, Logging, Automation, Scripting, Configuration Management, Release Management, Cloud Architecture

CERTIFICATIONS
AWS Certified DevOps Engineer - Professional | Certified Kubernetes Administrator (CKA)`,

  'Cloud Engineer': `LISA NGUYEN
cloud.lisa@email.com | (555) 123-4560 | linkedin.com/in/lisanguyen | github.com/lisanguyen | San Jose, CA

SUMMARY
Cloud Engineer with 5+ years of experience designing, deploying, and managing cloud infrastructure solutions. Expert in multi-cloud architecture, serverless computing, and cloud security.

EXPERIENCE
Senior Cloud Engineer | SkyArch Technologies | 2021 – Present
• Architected multi-cloud infrastructure across AWS, Azure, and GCP serving 100+ enterprise clients
• Implemented serverless architecture using Lambda and API Gateway reducing infrastructure costs by 45%
• Led cloud migration of 50+ on-premise applications to AWS with zero downtime
• Designed disaster recovery solutions achieving RPO < 15 minutes and RTO < 1 hour
• Managed IaC deployments using Terraform and CloudFormation for 200+ cloud resources
• Optimized cloud cost management saving $800K annually through right-sizing and reserved instances

Cloud Engineer | NetCloud Inc. | 2019 – 2021
• Deployed and managed Kubernetes clusters hosting 40+ containerized applications
• Implemented cloud security and compliance frameworks meeting SOC 2 and HIPAA requirements
• Built cloud networking solutions including VPCs, load balancers, and CDN configurations
• Configured monitoring and alerting systems for cloud infrastructure using CloudWatch and Datadog

EDUCATION
MS, Cloud Computing | San Jose State University | 2019
BS, Computer Science | UC Davis | 2017

SKILLS
AWS, Azure, GCP, Kubernetes, Docker, Terraform, CloudFormation, Serverless, Lambda, Cloud Security, Networking, IaC, Monitoring, Cost Optimization, Migration, Disaster Recovery, Compliance, Architecture

CERTIFICATIONS
AWS Solutions Architect - Professional | Google Cloud Professional Cloud Architect | Azure Solutions Architect Expert`
};

const SCORE_CATEGORIES = [
  { key: 'role_relevance_score', label: 'Role Relevance', max: 30, color: 'from-violet-500 to-purple-600', bg: 'bg-violet-500', icon: Target },
  { key: 'leadership_score', label: 'Leadership & Ownership', max: 25, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-500', icon: Shield },
  { key: 'impact_metrics_score', label: 'Impact & Metrics', max: 20, color: 'from-emerald-500 to-green-500', bg: 'bg-emerald-500', icon: TrendingUp },
  { key: 'resume_structure_score', label: 'Resume Structure', max: 15, color: 'from-amber-500 to-yellow-500', bg: 'bg-amber-500', icon: BarChart3 },
  { key: 'language_quality_score', label: 'Language Quality', max: 10, color: 'from-pink-500 to-rose-500', bg: 'bg-pink-500', icon: PenTool }
];

const ScoreRing = ({ score }) => {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = () => {
    if (score >= 70) return { stroke: '#22c55e', text: 'text-green-500' };
    if (score >= 50) return { stroke: '#f59e0b', text: 'text-amber-500' };
    return { stroke: '#ef4444', text: 'text-red-500' };
  };

  const color = getColor();

  return (
    <div className="relative w-40 h-40 mx-auto">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
        <circle cx="60" cy="60" r={radius} fill="none" stroke="currentColor" strokeWidth="8" className="text-gray-200 dark:text-gray-700" />
        <circle
          cx="60" cy="60" r={radius} fill="none"
          stroke={color.stroke} strokeWidth="8" strokeLinecap="round"
          strokeDasharray={circumference} strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1s ease-out' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={`text-4xl font-bold ${color.text}`}>{score}</span>
        <span className="text-xs text-gray-500 dark:text-gray-400">/ 100</span>
      </div>
    </div>
  );
};

const ScoreCard = ({ category, score }) => {
  const percentage = Math.round((score / category.max) * 100);
  const Icon = category.icon;

  return (
    <div className="glass-card p-4 rounded-xl">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 ${category.bg} rounded-lg flex items-center justify-center`}>
            <Icon className="w-4 h-4 text-white" />
          </div>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{category.label}</span>
        </div>
        <span className="text-sm font-bold text-gray-900 dark:text-white">{score}/{category.max}</span>
      </div>
      <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};

const ResultSection = ({ title, icon: Icon, items, colorClass, badgeClass }) => (
  <div className="glass-card p-6 rounded-2xl">
    <h3 className={`text-lg font-semibold mb-4 flex items-center gap-2 ${colorClass}`}>
      <Icon className="w-5 h-5" />
      {title}
    </h3>
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={index} className="flex items-start gap-3">
          <span className={`flex-shrink-0 w-6 h-6 rounded-full ${badgeClass} flex items-center justify-center text-xs font-bold mt-0.5`}>
            {index + 1}
          </span>
          <span className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

const ResumeAnalyzer = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const resultsRef = useRef(null);

  const [resumeText, setResumeText] = useState('');
  const [selectedRole, setSelectedRole] = useState('Software Engineer');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [results, setResults] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [filePreviewUrl, setFilePreviewUrl] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  useEffect(() => {
    return () => {
      if (filePreviewUrl) URL.revokeObjectURL(filePreviewUrl);
    };
  }, [filePreviewUrl]);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleFile = (file) => {
    const validTypes = [
      'text/plain', 'text/markdown',
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'image/jpeg', 'image/png'
    ];
    const validExtensions = ['.txt', '.md', '.pdf', '.docx', '.jpg', '.jpeg', '.png'];
    const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();

    if (!validTypes.includes(file.type) && !validExtensions.includes(ext)) {
      setError('Unsupported format. Please upload PDF, DOCX, JPEG, PNG, TXT, or MD files.');
      return;
    }

    if (filePreviewUrl) {
      URL.revokeObjectURL(filePreviewUrl);
    }

    setSelectedFile(file);
    setError('');
    setShowPreview(false);

    const isImage = ['.jpg', '.jpeg', '.png'].includes(ext);
    const isPdf = ext === '.pdf';
    if (isImage || isPdf) {
      setFilePreviewUrl(URL.createObjectURL(file));
    } else {
      setFilePreviewUrl(null);
    }

    if (ext === '.txt' || ext === '.md') {
      const reader = new FileReader();
      reader.onload = (e) => {
        setResumeText(e.target.result);
      };
      reader.readAsText(file);
    } else {
      setResumeText('');
    }
  };

  const clearFile = () => {
    setSelectedFile(null);
    setShowPreview(false);
    if (filePreviewUrl) {
      URL.revokeObjectURL(filePreviewUrl);
      setFilePreviewUrl(null);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const getFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const getFileExtension = (name) => {
    return (name.split('.').pop() || '').toLowerCase();
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) handleFile(files[0]);
  };

  const handleLoadSample = (role) => {
    const sample = SAMPLE_RESUMES[role];
    if (sample) {
      setResumeText(sample);
      setSelectedRole(role);
      setSelectedFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setError('');
      setResults(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setResults(null);

    const hasFile = selectedFile && !['txt', 'md'].includes(selectedFile.name.split('.').pop().toLowerCase());

    if (!hasFile && !resumeText.trim()) {
      setError('Please enter or upload your resume text.');
      return;
    }

    setIsLoading(true);
    try {
      let response;
      if (hasFile) {
        const formData = new FormData();
        formData.append('resume_file', selectedFile);
        formData.append('target_role', selectedRole);
        response = await analyzeResume(formData);
      } else {
        response = await analyzeResume({
          resume_text: resumeText,
          target_role: selectedRole
        });
      }
      setResults(response.data);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    } catch (err) {
      setError(err.response?.data?.message || 'Analysis failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getProbabilityStyle = (prob) => {
    if (prob === 'High') return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800';
    if (prob === 'Medium') return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 border-amber-200 dark:border-amber-800';
    return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 border-red-200 dark:border-red-800';
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-6 md:py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-500/20 dark:to-purple-500/20 px-4 py-2 rounded-full w-fit mb-4">
            <Zap className="h-4 w-4 text-blue-500" />
            <span className="text-sm text-blue-600 dark:text-blue-400 font-medium">AI-Powered ATS Simulation</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            <span className="gradient-text">Resume Analyzer</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">Evaluate your resume against ATS systems for management & tech roles</p>
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="space-y-6 mb-8">
          {/* File Upload Zone */}
          <div className="glass-card rounded-2xl p-6">
            <div
              className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                  : selectedFile
                  ? 'border-green-400 bg-green-50/50 dark:bg-green-900/10'
                  : 'border-gray-300 dark:border-gray-600 hover:border-blue-400 hover:bg-blue-50/50 dark:hover:bg-blue-900/10'
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.md,.pdf,.docx,.jpg,.jpeg,.png"
                onChange={handleFileSelect}
                className="hidden"
              />
              {selectedFile ? (
                <div className="flex items-center justify-center gap-3">
                  <FileText className="w-6 h-6 text-green-500" />
                  <span className="font-medium text-gray-700 dark:text-gray-300">{selectedFile.name}</span>
                  <span className="text-xs text-gray-400">({getFileSize(selectedFile.size)})</span>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setShowPreview(!showPreview); }}
                    className="p-1.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-full transition-colors group"
                    title={showPreview ? 'Hide preview' : 'Preview file'}
                  >
                    {showPreview
                      ? <EyeOff className="w-4 h-4 text-blue-500 group-hover:text-blue-600" />
                      : <Eye className="w-4 h-4 text-blue-500 group-hover:text-blue-600" />
                    }
                  </button>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); clearFile(); }}
                    className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full transition-colors"
                  >
                    <X className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              ) : (
                <>
                  <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
                  <p className="text-gray-600 dark:text-gray-400 font-medium">Drag & drop your resume here</p>
                  <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">or click to browse (PDF, DOCX, JPEG, PNG, TXT, MD)</p>
                </>
              )}
            </div>

            {selectedFile && !['txt', 'md'].includes(getFileExtension(selectedFile.name)) && (
              <p className="text-sm text-blue-500 dark:text-blue-400 mt-2 text-center">
                📄 Text will be extracted from your {getFileExtension(selectedFile.name).toUpperCase()} file on the server.
                {['jpg', 'jpeg', 'png'].includes(getFileExtension(selectedFile.name)) &&
                  ' (Image OCR may take a moment.)'}
              </p>
            )}

            {showPreview && selectedFile && (
              <div className="mt-4 border border-gray-200 dark:border-gray-600 rounded-xl overflow-hidden bg-white dark:bg-gray-800 animate-fade-in">
                <div className="flex items-center justify-between px-4 py-2 bg-gray-50 dark:bg-gray-700/50 border-b border-gray-200 dark:border-gray-600">
                  <span className="text-sm font-medium text-gray-600 dark:text-gray-300 flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    File Preview
                  </span>
                  <button
                    type="button"
                    onClick={(e) => { e.stopPropagation(); setShowPreview(false); }}
                    className="p-1 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-full transition-colors"
                  >
                    <X className="w-3.5 h-3.5 text-gray-500" />
                  </button>
                </div>
                <div className="p-4" onClick={(e) => e.stopPropagation()}>
                  {['jpg', 'jpeg', 'png'].includes(getFileExtension(selectedFile.name)) && filePreviewUrl ? (
                    <div className="flex justify-center">
                      <img
                        src={filePreviewUrl}
                        alt="Resume preview"
                        className="max-h-96 max-w-full rounded-lg object-contain border border-gray-100 dark:border-gray-700 shadow-sm"
                      />
                    </div>
                  ) : getFileExtension(selectedFile.name) === 'pdf' && filePreviewUrl ? (
                    <iframe
                      src={filePreviewUrl}
                      title="PDF Preview"
                      className="w-full h-96 rounded-lg border border-gray-100 dark:border-gray-700"
                    />
                  ) : getFileExtension(selectedFile.name) === 'docx' ? (
                    <div className="flex flex-col items-center gap-3 py-6 text-gray-500 dark:text-gray-400">
                      <FileText className="w-12 h-12 text-blue-400" />
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{selectedFile.name}</p>
                      <p className="text-xs">{getFileSize(selectedFile.size)} • DOCX Document</p>
                      <p className="text-xs text-gray-400">DOCX preview is not available. Text will be extracted on the server.</p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-3 py-6 text-gray-500 dark:text-gray-400">
                      <FileText className="w-12 h-12 text-gray-400" />
                      <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{selectedFile.name}</p>
                      <p className="text-xs">{getFileSize(selectedFile.size)}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="flex items-center gap-4 my-5">
              <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
              <span className="text-sm text-gray-400 dark:text-gray-500 font-medium">or paste text below</span>
              <div className="flex-1 h-px bg-gray-200 dark:bg-gray-700"></div>
            </div>

            {/* Role Selector */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <Target className="w-4 h-4 inline mr-1" />
                Target Role
              </label>
              <div className="relative">
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-800 outline-none transition-all appearance-none cursor-pointer"
                >
                  {ALLOWED_ROLES.map((group) => (
                    <optgroup key={group.group} label={group.group}>
                      {group.roles.map((role) => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Resume Text Area */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                <FileText className="w-4 h-4 inline mr-1" />
                Resume Text
              </label>
              <textarea
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your resume text here... (Plain text only)"
                rows={10}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-200 dark:focus:ring-purple-800 outline-none transition-all resize-none placeholder-gray-400 font-mono text-sm"
              />
              <p className="text-xs text-gray-400 mt-1 text-right">{resumeText.length} characters</p>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <span className="text-red-700 dark:text-red-400 text-sm">{error}</span>
            </div>
          )}

          {/* Sample Resumes */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-500" />
              Sample Resumes
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Click any role to load a sample resume and see how the analyzer works.</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {Object.keys(SAMPLE_RESUMES).map((role) => (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleLoadSample(role)}
                  className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all border hover:scale-[1.02] active:scale-[0.98] ${
                    selectedRole === role && resumeText === SAMPLE_RESUMES[role]
                      ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-purple-300 dark:border-purple-700'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-purple-300 dark:hover:border-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading || (!resumeText.trim() && !selectedFile)}
            className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold hover:shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99]"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                {selectedFile && (selectedFile.name.toLowerCase().endsWith('.jpg') || selectedFile.name.toLowerCase().endsWith('.jpeg') || selectedFile.name.toLowerCase().endsWith('.png'))
                  ? 'Extracting text & analyzing...'
                  : 'Analyzing Resume...'}
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                Analyze Resume
              </>
            )}
          </button>
        </form>

        {/* Results Section */}
        {results && (
          <div ref={resultsRef} className="space-y-6 animate-fade-in">
            {/* Overall Score */}
            <div className="glass-card rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6 text-center flex items-center justify-center gap-2">
                <Award className="w-6 h-6 text-purple-500" />
                ATS Analysis Results
              </h2>

              <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Score Ring */}
                <div className="flex flex-col items-center">
                  <ScoreRing score={results.ats_score} />
                  <div className={`mt-4 px-4 py-1.5 rounded-full text-sm font-semibold border ${getProbabilityStyle(results.shortlist_probability)}`}>
                    {results.shortlist_probability} Shortlist Probability
                  </div>
                </div>

                {/* Score Breakdown */}
                <div className="flex-1 w-full space-y-3">
                  {SCORE_CATEGORIES.map((category) => (
                    <ScoreCard
                      key={category.key}
                      category={category}
                      score={results[category.key]}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Strengths, Weaknesses, Suggestions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {results.factual_strengths?.length > 0 && (
                <ResultSection
                  title="Strengths"
                  icon={CheckCircle}
                  items={results.factual_strengths}
                  colorClass="text-green-600 dark:text-green-400"
                  badgeClass="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                />
              )}

              {results.factual_weaknesses?.length > 0 && (
                <ResultSection
                  title="Weaknesses"
                  icon={XCircle}
                  items={results.factual_weaknesses}
                  colorClass="text-red-600 dark:text-red-400"
                  badgeClass="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                />
              )}

              {results.improvement_suggestions?.length > 0 && (
                <ResultSection
                  title="Improvements"
                  icon={Lightbulb}
                  items={results.improvement_suggestions}
                  colorClass="text-amber-600 dark:text-amber-400"
                  badgeClass="bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResumeAnalyzer;
