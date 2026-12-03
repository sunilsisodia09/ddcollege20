
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Calculator,
  ChartNoAxesCombined,
  Coins,
  GraduationCap,
  Users,
  Building2,
  Megaphone,
  Target,
  CheckCircle2,
  BookOpen,
  Brain,
} from "lucide-react";

import "./management.css";

const programmes = [
  {
    icon: Calculator,
    title: "Bachelor of Commerce",
    shortName: "B.Com.",
    duration: "3 Years",
    level: "Undergraduate",
    description:
      "Develop a strong foundation in accounting, finance, taxation, business law and commercial practices.",
  },
  {
    icon: Coins,
    title: "Master of Commerce",
    shortName: "M.Com.",
    duration: "2 Years",
    level: "Postgraduate",
    description:
      "Gain advanced knowledge of accounting, financial management, business research and commerce.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Bachelor of Business Administration",
    shortName: "BBA",
    duration: "3 Years",
    level: "Undergraduate",
    description:
      "Build management, leadership, communication and entrepreneurial skills for the business world.",
  },
  {
  icon: BriefcaseBusiness,
  title: "Bachelor of Commerce (Honours)",
  shortName: "B.Com (Hons.)",
  duration: "3 Years",
  level: "Undergraduate",
  description:
    "Develop advanced knowledge of accounting, finance, taxation, business management and commerce to build a strong foundation for careers in the corporate and financial sectors.",
},
];

const subjectAreas = [
  {
    icon: Calculator,
    title: "Accounting & Finance",
    description:
      "Understand financial accounting, taxation, auditing, financial planning and business finance.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Business Management",
    description:
      "Learn organisational behaviour, business strategy, operations and management principles.",
  },
  {
    icon: Megaphone,
    title: "Marketing",
    description:
      "Explore marketing strategies, consumer behaviour, branding and modern business promotion.",
  },
  {
    icon: Users,
    title: "Human Resources",
    description:
      "Develop knowledge of recruitment, employee relations, training and workforce management.",
  },
];

const benefits = [
  "Industry-oriented academic learning",
  "Experienced faculty guidance",
  "Practical projects and presentations",
  "Communication and leadership development",
  "Business and entrepreneurship awareness",
  "Career guidance and professional development",
];

const careers = [
  { icon: Calculator, title: "Accountant" },
  { icon: ChartNoAxesCombined, title: "Financial Analyst" },
  { icon: BriefcaseBusiness, title: "Business Manager" },
  { icon: Megaphone, title: "Marketing Executive" },
  { icon: Users, title: "HR Executive" },
  { icon: Building2, title: "Entrepreneur" },
];

const learningFeatures = [
  {
    icon: BookOpen,
    title: "Strong Academic Foundation",
    description:
      "Focus on core concepts of commerce, accounting, finance and business management.",
  },
  {
    icon: Brain,
    title: "Critical Thinking",
    description:
      "Encourage analytical ability, logical reasoning and effective business decision-making.",
  },
  {
    icon: Target,
    title: "Practical Learning",
    description:
      "Connect academic concepts with business examples, projects, presentations and activities.",
  },
  {
    icon: Users,
    title: "Collaborative Learning",
    description:
      "Promote teamwork, communication, group discussions and knowledge sharing.",
  },
];

export default function SchoolOfCommerceManagementPage() {
  return (
    <main className="scm-page">

      {/* HERO */}
      <section className="scm-hero">
        <div className="scm-hero-overlay" />

        <div className="scm-container scm-hero-content">
          <div className="scm-eyebrow">
            <span />
            DD COLLEGE | ACADEMIC DEPARTMENTS
          </div>

          <h1>
            School of <span>Commerce & Management</span>
          </h1>

          <p>
            Developing future business leaders through quality education,
            professional skills and practical knowledge. Build a strong
            foundation for your future in commerce and management.
          </p>

          <div className="scm-hero-actions">
            <Link href="https://admissions.ddcollege.in/">
              Apply for Admission <ArrowRight size={18} />
            </Link>

            <a href="#about-commerce" className="scm-outline-btn">
              Explore Department
            </a>
          </div>

          <div className="scm-hero-bottom">
            <div>
              <Calculator size={20} />
              <span>Commerce & Finance</span>
            </div>

            <div>
              <BriefcaseBusiness size={20} />
              <span>Business Knowledge</span>
            </div>

            <div>
              <GraduationCap size={20} />
              <span>Academic Excellence</span>
            </div>
          </div>
        </div>

        <div className="scm-hero-shape" />
      </section>

      {/* INTRODUCTION */}
      <section className="scm-about section-space" id="about-commerce">
        <div className="scm-container scm-about-grid">

          <div className="scm-about-visual">
            <div className="scm-image-main">
              <div className="scm-image-caption">
                <span>LEARN</span>
                <strong>Understand. Manage. Lead.</strong>
              </div>
            </div>

            <div className="scm-floating-card">
              <BriefcaseBusiness size={30} />
              <div>
                <strong>Commerce & Management</strong>
                <span>A world of opportunities</span>
              </div>
            </div>
          </div>

          <div className="scm-about-content">
            <div className="scm-section-tag">ABOUT THE SCHOOL</div>

            <h2>
              Building Knowledge for
              <span> Business Excellence</span>
            </h2>

            <p>
              The School of Commerce and Management at DD College provides
              students with a strong academic foundation in commerce,
              finance and business management. Our programmes focus on
              developing analytical thinking, professional communication
              and practical business understanding.
            </p>

            <p>
              Through classroom learning, projects, presentations and
              academic guidance, students are encouraged to develop the
              knowledge and confidence required for professional careers
              and entrepreneurship.
            </p>

            <div className="scm-about-points">
              <div>
                <CheckCircle2 size={19} />
                Quality Academic Education
              </div>

              <div>
                <CheckCircle2 size={19} />
                Professional Skill Development
              </div>

              <div>
                <CheckCircle2 size={19} />
                Career-Oriented Learning
              </div>

              <div>
                <CheckCircle2 size={19} />
                Business and Financial Understanding
              </div>
            </div>

            <Link href="/contact" className="scm-text-link">
              Connect With Us <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* HOD SECTION */}
      <section className="scm-hod-section section-space">
        <div className="scm-container">

          <div className="scm-section-heading">
            <div className="scm-section-tag">OUR FACULTY</div>

            <h2>
              Meet Our <span>Head of Department</span>
            </h2>

            <p>
              Academic leadership and guidance supporting commerce and
              management education at DD College.
            </p>
          </div>

          <div className="scm-hod-wrapper">
            <article className="scm-hod-card">

              <div className="scm-hod-image">
                <img
                  src="/gallery/parul.png"
                  alt="Head of School of Commerce and Management"
                />
              </div>

              <div className="scm-hod-content">
                <span className="scm-hod-tag">
                  HEAD OF DEPARTMENT
                </span>

                <h3>Parul Goel</h3>

                <p className="scm-hod-qualification">
                  Qualification / Designation
                </p>

                <p className="scm-hod-description">
                  The Head of Department provides academic leadership
                  and guidance to students, encouraging professional
                  development, business understanding, analytical
                  thinking and practical knowledge in commerce and
                  management.
                </p>
              </div>

            </article>
          </div>

        </div>
      </section>

      {/* ACADEMIC PROGRAMMES */}
      <section className="scm-programmes section-space" id="programmes">
        <div className="scm-container">

          <div className="scm-section-heading">
            <div className="scm-section-tag">ACADEMIC PROGRAMMES</div>

            <h2>
              Explore Our <span>Programmes</span>
            </h2>

            <p>
              Choose a programme that supports your academic goals
              and professional ambitions.
            </p>
          </div>

          <div className="scm-programme-grid">
            {programmes.map((programme, index) => {
              const Icon = programme.icon;

              return (
                <article
                  className="scm-programme-card"
                  key={programme.shortName}
                >
                  <div className="scm-programme-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="scm-programme-icon">
                    <Icon size={29} />
                  </div>

                  <span className="scm-programme-level">
                    {programme.level}
                  </span>

                  <h3>{programme.title}</h3>

                  <span className="scm-programme-short">
                    {programme.shortName}
                  </span>

                  <p>{programme.description}</p>

                  <div className="scm-programme-duration">
                    <GraduationCap size={18} />
                    <span>{programme.duration}</span>
                  </div>

                  <Link
                    href="https://admissions.ddcollege.in/"
                    className="scm-programme-link"
                  >
                    Enquire Now <ArrowRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* SUBJECT AREAS */}
      <section className="scm-subjects section-space">
        <div className="scm-container">

          <div className="scm-section-heading">
            <div className="scm-section-tag">AREAS OF STUDY</div>

            <h2>
              Explore <span>Commerce & Management</span>
            </h2>

            <p>
              Explore important areas of commerce and management
              through structured academic learning.
            </p>
          </div>

          <div className="scm-subject-grid">
            {subjectAreas.map((area, index) => {
              const Icon = area.icon;

              return (
                <article className="scm-subject-card" key={area.title}>
                  <div className="scm-subject-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="scm-subject-icon">
                    <Icon size={29} />
                  </div>

                  <h3>{area.title}</h3>
                  <p>{area.description}</p>

                  <div className="scm-card-line" />
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* LEARNING APPROACH */}
      <section className="scm-learning section-space">
        <div className="scm-container">

          <div className="scm-section-heading">
            <div className="scm-section-tag">OUR APPROACH</div>

            <h2>
              Learning Beyond <span>Textbooks</span>
            </h2>

            <p>
              An approach that encourages students to understand,
              analyse and apply business and financial knowledge.
            </p>
          </div>

          <div className="scm-learning-grid">
            {learningFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <article className="scm-learning-card" key={feature.title}>
                  <div className="scm-learning-icon">
                    <Icon size={27} />
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="scm-benefits section-space">
        <div className="scm-container scm-benefits-grid">

          <div className="scm-benefits-image">
            <img
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1000&q=85"
              alt="Students learning together"
            />
          </div>

          <div className="scm-benefits-content">
            <div className="scm-section-tag">WHY CHOOSE US</div>

            <h2>
              Learn Today. <span>Lead Tomorrow.</span>
            </h2>

            <p>
              We focus on academic knowledge, professional development
              and practical understanding to help students prepare
              for future opportunities.
            </p>

            <div className="scm-benefits-list">
              {benefits.map((benefit) => (
                <div key={benefit}>
                  <CheckCircle2 size={19} />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* CAREER OPPORTUNITIES */}
      <section className="scm-careers section-space">
        <div className="scm-container">

          <div className="scm-section-heading">
            <div className="scm-section-tag">FUTURE POSSIBILITIES</div>

            <h2>
              Your Future <span>Career Paths</span>
            </h2>

            <p>
              Commerce and management education can open doors
              to diverse professional opportunities.
            </p>
          </div>

          <div className="scm-careers-grid">
            {careers.map((career) => {
              const Icon = career.icon;

              return (
                <article className="scm-career-card" key={career.title}>
                  <Icon size={27} />
                  <h3>{career.title}</h3>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="scm-cta-section">
        <div className="scm-container">

          <div className="scm-cta">
            <div className="scm-cta-icon">
              <GraduationCap size={37} />
            </div>

            <div className="scm-cta-content">
              <span>YOUR ACADEMIC JOURNEY STARTS HERE</span>

              <h2>
                Business Knowledge. Professional Skills. Brighter Futures.
              </h2>

              <p>
                Connect with DD College to learn more about academic
                programmes and admission information.
              </p>
            </div>

            <Link
              href="https://admissions.ddcollege.in/"
              className="scm-cta-btn"
            >
              Admission Enquiry <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}
