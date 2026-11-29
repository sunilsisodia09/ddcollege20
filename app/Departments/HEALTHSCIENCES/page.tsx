
import Link from "next/link";
import {
  HeartPulse,
  Stethoscope,
  Activity,
  Brain,
  Microscope,
  ShieldPlus,
  BookOpen,
  GraduationCap,
  BriefcaseBusiness,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Lightbulb,
  HandHeart,
  UserRound,
  FlaskConical,
  Heart,
} from "lucide-react";

import "./health-sciences.css";

const courses = [
  {
    icon: HeartPulse,
    title: "General Nursing and Midwifery",
    shortName: "GNM",
    level: "Diploma Programme",
    description:
      "Develop nursing knowledge and practical skills in patient care, healthcare assistance, community health and clinical nursing practices.",
  },
  {
    icon: Stethoscope,
    title: "Bachelor of Science in Nursing",
    shortName: "B.Sc. Nursing",
    level: "Undergraduate Programme",
    description:
      "Build professional nursing knowledge through the study of medical sciences, patient care, clinical practice and community healthcare.",
  },
  {
    icon: FlaskConical,
    title: "Diploma in Pharmacy",
    shortName: "D.Pharm",
    level: "Diploma Programme",
    description:
      "Learn pharmaceutical sciences, medicines, drug dispensing, pharmacology and the fundamentals of pharmacy practice.",
  },
];

const subjects = [
  {
    icon: HeartPulse,
    title: "Human Anatomy & Physiology",
    description:
      "Understand the structure and functions of the human body and its major systems.",
  },
  {
    icon: Stethoscope,
    title: "Nursing & Patient Care",
    description:
      "Explore the principles of patient assistance, care practices and healthcare responsibilities.",
  },
  {
    icon: Microscope,
    title: "Medical Laboratory Science",
    description:
      "Learn about laboratory methods, diagnostic procedures and scientific investigation.",
  },
  {
    icon: ShieldPlus,
    title: "Community Health",
    description:
      "Understand public health awareness, disease prevention and community wellness.",
  },
  {
    icon: Brain,
    title: "Medical Psychology",
    description:
      "Explore human behaviour, communication and the psychological aspects of healthcare.",
  },
  {
    icon: Activity,
    title: "Health & Rehabilitation",
    description:
      "Discover physical wellness, movement, rehabilitation and healthy lifestyle practices.",
  },
];

const learningAreas = [
  "Fundamentals of human anatomy and physiology",
  "Healthcare principles and patient safety",
  "Health assessment and observation",
  "Medical terminology and communication",
  "Community health and disease prevention",
  "Professional ethics and healthcare responsibilities",
];

const activities = [
  {
    icon: Stethoscope,
    title: "Healthcare Demonstrations",
    description:
      "Explore healthcare equipment, basic procedures and patient-care concepts through demonstrations.",
  },
  {
    icon: FlaskConical,
    title: "Laboratory Learning",
    description:
      "Develop scientific understanding through laboratory observation and practical learning.",
  },
  {
    icon: HandHeart,
    title: "Community Awareness",
    description:
      "Understand the importance of health education, hygiene and community wellness.",
  },
  {
    icon: Heart,
    title: "Wellness Activities",
    description:
      "Promote healthy habits, physical wellness and awareness of preventive healthcare.",
  },
];

const careers = [
  "Nursing Professional",
  "Staff Nurse (subject to qualification)",
  "Pharmacy Assistant",
  "Pharmacy Professional (subject to registration)",
  "Community Health Worker",
  "Healthcare Assistant",
  "Hospital and Clinical Services",
  "Further Studies in Health Sciences",
];

const values = [
  {
    icon: Heart,
    title: "Compassionate Care",
    description:
      "Understand the importance of empathy, respect and responsibility in healthcare.",
  },
  {
    icon: BookOpen,
    title: "Academic Excellence",
    description:
      "Build a strong foundation in healthcare knowledge and scientific concepts.",
  },
  {
    icon: Lightbulb,
    title: "Practical Understanding",
    description:
      "Connect academic learning with practical healthcare applications and awareness.",
  },
];

export default function HealthSciencesPage() {
  return (
    <main className="health-page">
      {/* HERO SECTION */}
      <section className="health-hero">
        <div className="health-hero-overlay" />

        <div className="health-container health-hero-content">
          <span className="health-eyebrow">
            DD COLLEGE | HEALTH SCIENCES
          </span>

          <h1>
            SCHOOL OF
            <span> HEALTH SCIENCES</span>
          </h1>

          <p>
            Building healthcare knowledge, practical understanding
            and compassionate values to contribute towards a healthier
            society.
          </p>

          <div className="health-hero-actions">
            <Link
              href="#courses"
              className="health-btn health-btn-primary"
            >
              Explore Courses <ArrowRight size={18} />
            </Link>

            <Link
              href="/contact?course=Health%20Sciences#contact-form"
              className="health-btn health-btn-outline"
            >
              Admission Enquiry <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="health-hero-note">
            <HeartPulse size={22} />
            <span>CARE • KNOWLEDGE • WELLNESS</span>
          </div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="health-breadcrumb">
        <div className="health-container">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Departments</span>
          <span>/</span>
          <strong>Health Sciences</strong>
        </div>
      </div>

      {/* ABOUT SECTION */}
      <section className="health-section" id="health-about">
        <div className="health-container health-about-grid">
          <div className="health-about-image">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1100&q=85"
              alt="Healthcare professionals working together"
            />

            <div className="health-image-card">
              <HeartPulse size={30} />
              <div>
                <strong>Learning for Better Healthcare</strong>
                <span>Knowledge, Care & Responsibility</span>
              </div>
            </div>
          </div>

          <div className="health-about-content">
            <span className="health-label">ABOUT THE DEPARTMENT</span>

            <h2>
              Preparing Students for a
              <span> Healthier Tomorrow</span>
            </h2>

            <p>
              Health Sciences brings together scientific knowledge,
              healthcare awareness and the principles of human
              well-being. It helps students understand the importance
              of health, prevention, care and responsible healthcare
              practices.
            </p>

            <p>
              The School of Health Sciences at DD College aims to
              encourage academic development, scientific understanding
              and awareness of the healthcare sector through
              subject-based learning and practical exposure.
            </p>

            <div className="health-check-list">
              <div>
                <CheckCircle2 size={19} />
                Foundation in health and medical sciences
              </div>

              <div>
                <CheckCircle2 size={19} />
                Understanding of human health and wellness
              </div>

              <div>
                <CheckCircle2 size={19} />
                Patient-care awareness and professional values
              </div>

              <div>
                <CheckCircle2 size={19} />
                Scientific thinking and practical understanding
              </div>
            </div>

            <Link href="#courses" className="health-text-link">
              Explore Our Courses <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* COURSES OFFERED */}
      <section className="health-section health-courses" id="courses">
        <div className="health-container">
          <div className="health-heading">
            <span className="health-label">ACADEMIC PROGRAMMES</span>

            <h2>
              Courses <span>Offered</span>
            </h2>

            <p>
              Explore the nursing and pharmacy programmes offered
              under the School of Health Sciences at DD College.
              Contact the admissions office for eligibility and
              admission details.
            </p>
          </div>

          <div className="health-course-grid">
            {courses.map((course, index) => {
              const CourseIcon = course.icon;

              return (
                <article className="health-course-card" key={course.title}>
                  <div className="health-course-top">
                    <div className="health-course-icon">
                      <CourseIcon size={28} />
                    </div>

                    <span className="health-course-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <span className="health-course-level">
                    {course.level}
                  </span>

                  <h3>{course.title}</h3>

                  <p>{course.description}</p>

                  <div className="health-course-meta">
                    <span>
                      <GraduationCap size={17} />
                      {course.shortName}
                    </span>
                  </div>

                  <Link
                    href={`/contact?course=${encodeURIComponent(course.shortName)}#contact-form`}
                    className="health-course-link"
                  >
                    Enquire Now <ArrowUpRight size={18} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SUBJECT AREAS */}
      <section className="health-section health-subjects">
        <div className="health-container">
          <div className="health-heading">
            <span className="health-label">SUBJECT AREAS</span>

            <h2>
              Explore the World of
              <span> Health Sciences</span>
            </h2>

            <p>
              Discover important healthcare and medical science
              learning areas that build a foundation for understanding
              human health and well-being.
            </p>
          </div>

          <div className="health-subject-grid">
            {subjects.map((item, index) => {
              const SubjectIcon = item.icon;

              return (
                <article className="health-subject-card" key={item.title}>
                  <div className="health-subject-icon">
                    <SubjectIcon size={29} />
                  </div>

                  <span className="health-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACADEMIC LEARNING */}
      <section className="health-section health-learning">
        <div className="health-container health-learning-grid">
          <div className="health-learning-content">
            <span className="health-label">ACADEMIC LEARNING</span>

            <h2>
              Knowledge That Supports
              <span> Better Health</span>
            </h2>

            <p>
              Healthcare education combines scientific understanding,
              communication, responsibility and awareness of human
              well-being. Students are encouraged to develop a
              foundation in healthcare concepts and professional values.
            </p>

            <div className="health-learning-list">
              {learningAreas.map((item) => (
                <div key={item}>
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="/contact?course=Health%20Sciences#contact-form"
              className="health-btn health-btn-primary"
            >
              Enquire About Admissions <ArrowRight size={18} />
            </Link>
          </div>

          <div className="health-learning-image">
            <img
              src="https://images.unsplash.com/photo-1551076805-e1869033e561?w=1100&q=85"
              alt="Medical professional working in healthcare"
            />
          </div>
        </div>
      </section>

      {/* FACULTY */}
      <section className="health-section health-hod-section">
        <div className="health-container">
          <div className="health-heading">
            <span className="health-label">OUR FACULTY</span>

            <h2>
              Academic Guidance &
              <span> Faculty Support</span>
            </h2>

            <p>
              Guidance and academic support help students develop
              healthcare knowledge, professional awareness and
              responsible learning habits.
            </p>
          </div>

          <article className="health-hod-card">
            <div className="health-hod-photo-wrap">
              <img
                src="/images/faculty/health-sciences-hod.jpg"
                alt="Health Sciences Department faculty"
                className="health-hod-photo"
              />
            </div>

            <div className="health-hod-content">
              <span className="health-hod-tag">
                HEALTH SCIENCES DEPARTMENT
              </span>

              <h3>Faculty & Department Leadership</h3>

              <p className="health-hod-qualification">
                Academic guidance and student development
              </p>

              <p>
                The department encourages students to strengthen
                their understanding of healthcare concepts, develop
                professional values and explore the importance of
                responsible healthcare practices.
              </p>

              <div className="health-faculty-detail">
                <UserRound size={19} />
                <span>Dedicated academic support</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* PRACTICAL ACTIVITIES */}
      <section className="health-section health-activities">
        <div className="health-container">
          <div className="health-heading">
            <span className="health-label">BEYOND THE CLASSROOM</span>

            <h2>
              Practical Exposure &
              <span> Healthcare Activities</span>
            </h2>

            <p>
              Educational activities encourage students to connect
              academic concepts with healthcare awareness and
              practical understanding.
            </p>
          </div>

          <div className="health-activity-grid">
            {activities.map((item, index) => {
              const ActivityIcon = item.icon;

              return (
                <article className="health-activity-card" key={item.title}>
                  <span className="health-activity-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <ActivityIcon size={31} />

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* DEPARTMENT VALUES */}
      <section className="health-section health-values">
        <div className="health-container">
          <div className="health-heading">
            <span className="health-label">OUR COMMITMENT</span>

            <h2>
              Values That Shape
              <span> Healthcare Education</span>
            </h2>
          </div>

          <div className="health-values-grid">
            {values.map((value) => {
              const ValueIcon = value.icon;

              return (
                <article className="health-value-card" key={value.title}>
                  <div className="health-value-icon">
                    <ValueIcon size={33} />
                  </div>

                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAREER OPPORTUNITIES */}
      <section className="health-section health-careers">
        <div className="health-container">
          <div className="health-heading">
            <span className="health-label">FUTURE OPPORTUNITIES</span>

            <h2>
              Build Your Future in
              <span> Healthcare</span>
            </h2>

            <p>
              Career pathways depend on the programme completed,
              professional qualifications, applicable registration
              and eligibility requirements.
            </p>
          </div>

          <div className="health-career-grid">
            {careers.map((career) => (
              <div className="health-career-item" key={career}>
                <BriefcaseBusiness size={21} />
                <strong>{career}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="health-cta">
        <div className="health-container health-cta-content">
          <div>
            <span>YOUR JOURNEY STARTS HERE</span>

            <h2>
              Learn Today. Contribute to a Healthier Tomorrow.
            </h2>

            <p>
              Connect with DD College to learn about GNM,
              B.Sc. Nursing, D.Pharm programmes, admission
              eligibility and academic opportunities.
            </p>
          </div>

          <div className="health-cta-actions">
            <Link
              href="https://admissions.ddcollege.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="health-btn health-btn-primary"
            >
              Apply Now <ArrowUpRight size={18} />
            </Link>

            <Link
              href="/contact"
              className="health-btn health-btn-outline"
            >
              Contact College <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
