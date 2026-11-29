
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  Globe,
  Landmark,
  Users,
  Scale,
  GraduationCap,
  BriefcaseBusiness,
  MessageCircle,
  HeartHandshake,
  Library,
  Lightbulb,
  CheckCircle2,
  Award,
  Target,
  BookMarked,
  CalendarDays,
} from "lucide-react";

import "./humanities.css";

const subjects = [
  {
    icon: Landmark,
    title: "History",
    description:
      "Understand historical events, civilizations, cultures and developments that have shaped our world.",
  },
  {
    icon: Scale,
    title: "Political Science",
    description:
      "Explore political systems, governance, democracy, public administration and constitutional values.",
  },
  {
    icon: Users,
    title: "Sociology",
    description:
      "Study society, social institutions, communities, relationships and changing social structures.",
  },
  {
    icon: Brain,
    title: "Psychology",
    description:
      "Discover human behaviour, mental processes, emotions and individual development.",
  },
  {
    icon: BookOpen,
    title: "Literature",
    description:
      "Explore language, literary works, creative expression and different cultural perspectives.",
  },
  {
    icon: Globe,
    title: "Social Development",
    description:
      "Understand social challenges, community development, equality and sustainable progress.",
  },
];

const learningPoints = [
  "Critical and analytical thinking",
  "Communication and presentation skills",
  "Understanding society and culture",
  "Research and interpretation",
  "Problem-solving and decision-making",
  "Ethical and responsible citizenship",
];

const activities = [
  {
    icon: MessageCircle,
    title: "Group Discussions",
    description:
      "Exchange ideas, listen to different viewpoints and develop confidence in expressing opinions.",
  },
  {
    icon: Library,
    title: "Reading & Research",
    description:
      "Develop reading habits, explore academic resources and strengthen research skills.",
  },
  {
    icon: HeartHandshake,
    title: "Community Awareness",
    description:
      "Understand social concerns, community needs and responsible citizenship.",
  },
  {
    icon: Lightbulb,
    title: "Seminars & Presentations",
    description:
      "Explore important topics and improve communication and analytical abilities.",
  },
];

const careers = [
  "Teaching and Education",
  "Civil Services",
  "Social Work",
  "Research and Analysis",
  "Public Administration",
  "Media and Communication",
  "Human Resources",
  "Community Development",
];

const courses = [
  {
    icon: GraduationCap,
    level: "UNDERGRADUATE",
    title: "Bachelor of Arts (B.A.)",
    description:
      "Develop knowledge across humanities and social science subjects through a broad undergraduate education.",
    duration: "As per university regulations",
  },
];

export default function HumanitiesSocialSciencesPage() {
  return (
    <main className="hss-page">

      {/* HERO SECTION */}
      <section className="hss-hero">
        <div className="hss-hero-overlay" />

        <div className="hss-container hss-hero-content">
          <div className="hss-hero-badge">
            <BookOpen size={17} />
            DD COLLEGE | ACADEMIC DEPARTMENTS
          </div>

          <h1>
            SCHOOL OF <span>HUMANITIES & SOCIAL SCIENCES</span>
          </h1>

          <div className="hss-hero-line" />

          <p>
            Explore human experiences, society, culture, history and ideas.
            Develop critical thinking, social awareness and a deeper
            understanding of the world around you.
          </p>

          <div className="hss-hero-actions">
            <Link
              href="https://admissions.ddcollege.in/"
              className="hss-btn hss-btn-primary"
            >
              Admission Enquiry <ArrowUpRight size={18} />
            </Link>

            <a href="#about-hss" className="hss-btn hss-btn-outline">
              Explore Department <ArrowRight size={18} />
            </a>
          </div>

          <div className="hss-hero-note">
            <span>LEARN</span>
            <i />
            <span>UNDERSTAND</span>
            <i />
            <span>INSPIRE</span>
          </div>
        </div>

        <div className="hss-hero-bottom">
          <span>01</span>
          <div />
          <span>KNOWLEDGE • CULTURE • SOCIETY</span>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="hss-breadcrumb">
        <div className="hss-container">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Departments</span>
          <span>/</span>
          <strong>Humanities & Social Sciences</strong>
        </div>
      </div>

      {/* ABOUT SECTION */}
      <section className="hss-section" id="about-hss">
        <div className="hss-container hss-about-grid">
          <div className="hss-about-image">
            <img
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1200&q=85"
              alt="Books and learning resources for humanities"
            />

            <div className="hss-image-label">
              <div className="hss-image-label-icon">
                <BookOpen size={25} />
              </div>
              <div>
                <strong>Knowledge & Learning</strong>
                <span>Explore New Perspectives</span>
              </div>
            </div>

            <div className="hss-image-decoration" />
          </div>

          <div className="hss-about-content">
            <span className="hss-section-label">
              <span />
              ABOUT THE DEPARTMENT
            </span>

            <h2>
              Understanding People, <span>Society & the World</span>
            </h2>

            <p>
              The Department of Humanities & Social Sciences focuses on
              understanding human behaviour, social relationships, history,
              culture, institutions and ideas that shape society.
            </p>

            <p>
              Through interdisciplinary learning, discussion, reading and
              research-oriented activities, students are encouraged to develop
              independent thinking, social responsibility and a broader
              perspective on contemporary issues.
            </p>

            <div className="hss-check-list">
              {[
                "Interdisciplinary learning and exploration",
                "Understanding social and cultural diversity",
                "Critical thinking and research orientation",
                "Awareness of contemporary social issues",
              ].map((item) => (
                <div className="hss-check-item" key={item}>
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="https://admissions.ddcollege.in/"
              className="hss-text-link"
            >
              Enquire About Admission <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* HOD PROFILE */}
      <section className="hss-section hss-hod-section">
        <div className="hss-container">
          <div className="hss-section-heading">
            <span className="hss-section-label">
              <span />
              OUR FACULTY
            </span>

            <h2>
              Meet the <span>Head of Department</span>
            </h2>

            <p>
              Academic leadership and guidance to support students in
              developing knowledge, perspective and confidence.
            </p>
          </div>

          <article className="hss-hod-card">
            <div className="hss-hod-image">
              <img
                src="/images/faculty/humanities-hod.jpg"
                alt="Head of Humanities and Social Sciences"
              />
            </div>

            <div className="hss-hod-content">
              <span className="hss-hod-tag">
                <GraduationCap size={17} />
                HEAD OF DEPARTMENT
              </span>

              <h3>Divyanshi</h3>

              <p className="hss-hod-qualification">
                Qualification / Designation
              </p>

              <div className="hss-hod-divider" />

              <p className="hss-hod-description">
                The Department of Humanities & Social Sciences encourages
                students to explore different perspectives, develop
                analytical abilities and understand the social and cultural
                dimensions of the world.
              </p>

              <div className="hss-hod-meta">
                <span>
                  <BookMarked size={18} />
                  Academic Guidance
                </span>
                <span>
                  <Users size={18} />
                  Student Development
                </span>
              </div>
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
              Explore undergraduate learning opportunities in humanities
              and social sciences. Contact the college for current
              programme details and admission eligibility.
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

      {/* SUBJECT AREAS */}
      <section className="hss-section hss-section-light">
        <div className="hss-container">
          <div className="hss-section-heading">
            <span className="hss-section-label">
              <span />
              AREAS OF LEARNING
            </span>

            <h2>
              Explore Different Fields of <span>Knowledge</span>
            </h2>

            <p>
              Humanities and social sciences bring together different
              disciplines to help students understand individuals,
              communities and the wider world.
            </p>
          </div>

          <div className="hss-subject-grid">
            {subjects.map((subject, index) => {
              const Icon = subject.icon;

              return (
                <article className="hss-subject-card" key={subject.title}>
                  <div className="hss-subject-top">
                    <div className="hss-icon">
                      <Icon size={27} />
                    </div>
                    <span>0{index + 1}</span>
                  </div>

                  <h3>{subject.title}</h3>

                  <p>{subject.description}</p>

                  <div className="hss-card-line" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEARNING APPROACH */}
      <section className="hss-section">
        <div className="hss-container hss-learning-grid">
          <div className="hss-learning-content">
            <span className="hss-section-label">
              <span />
              OUR LEARNING APPROACH
            </span>

            <h2>
              Education That Develops <span>Perspective & Purpose</span>
            </h2>

            <p>
              Learning in humanities and social sciences goes beyond
              textbooks. It encourages students to question, analyse,
              communicate and understand different perspectives.
            </p>

            <div className="hss-learning-list">
              {learningPoints.map((point) => (
                <div className="hss-learning-item" key={point}>
                  <CheckCircle2 size={19} />
                  <span>{point}</span>
                </div>
              ))}
            </div>

            <Link
              href="https://admissions.ddcollege.in/"
              className="hss-btn hss-btn-primary"
            >
              Know More <ArrowRight size={18} />
            </Link>
          </div>

          <div className="hss-learning-image">
            <img
              src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1100&q=85"
              alt="Students collaborating in an academic discussion"
            />

            <div className="hss-learning-caption">
              <Lightbulb size={22} />
              <div>
                <strong>Think Beyond Textbooks</strong>
                <span>Learn through ideas and discussion</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="hss-section hss-section-light">
        <div className="hss-container">
          <div className="hss-section-heading">
            <span className="hss-section-label">
              <span />
              BEYOND THE CLASSROOM
            </span>

            <h2>
              Learning Through <span>Ideas & Experiences</span>
            </h2>

            <p>
              Academic and co-curricular activities can help students connect
              theoretical knowledge with real-world experiences.
            </p>
          </div>

          <div className="hss-activity-grid">
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <article className="hss-activity-card" key={activity.title}>
                  <div className="hss-activity-top">
                    <div className="hss-activity-icon">
                      <Icon size={26} />
                    </div>
                    <span>0{index + 1}</span>
                  </div>

                  <h3>{activity.title}</h3>

                  <p>{activity.description}</p>

                  <div className="hss-card-line" />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CAREER OPPORTUNITIES */}
      <section className="hss-section">
        <div className="hss-container">
          <div className="hss-section-heading">
            <span className="hss-section-label">
              <span />
              FUTURE OPPORTUNITIES
            </span>

            <h2>
              Build a Foundation for <span>Diverse Career Paths</span>
            </h2>

            <p>
              Knowledge of humanities and social sciences can support
              further study and career exploration across education,
              public service, research and social development.
              Career eligibility depends on relevant qualifications
              and experience.
            </p>
          </div>

          <div className="hss-career-grid">
            {careers.map((career, index) => (
              <div className="hss-career-item" key={career}>
                <div className="hss-career-icon">
                  <BriefcaseBusiness size={20} />
                </div>
                <span>{career}</span>
                <strong>0{index + 1}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEPARTMENT VISION */}
      <section className="hss-values-section">
        <div className="hss-values-pattern" />

        <div className="hss-container hss-values-content">
          <div className="hss-values-text">
            <span className="hss-values-eyebrow">
              <Target size={17} />
              OUR VISION
            </span>

            <h2>
              Creating Thoughtful, Aware and Responsible Individuals
            </h2>

            <p>
              We encourage learners to appreciate diversity, respect
              different perspectives and contribute positively to society
              through knowledge, understanding and responsible action.
            </p>
          </div>

          <div className="hss-values-icon">
            <GraduationCap size={76} strokeWidth={1.3} />
          </div>
        </div>
      </section>

      {/* ADMISSION CTA */}
      <section className="hss-cta">
        <div className="hss-cta-pattern" />

        <div className="hss-container hss-cta-content">
          <div>
            <span className="hss-cta-label">
              <Award size={17} />
              BEGIN YOUR JOURNEY
            </span>

            <h2>Begin Your Learning Journey at DD College</h2>

            <p>
              Interested in humanities and social sciences? Connect with
              DD College to learn more about available programmes,
              eligibility and admission details.
            </p>
          </div>

          <Link
            href="https://admissions.ddcollege.in/"
            className="hss-btn hss-btn-light"
          >
            Apply for Admission <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
