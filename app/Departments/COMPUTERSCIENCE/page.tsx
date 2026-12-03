
import Link from "next/link";
import {
  Code2,
  Laptop,
  Database,
  Globe,
  BrainCircuit,
  ShieldCheck,
  GraduationCap,
  BriefcaseBusiness,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Network,
  Terminal,
  Lightbulb,
  Award,
  CalendarDays,
} from "lucide-react";

import "./computer-science.css";

const subjects = [
  {
    icon: Code2,
    title: "Programming & Coding",
    description:
      "Develop programming skills and logical thinking through languages, algorithms and problem-solving exercises.",
  },
  {
    icon: Database,
    title: "Database Management",
    description:
      "Understand database concepts, SQL, data organization, storage and information management.",
  },
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Explore modern web technologies, frontend development, backend concepts and website creation.",
  },
  {
    icon: ShieldCheck,
    title: "Cyber Security",
    description:
      "Learn about digital safety, information security, network protection and responsible computing.",
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    description:
      "Explore emerging technologies, intelligent systems, automation and introductory machine learning concepts.",
  },
  {
    icon: Network,
    title: "Computer Networks",
    description:
      "Understand computer communication, networking concepts, internet technologies and network infrastructure.",
  },
];

const courses = [
  {
    icon: GraduationCap,
    level: "UNDERGRADUATE",
    title: "Bachelor of Computer Applications (BCA)",
    description:
      "Develop practical and theoretical knowledge of computer applications, programming languages, database management, web development, software engineering and modern information technology.",
    duration: "As per university regulations",
  },

];

const learningAreas = [
  "Programming fundamentals and logical problem-solving",
  "Web design and application development",
  "Database concepts and SQL fundamentals",
  "Computer networks and internet technologies",
  "Operating systems and computer architecture",
  "Software development and testing concepts",
  "Cyber security and digital awareness",
  "Emerging technologies and computing applications",
];

const activities = [
  "Programming competitions and coding challenges",
  "Web development projects and practical assignments",
  "Technical seminars and expert sessions",
  "Computer science workshops and demonstrations",
  "Project presentations and group activities",
  "Technology awareness and innovation events",
];

const careers = [
  "Software Developer",
  "Web Developer",
  "Frontend Developer",
  "Backend Developer",
  "Database Administrator",
  "Computer Programmer",
  "IT Support Professional",
  "Network Administrator",
];

export default function ComputerSciencePage() {
  return (
    <main className="cs-page">
      {/* HERO */}
      <section className="cs-hero">
        <div className="cs-hero-overlay" />

        <div className="cs-container cs-hero-content">
          <span className="cs-eyebrow">
            DD COLLEGE | ACADEMIC DEPARTMENTS
          </span>

          <h1>
            SCHOOL OF
            <span> COMPUTER SCIENCE</span>
          </h1>

          <p>
            Building digital skills, programming knowledge and
            innovative thinking to prepare students for the
            evolving world of technology.
          </p>

          <div className="cs-hero-actions">
            <Link
              href="/contact?course=Computer%20Science#contact-form"
              className="cs-btn cs-btn-primary"
            >
              Admission Enquiry <ArrowUpRight size={18} />
            </Link>

            <a href="#cs-about" className="cs-btn cs-btn-outline">
              Explore Department <ArrowRight size={18} />
            </a>
          </div>

          <div className="cs-hero-note">
            <Code2 size={22} />
            <span>INNOVATION • TECHNOLOGY • DEVELOPMENT</span>
          </div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="cs-breadcrumb">
        <div className="cs-container">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Departments</span>
          <span>/</span>
          <strong>Computer Science</strong>
        </div>
      </div>

      {/* ABOUT */}
      <section className="cs-section" id="cs-about">
        <div className="cs-container cs-about-grid">
          <div className="cs-about-image">
            <img
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1100&q=85"
              alt="Students working together on computer technology"
            />

            <div className="cs-image-card">
              <Laptop size={30} />
              <div>
                <strong>Technology & Innovation</strong>
                <span>Learning Through Practical Skills</span>
              </div>
            </div>
          </div>

          <div className="cs-about-content">
            <span className="cs-label">ABOUT THE DEPARTMENT</span>

            <h2>
              Empowering Students Through
              <span> Computer Science</span>
            </h2>

            <p>
              Computer Science plays an important role in today&apos;s
              digital world. It provides students with knowledge
              of computing systems, programming, software,
              databases and modern information technologies.
            </p>

            <p>
              The School of Computer Science at DD College aims
              to develop technical understanding, logical
              reasoning, creativity and problem-solving abilities
              through academic learning and practical exposure.
            </p>

            <div className="cs-check-list">
              <div>
                <CheckCircle2 />
                Programming and coding skills
              </div>
              <div>
                <CheckCircle2 />
                Practical computer knowledge
              </div>
              <div>
                <CheckCircle2 />
                Logical and analytical thinking
              </div>
              <div>
                <CheckCircle2 />
                Digital and technical awareness
              </div>
            </div>

            <Link
              href="/contact?course=Computer%20Science#contact-form"
              className="cs-text-link"
            >
              Connect With Us <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* SUBJECT AREAS */}
      <section className="cs-section cs-subjects">
        <div className="cs-container">
          <div className="cs-heading">
            <span className="cs-label">
              AREAS OF COMPUTER SCIENCE
            </span>

            <h2>
              Explore the World of <span>Technology</span>
            </h2>

            <p>
              Develop knowledge of computing concepts and
              technologies that support modern digital
              applications and industries.
            </p>
          </div>

          <div className="cs-subject-grid">
            {subjects.map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="cs-subject-card" key={item.title}>
                  <div className="cs-subject-icon">
                    <Icon size={30} />
                  </div>

                  <span className="cs-number">
                    0{index + 1}
                  </span>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEARNING */}
      <section className="cs-section">
        <div className="cs-container cs-learning-grid">
          <div className="cs-learning-content">
            <span className="cs-label">ACADEMIC LEARNING</span>

            <h2>
              Learn. Create.
              <span> Innovate with Technology.</span>
            </h2>

            <p>
              Our learning approach focuses on developing
              computer knowledge through theoretical concepts,
              practical exercises, project-based learning and
              exposure to modern technology.
            </p>

            <div className="cs-learning-list">
              {learningAreas.map((item) => (
                <div key={item}>
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="cs-learning-image">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1100&q=85"
              alt="Computer science students learning technology"
            />
          </div>
        </div>
      </section>

      {/* HEAD OF DEPARTMENT */}
      <section className="cs-section cs-hod-section">
        <div className="cs-container">
          <div className="cs-heading">
            <span className="cs-label">OUR FACULTY</span>

            <h2>
              Meet the <span>Head of Department</span>
            </h2>

            <p>
              Academic guidance and leadership for technical
              learning, innovation and student development.
            </p>
          </div>

          <article className="cs-hod-card">
            <div className="cs-hod-photo-wrap">
              <img
                src="/gallery/rachna.jpeg"
                alt="Head of Department of Computer Science"
                className="cs-hod-photo"
              />
            </div>

            <div className="cs-hod-content">
              <span className="cs-hod-tag">
                HEAD OF DEPARTMENT
              </span>

              <h3>Mrs. Rachana Bhatt</h3>

              <p className="cs-hod-qualification">
                Qualification / HOD
              </p>

              <p>
                The Head of Department provides academic
                guidance and encourages students to develop
                technical knowledge, programming abilities,
                practical skills and innovative thinking.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* COURSES OFFERED */}
      <section className="hss-section hss-courses">
        <div className="hss-container">
          <div className="hss-section-heading">
            <span className="hss-section-label">
              <span />
              ACADEMIC PROGRAMMES
            </span>

            <h2>
              Courses <span>Offered</span>
            </h2>

            <p>
              Explore undergraduate learning opportunities in
              computer science and information technology.
              Contact the college for current programme details
              and admission eligibility.
            </p>
          </div>

          <div className="hss-course-grid">
            {courses.map((course, index) => {
              const Icon = course.icon;

              return (
                <article className="hss-course-card" key={course.title}>
                  <div className="hss-course-top">
                    <div className="hss-course-icon">
                      <Icon size={29} />
                    </div>
                    <span>0{index + 1}</span>
                  </div>

                  <span className="hss-course-level">
                    {course.level}
                  </span>

                  <h3>{course.title}</h3>

                  <p>{course.description}</p>

                  <div className="hss-course-duration">
                    <CalendarDays size={17} />
                    <span>{course.duration}</span>
                  </div>

                  <Link
                    href="https://admissions.ddcollege.in/"
                    className="hss-course-link"
                  >
                    Enquire Now <ArrowUpRight size={18} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRACTICAL LEARNING */}
      <section className="cs-section cs-practical">
        <div className="cs-container">
          <div className="cs-heading">
            <span className="cs-label">
              BEYOND THE CLASSROOM
            </span>

            <h2>
              Practical Learning & <span>Technical Activities</span>
            </h2>

            <p>
              Activities and practical experiences help
              students apply their knowledge and explore
              real-world technology challenges.
            </p>
          </div>

          <div className="cs-activity-grid">
            {activities.map((item, index) => (
              <div className="cs-activity-item" key={item}>
                <span className="cs-activity-count">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <Code2 size={21} />
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGY VALUES */}
      <section className="cs-section">
        <div className="cs-container cs-values-grid">
          <div className="cs-value-card">
            <Terminal size={34} />
            <h3>Technical Skills</h3>
            <p>
              Build programming knowledge, computational
              thinking and practical problem-solving abilities.
            </p>
          </div>

          <div className="cs-value-card">
            <Lightbulb size={34} />
            <h3>Innovation & Creativity</h3>
            <p>
              Encourage creative thinking and explore
              technology-based ideas and solutions.
            </p>
          </div>

          <div className="cs-value-card">
            <GraduationCap size={34} />
            <h3>Career Development</h3>
            <p>
              Develop academic and technical foundations
              for further education and professional growth.
            </p>
          </div>
        </div>
      </section>

      {/* CAREERS */}
      <section className="cs-section cs-careers">
        <div className="cs-container">
          <div className="cs-heading">
            <span className="cs-label">
              FUTURE OPPORTUNITIES
            </span>

            <h2>
              Build Your Future in <span>Technology</span>
            </h2>

            <p>
              Depending on the programme, skills, experience
              and eligibility, students may explore career
              opportunities across the technology sector.
            </p>
          </div>

          <div className="cs-career-grid">
            {careers.map((career) => (
              <div className="cs-career-item" key={career}>
                <BriefcaseBusiness size={22} />
                <strong>{career}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cs-cta">
        <div className="cs-container cs-cta-content">
          <div>
            <span>YOUR JOURNEY STARTS HERE</span>

            <h2>
              Turn Your Interest in Technology into Skills.
            </h2>

            <p>
              Contact DD College to learn more about Computer
              Science programmes, admission details and
              academic opportunities.
            </p>
          </div>

          <Link
            href="/contact?course=Computer%20Science#contact-form"
            className="cs-btn cs-btn-primary"
          >
            Admission Enquiry <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
