
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  Calculator,
  CheckCircle2,
  Coins,
  GraduationCap,
  Building2,
  ChartNoAxesCombined,
  Megaphone,
  Target,
  Users,
} from "lucide-react";

import "./schoolofscience.css";

const programmes = [
  {
    icon: Calculator,
    name: "Bachelor of Commerce",
    shortName: "B.Com.",
    duration: "3 Years",
    description:
      "Build knowledge of accounting, finance, taxation, business law and commercial practices.",
  },
  {
    icon: BriefcaseBusiness,
    name: "Bachelor of Business Administration",
    shortName: "BBA",
    duration: "3 Years",
    description:
      "Develop management, leadership, communication and entrepreneurial skills.",
  },
  {
    icon: Coins,
    name: "Master of Commerce",
    shortName: "M.Com.",
    duration: "2 Years",
    description:
      "Gain advanced understanding of accounting, finance, business research and commerce.",
  },
];

const subjectAreas = [
  {
    icon: Calculator,
    name: "Accounting & Finance",
    description:
      "Explore financial accounting, taxation, auditing, financial planning and business finance.",
  },
  {
    icon: BriefcaseBusiness,
    name: "Business Management",
    description:
      "Understand organisational behaviour, business strategy, operations and management principles.",
  },
  {
    icon: Megaphone,
    name: "Marketing",
    description:
      "Learn about marketing strategies, consumer behaviour, branding and business promotion.",
  },
  {
    icon: Users,
    name: "Human Resources",
    description:
      "Develop knowledge of recruitment, employee relations, training and workforce management.",
  },
  {
    icon: ChartNoAxesCombined,
    name: "Business Analytics",
    description:
      "Build analytical thinking and understand how information supports business decisions.",
  },
  {
    icon: Building2,
    name: "Entrepreneurship",
    description:
      "Explore business planning, innovation, enterprise development and entrepreneurial thinking.",
  },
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

const careerOptions = [
  "Accounting and Financial Services",
  "Business Management",
  "Banking and Insurance",
  "Marketing and Sales",
  "Human Resource Management",
  "Entrepreneurship and Business",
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
            Develop business knowledge, financial understanding and
            management skills. Build a strong academic foundation for
            professional growth and future opportunities.
          </p>

          <div className="scm-hero-actions">
            <Link href="/contact?department=School%20of%20Commerce%20%26%20Management#contact-form">
              Admission Enquiry <ArrowRight size={18} />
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
              <span>Professional Growth</span>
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
                <span>A foundation for your future</span>
              </div>
            </div>
          </div>

          <div className="scm-about-content">
            <div className="scm-section-tag">ABOUT THE SCHOOL</div>

            <h2>
              Building Business Knowledge Through
              <span> Commerce & Management</span>
            </h2>

            <p>
              The School of Commerce and Management at DD College provides
              students with an academic foundation in commerce, accounting,
              finance and business management.
            </p>

            <p>
              Commerce and management education helps students understand
              business operations, financial concepts, organisational
              practices and professional responsibilities. Through
              structured academic learning, projects and presentations,
              students can develop skills for higher studies and future
              careers.
            </p>

            <div className="scm-about-points">
              <div>
                <CheckCircle2 size={19} />
                Concept-based academic learning
              </div>
              <div>
                <CheckCircle2 size={19} />
                Business and financial understanding
              </div>
              <div>
                <CheckCircle2 size={19} />
                Analytical and decision-making skills
              </div>
              <div>
                <CheckCircle2 size={19} />
                Professional skill development
              </div>
            </div>

            <Link href="/contact" className="scm-text-link">
              Connect With Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* HEAD OF DEPARTMENT */}
      <section className="scm-hod-section section-space">
        <div className="scm-container">
          <div className="scm-section-heading">
            <div className="scm-section-tag">OUR FACULTY</div>

            <h2>
              Meet Our <span>Head of Department</span>
            </h2>

            <p>
              Academic guidance and leadership supporting commerce and
              management education at DD College.
            </p>
          </div>

          <div className="scm-hod-wrapper">
            <article className="scm-hod-card">
              <div className="scm-hod-image">
                <img
                  src="/images/faculty/commerce-hod.jpg"
                  alt="Head of School of Commerce and Management"
                />
              </div>

              <div className="scm-hod-content">
                <span className="scm-hod-designation">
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
      <section className="scm-programmes section-space">
        <div className="scm-container">
          <div className="scm-section-heading">
            <div className="scm-section-tag">ACADEMIC PROGRAMMES</div>

            <h2>
              Explore Our <span>Programmes</span>
            </h2>

            <p>
              Explore undergraduate and postgraduate programmes in
              commerce and management.
            </p>
          </div>

          <div className="scm-programme-grid">
            {programmes.map((programme, index) => {
              const Icon = programme.icon;

              return (
                <article className="scm-programme-card" key={programme.shortName}>
                  <div className="scm-programme-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="scm-programme-icon">
                    <Icon size={29} />
                  </div>

                  <h3>{programme.name}</h3>

                  <span className="scm-programme-short">
                    {programme.shortName}
                  </span>

                  <p>{programme.description}</p>

                  <div className="scm-programme-duration">
                    <GraduationCap size={18} />
                    <span>{programme.duration}</span>
                  </div>

                  <Link href="/contact" className="scm-programme-link">
                    Admission Enquiry <ArrowRight size={17} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* AREAS OF STUDY */}
      <section className="scm-subjects section-space">
        <div className="scm-container">
          <div className="scm-section-heading">
            <div className="scm-section-tag">EXPLORE COMMERCE</div>

            <h2>
              Areas of <span>Commerce & Management</span>
            </h2>

            <p>
              Explore important business disciplines and develop a broader
              understanding of the commercial world.
            </p>
          </div>

          <div className="scm-subject-grid">
            {subjectAreas.map((subject, index) => {
              const Icon = subject.icon;

              return (
                <article className="scm-subject-card" key={subject.name}>
                  <div className="scm-subject-number">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="scm-subject-icon">
                    <Icon size={29} />
                  </div>

                  <h3>{subject.name}</h3>
                  <p>{subject.description}</p>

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

      {/* CAREER OPPORTUNITIES */}
      <section className="scm-careers section-space">
        <div className="scm-container scm-career-grid">
          <div className="scm-career-content">
            <div className="scm-section-tag">FUTURE POSSIBILITIES</div>

            <h2>
              Turn Business Knowledge Into
              <span> Future Opportunities</span>
            </h2>

            <p>
              A background in commerce and management can open pathways
              to a wide range of academic and professional opportunities.
              Your future direction depends on your chosen programme,
              qualifications and further studies.
            </p>
          </div>

          <div className="scm-career-list">
            {careerOptions.map((career, index) => (
              <div className="scm-career-item" key={career}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{career}</strong>
                <CheckCircle2 size={19} />
              </div>
            ))}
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
              href="/contact?department=School%20of%20Commerce%20%26%20Management#contact-form"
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
