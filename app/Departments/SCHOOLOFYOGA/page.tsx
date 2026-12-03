
import Link from "next/link";
import {
  Heart,
  Brain,
  Activity,
  Leaf,
  Flower2,
  Sun,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  BookOpen,
  GraduationCap,
  Users,
  Target,
  Award,
  BriefcaseBusiness,
  CalendarDays,
} from "lucide-react";

import "./yoga.css";

const benefits = [
  {
    icon: Heart,
    number: "01",
    title: "Physical Wellness",
    description:
      "Improve flexibility, strength, posture and physical fitness through regular yoga practice.",
  },
  {
    icon: Brain,
    number: "02",
    title: "Mental Well-being",
    description:
      "Develop concentration, mental clarity and emotional balance through meditation.",
  },
  {
    icon: Activity,
    number: "03",
    title: "Healthy Lifestyle",
    description:
      "Understand the importance of discipline, healthy habits and a balanced lifestyle.",
  },
  {
    icon: Leaf,
    number: "04",
    title: "Inner Awareness",
    description:
      "Explore traditional yoga practices that encourage self-awareness and personal growth.",
  },
];

const activities = [
  "Daily yoga practice and guided sessions",
  "Pranayama and breathing exercises",
  "Meditation and mindfulness workshops",
  "Yoga awareness programmes",
  "Health and wellness activities",
  "International Yoga Day celebrations",
];

const learningAreas = [
  {
    icon: BookOpen,
    title: "Yoga Philosophy",
    description:
      "Understand the principles, traditions and foundations of yoga.",
  },
  {
    icon: Activity,
    title: "Practical Training",
    description:
      "Learn yoga postures, breathing techniques and guided practice.",
  },
  {
    icon: Brain,
    title: "Meditation",
    description:
      "Explore mindfulness, concentration and relaxation techniques.",
  },
  {
    icon: Users,
    title: "Wellness Activities",
    description:
      "Participate in group sessions, demonstrations and awareness programmes.",
  },
];


const courses = [
  {
    icon: GraduationCap,
    level: "UNDERGRADUATE",
    title: "Bachelor of Arts (BA) in Yoga",
    description:
      "A comprehensive undergraduate programme covering yoga philosophy, human anatomy, practical yoga training, meditation, pranayama and holistic wellness.",
    duration: "As per approved programme",
  },
  {
    icon: Award,
    level: "POSTGRADUATE DIPLOMA",
    title: "Post Graduate Diploma in Yoga",
    description:
      "An advanced diploma programme focused on yoga education, therapeutic applications, meditation, pranayama, teaching methodology and wellness practices.",
    duration: "As per approved programme",
  },
  {
    icon: BookOpen,
    level: "POSTGRADUATE",
    title: "Master of Arts (MA) in Yoga",
    description:
      "An advanced postgraduate programme exploring yoga philosophy, research methodology, yogic sciences, meditation, therapeutic yoga and advanced practical training.",
    duration: "As per approved programme",
  },
];


const careers = [
  "Yoga Instructor",
  "Yoga Trainer",
  "Wellness Consultant",
  "Yoga Therapist (with relevant qualification)",
  "Fitness and Wellness Coach",
  "Yoga Centre Coordinator",
];

export default function SchoolOfYogaPage() {
  return (
    <main className="yoga-page">

      {/* HERO */}
      <section className="yoga-hero">
        <div className="yoga-hero-overlay" />

        <div className="yoga-container yoga-hero-content">
          <div className="yoga-hero-badge">
            <Flower2 size={17} />
            DD COLLEGE | SCHOOL OF YOGA
          </div>

          <h1>
            SCHOOL OF <span>YOGA</span>
          </h1>

          <div className="yoga-hero-line" />

          <p>
            Discover the harmony of mind, body and soul through the timeless
            practice of yoga, meditation and wellness. Build a healthier,
            more balanced and mindful way of living.
          </p>

          <div className="yoga-hero-buttons">
            <Link
              href="https://admissions.ddcollege.in/"
              className="yoga-btn yoga-btn-primary"
            >
              Admission Enquiry <ArrowUpRight size={18} />
            </Link>

            <a href="#about-yoga" className="yoga-btn yoga-btn-outline">
              Explore Department <ArrowRight size={18} />
            </a>
          </div>

          <div className="yoga-hero-note">
            <Sun size={19} />
            <span>LEARN</span>
            <i />
            <span>PRACTICE</span>
            <i />
            <span>TRANSFORM</span>
          </div>
        </div>

        <div className="yoga-hero-bottom">
          <span>01</span>
          <div />
          <span>WELLNESS THROUGH KNOWLEDGE & PRACTICE</span>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="yoga-breadcrumb">
        <div className="yoga-container">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Departments</span>
          <span>/</span>
          <strong>School of Yoga</strong>
        </div>
      </div>

      {/* ABOUT */}
      <section className="yoga-section" id="about-yoga">
        <div className="yoga-container yoga-about-grid">
          <div className="yoga-about-image">
            <img
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=1200&q=85"
              alt="Students practising yoga"
            />

            <div className="yoga-image-label">
              <div className="yoga-image-label-icon">
                <Flower2 size={25} />
              </div>
              <div>
                <strong>Mind & Body</strong>
                <span>Balanced Living</span>
              </div>
            </div>

            <div className="yoga-image-decoration" />
          </div>

          <div className="yoga-about-content">
            <span className="yoga-section-label">
              <span />
              ABOUT THE SCHOOL
            </span>

            <h2>
              The Art of Living Through <span>Yoga</span>
            </h2>

            <p>
              Yoga is an ancient discipline that brings together physical
              movement, breathing techniques, meditation and self-awareness.
              It promotes a balanced approach to physical, mental and
              emotional well-being.
            </p>

            <p>
              The School of Yoga at DD College aims to encourage students
              to understand yoga as a way of life, develop healthy habits
              and explore traditional practices in a supportive learning
              environment.
            </p>

            <div className="yoga-about-points">
              <div>
                <CheckCircle2 />
                <span>Holistic learning approach</span>
              </div>
              <div>
                <CheckCircle2 />
                <span>Practical yoga sessions</span>
              </div>
              <div>
                <CheckCircle2 />
                <span>Focus on health and wellness</span>
              </div>
              <div>
                <CheckCircle2 />
                <span>Personal development</span>
              </div>
            </div>

            <Link
              href="https://admissions.ddcollege.in/"
              className="yoga-text-link"
            >
              Enquire About Admission <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* HOD PROFILE */}
      <section className="yoga-section yoga-hod-section">
        <div className="yoga-container">
          <div className="yoga-section-heading">
            <span className="yoga-section-label">
              <span />
              OUR FACULTY
            </span>

            <h2>
              Meet the <span>Head of Department</span>
            </h2>

            <p>
              Academic guidance and support for learning, practice and
              personal development.
            </p>
          </div>

          <article className="yoga-hod-card">
            <div className="yoga-hod-image">
              <img
                src="/images/faculty/yoga-hod.jpg"
                alt="Head of School of Yoga"
              />
            </div>

            <div className="yoga-hod-content">
              <span className="yoga-hod-tag">
                <Flower2 size={16} />
                HEAD OF DEPARTMENT
              </span>

              <h3>HOD Name</h3>

              <p className="yoga-hod-qualification">
                Qualification / Designation
              </p>

              <div className="yoga-hod-divider" />

              <p className="yoga-hod-description">
                The School of Yoga focuses on promoting traditional yoga
                knowledge, practical learning and holistic wellness.
                Students are encouraged to develop discipline, awareness
                and a balanced approach to life.
              </p>

              <div className="yoga-hod-meta">
                <span>
                  <GraduationCap size={18} />
                  Academic Leadership
                </span>
                <span>
                  <Users size={18} />
                  Student Guidance
                </span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* COURSES OFFERED */}
      <section className="yoga-section yoga-courses">
        <div className="yoga-container">
          <div className="yoga-section-heading">
            <span className="yoga-section-label">
              <span />
              ACADEMIC PROGRAMMES
            </span>

            <h2>
              Courses <span>Offered</span>
            </h2>

            <p>
              Explore yoga-related academic and learning opportunities.
              Contact the college to confirm currently approved programmes
              and admission availability.
            </p>
          </div>

          <div className="yoga-course-grid">
            {courses.map((course, index) => {
              const Icon = course.icon;

              return (
                <article className="yoga-course-card" key={course.title}>
                  <div className="yoga-course-top">
                    <div className="yoga-course-icon">
                      <Icon size={29} />
                    </div>
                    <span>0{index + 1}</span>
                  </div>

                  <span className="yoga-course-level">
                    {course.level}
                  </span>

                  <h3>{course.title}</h3>

                  <p>{course.description}</p>

                  <div className="yoga-course-duration">
                    <CalendarDays size={17} />
                    <span>{course.duration}</span>
                  </div>

                  <Link
                    href="https://admissions.ddcollege.in/"
                    className="yoga-course-link"
                  >
                    Enquire Now <ArrowUpRight size={18} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEARNING AREAS */}
      <section className="yoga-section yoga-learning">
        <div className="yoga-container">
          <div className="yoga-section-heading">
            <span className="yoga-section-label">
              <span />
              OUR LEARNING APPROACH
            </span>

            <h2>
              Explore the World of <span>Yoga</span>
            </h2>

            <p>
              Discover the different dimensions of yoga through knowledge,
              practical sessions and wellness-based activities.
            </p>
          </div>

          <div className="yoga-learning-grid">
            {learningAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="yoga-learning-card" key={item.title}>
                  <div className="yoga-learning-top">
                    <div className="yoga-learning-icon">
                      <Icon size={27} />
                    </div>
                    <span>0{index + 1}</span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="yoga-card-line" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="yoga-section yoga-benefits">
        <div className="yoga-container">
          <div className="yoga-section-heading">
            <span className="yoga-section-label">
              <span />
              WHY YOGA?
            </span>

            <h2>
              Benefits of <span>Practising Yoga</span>
            </h2>

            <p>
              Yoga supports a healthier lifestyle by developing strength,
              awareness and balance in everyday life.
            </p>
          </div>

          <div className="yoga-benefit-grid">
            {benefits.map((item) => {
              const Icon = item.icon;

              return (
                <article className="yoga-benefit-card" key={item.title}>
                  <div className="yoga-benefit-top">
                    <div className="yoga-benefit-icon">
                      <Icon size={29} />
                    </div>
                    <span className="yoga-card-number">
                      {item.number}
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="yoga-benefit-bottom">
                    <span>DISCOVER MORE</span>
                    <ArrowUpRight size={17} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRACTICAL LEARNING */}
      <section className="yoga-section yoga-practice">
        <div className="yoga-container yoga-programme-grid">
          <div className="yoga-programme-content">
            <span className="yoga-section-label">
              <span />
              LEARNING EXPERIENCE
            </span>

            <h2>
              Learn Yoga Through <span>Practice</span>
            </h2>

            <p>
              Students can explore different aspects of yoga through guided
              practice, demonstrations and wellness activities in a supportive
              learning environment.
            </p>

            <div className="yoga-activity-list">
              {activities.map((activity) => (
                <div key={activity}>
                  <CheckCircle2 size={20} />
                  <span>{activity}</span>
                </div>
              ))}
            </div>

            <Link
              href="https://admissions.ddcollege.in/"
              className="yoga-btn yoga-btn-primary"
            >
              Know More <ArrowRight size={18} />
            </Link>
          </div>

          <div className="yoga-programme-image">
            <img
              src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1200&q=85"
              alt="Meditation and yoga practice"
            />

            <div className="yoga-practice-caption">
              <Sparkles size={22} />
              <div>
                <strong>Practice with Purpose</strong>
                <span>Build awareness and balance</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAREER OPPORTUNITIES */}
      <section className="yoga-section yoga-careers">
        <div className="yoga-container">
          <div className="yoga-section-heading">
            <span className="yoga-section-label">
              <span />
              FUTURE OPPORTUNITIES
            </span>

            <h2>
              Explore Careers in <span>Yoga & Wellness</span>
            </h2>

            <p>
              With suitable training and recognised qualifications,
              students may explore opportunities in the wellness sector.
            </p>
          </div>

          <div className="yoga-career-grid">
            {careers.map((career, index) => (
              <div className="yoga-career-item" key={career}>
                <div className="yoga-career-icon">
                  <Flower2 size={22} />
                </div>
                <strong>{career}</strong>
                <span>0{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="yoga-cta">
        <div className="yoga-cta-pattern" />

        <div className="yoga-container yoga-cta-content">
          <div className="yoga-cta-text">
            <span>
              <Target size={17} />
              BEGIN YOUR JOURNEY
            </span>

            <h2>Make Wellness a Way of Life</h2>

            <p>
              Connect with DD College to learn more about yoga-related
              learning opportunities and admission information.
            </p>
          </div>

          <Link
            href="https://admissions.ddcollege.in/"
            className="yoga-btn yoga-btn-light"
          >
            Apply for Admission <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
