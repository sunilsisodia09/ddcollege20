
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  Download,
  FileText,
  Gavel,
  GraduationCap,
  Landmark,
  Library,
  Scale,
  ShieldCheck,
  Users,
  Handshake,
  Target,
  Eye,
  Award,
  CalendarDays,
  Image as ImageIcon,
  Mail,
} from "lucide-react";

import "./law.css";

const subjects = [
  {
    icon: Landmark,
    title: "Constitutional Law",
    description:
      "Study constitutional principles, fundamental rights, duties and the structure of government.",
  },
  {
    icon: Scale,
    title: "Criminal Law",
    description:
      "Explore criminal justice, offences, legal procedures and the principles of justice.",
  },
  {
    icon: FileText,
    title: "Civil Law",
    description:
      "Understand civil disputes, legal rights, contracts and remedies.",
  },
  {
    icon: ShieldCheck,
    title: "Human Rights Law",
    description:
      "Learn about equality, human rights, individual freedoms and legal protection.",
  },
];

const learningAreas = [
  "Introduction to the Indian legal system",
  "Constitutional principles and fundamental rights",
  "Legal research and case study analysis",
  "Legal drafting and documentation",
  "Court procedures and legal terminology",
  "Professional ethics and responsibilities",
];

const activities = [
  "Moot court and mock trial activities",
  "Legal awareness programmes",
  "Debates and group discussions",
  "Case study presentations",
  "Legal research and writing exercises",
  "Constitution Day and legal literacy events",
];

const facilities = [
  {
    icon: Library,
    title: "Learning Resources",
    description:
      "Academic resources and reference materials to support legal studies.",
  },
  {
    icon: Gavel,
    title: "Practical Learning",
    description:
      "Case studies, discussions and simulated legal activities.",
  },
  {
    icon: Users,
    title: "Academic Guidance",
    description:
      "Faculty guidance and opportunities for collaborative learning.",
  },
  {
    icon: Building2,
    title: "Campus Facilities",
    description:
      "Access to college learning spaces and student support facilities.",
  },
];

const faculty = [
  {
    name: "Faculty Member 01",
    designation: "Assistant Professor / Lecturer",
    qualification: "Add verified qualification",
    image: "/gallery/fac.png",
  },
  {
    name: "Faculty Member 02",
    designation: "Assistant Professor / Lecturer",
    qualification: "Add verified qualification",
    image: "/gallery/facb.png",
  },
  {
    name: "Faculty Member 03",
    designation: "Assistant Professor / Lecturer",
    qualification: "Add verified qualification",
   image: "/gallery/faca.png",
  },
];

const documents = [
  {
    title: "Documents",
    description: "Department Teachers information.",
    file: "/pdf.pdf",
  },
   
    {
    title: "Documents of BCI",
    description: "  BCI information.",
    file: "/pdfa.pdf",
  },
   {
    title: "Documents of Affiliation",
    description: "  Affiliated to Veer Madho Singh Bhandari Uttarakhand Technical University.",
    file: "/pdfb.pdf",
  },
];

const gallery = [
  {
    image: "/gallery/law.png",
    title: "Department",
  },
  {
      image: "/gallery/lawa.png",
    title: "Legal Resources",
  },

  {
    image: "/lawt.png",
    title: "Academic Events",
  },
];

export default function DepartmentOfLawPage() {
  return (
    <main className="law-page">
      {/* HERO */}
      <section className="law-hero">
        <div className="law-hero-pattern" />
        <div className="law-container law-hero-grid">
          <div className="law-hero-content">
            <span className="law-eyebrow">
              <Scale size={16} />
              D.D. COLLEGE 
            </span>

            <h1>
              School
              <span> Of Law</span>
            </h1>

            <p>
              Building legal knowledge, critical thinking and a deeper
              understanding of justice, rights and responsibilities in society.
            </p>

            <div className="law-hero-actions">
              <Link
                href="/contact?course=Law#contact-form"
                className="law-btn law-btn-primary"
              >
                Admission Enquiry <ArrowUpRight size={18} />
              </Link>

              <a href="#law-about" className="law-btn law-btn-outline">
                Explore Department <ArrowRight size={18} />
              </a>
            </div>

            <div className="law-hero-bottom">
              <span>KNOWLEDGE</span>
              <i />
              <span>JUSTICE</span>
              <i />
              <span>EQUALITY</span>
            </div>
          </div>

          <div className="law-hero-visual">
            <div className="law-hero-image">
              <img
                src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=1100&q=85"
                alt="Law books and justice"
              />
            </div>
            <div className="law-hero-floating">
              <div className="law-floating-icon">
                <Scale size={27} />
              </div>
              <div>
                <strong>Justice & Integrity</strong>
                <span>Learning for a fair society</span>
              </div>
            </div>
            <div className="law-hero-stamp">
              <Landmark size={36} />
            </div>
          </div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="law-breadcrumb">
        <div className="law-container">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Departments</span>
          <span>/</span>
          <strong>Department of Law</strong>
        </div>
      </div>

      {/* ABOUT DEPARTMENT */}
      <section className="law-section" id="law-about">
        <div className="law-container law-about-grid">
          <div className="law-about-visual">
            <img
              src="/gallery/law.png"
              alt="Department of Law"
            />
            <div className="law-about-badge">
              <Scale size={27} />
              <div>
                <strong>Law & Justice</strong>
                <span>Academic Excellence</span>
              </div>
            </div>
          </div>

          <div className="law-about-content">
            <span className="law-label">ABOUT THE DEPARTMENT</span>
            <h2>
              Education That Builds
              <span> Justice & Responsibility</span>
            </h2>
            <p>
              Legal education helps students understand the laws, institutions
              and principles that shape society. It encourages analytical
              thinking, communication, research and responsible decision-making.
            </p>
            <p>
              The Department of Law at D.D. College aims to promote awareness
              of legal rights, constitutional values, justice and the rule of
              law through academic learning and educational activities.
            </p>

            <div className="law-check-list">
              {[
                "Understanding legal principles",
                "Critical and analytical thinking",
                "Legal research and communication",
                "Awareness of rights and duties",
              ].map((item) => (
                <div key={item}>
                  <CheckCircle2 size={19} />
                  {item}
                </div>
              ))}
            </div>

            <a href="#law-vision" className="law-text-link">
              Discover Our Vision <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* VISION AND MISSION */}
      <section className="law-section law-vision-section" id="law-vision">
        <div className="law-container">
          <div className="law-heading">
            <span className="law-label">OUR DIRECTION</span>
            <h2>
              Vision & <span>Mission</span>
            </h2>
            <p>
              Creating an educational environment that encourages knowledge,
              responsibility and respect for the law.
            </p>
          </div>

          <div className="law-vision-grid">
            <article className="law-vision-card">
              <div className="law-round-icon">
                <Eye size={27} />
              </div>
              <span>OUR VISION</span>
              <h3>Knowledge with Purpose</h3>
              <p>
                To encourage legal awareness, ethical values, critical thinking
                and respect for justice and constitutional principles.
              </p>
            </article>

            <article className="law-vision-card law-vision-highlight">
              <div className="law-round-icon">
                <Target size={27} />
              </div>
              <span>OUR MISSION</span>
              <h3>Learning with Responsibility</h3>
              <p>
                To support students through academic learning, research,
                practical activities and an understanding of their rights
                and responsibilities.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* PRINCIPAL */}
      <section className="law-section law-leadership-section">
        <div className="law-container">
          <div className="law-heading">
            <span className="law-label">COLLEGE LEADERSHIP</span>
            <h2>
              Message From <span>The Principal</span>
            </h2>
          </div>

          <article className="law-leader-card">
            <div className="law-leader-image">
              <img
                src="/gallery/prinlaw.png"
                alt="Principal of D.D. College"
              />
              <span>PRINCIPAL</span>
            </div>

            <div className="law-leader-content">
              <span className="law-label">ACADEMIC LEADERSHIP</span>
              <h3>Dr. Parveen Kumar Rathi</h3>
              <strong className="law-designation">
                Principal, D.D. College law
              </strong>
              <p>
             Dear Students, Parents, and Esteemed Visitors,
              </p>
              <p>
               

It gives me immense pleasure to welcome you to the Department of Law at DD College.

Legal education plays a vital role in shaping responsible citizens, ethical professionals, and future leaders who can contribute meaningfully to society. At DD College, we are committed to providing quality legal education that combines strong academic foundations with practical knowledge, professional ethics, and a sense of social responsibility.
Our aim is to create an environment where students develop critical thinking, legal reasoning, research skills, and confidence to meet the evolving challenges of the legal profession. Through dedicated faculty, interactive learning, moot court activities, seminars, workshops, and practical exposure, we strive to prepare our students for successful careers in the legal field.
              </p>
              <div className="law-leader-sign">
                <Award size={22} />
                <span>Leadership & Academic Excellence</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* HOD */}
      <section className="law-section law-hod-section">
        <div className="law-container">
          <div className="law-heading">
            <span className="law-label">DEPARTMENT LEADERSHIP</span>
            <h2>
              Meet Our <span>Head of Department</span>
            </h2>
            <p>
              Academic guidance and leadership for learning, research and
              understanding the legal system.
            </p>
          </div>

          <article className="law-hod-card">
            <div className="law-hod-photo-wrap">
              <img
                       src="/gallery/hodlaw.png"
                alt="Head of Department of Law"
                className="law-hod-photo"
              />
            </div>

            <div className="law-hod-content">
              <span className="law-hod-tag">HEAD OF DEPARTMENT</span>
              <h3>Maheshwar narayan joshi</h3>
              <p className="law-hod-qualification">
                Hod
              </p>
              <p>
                The Head of Department provides academic guidance and supports
                students in developing legal knowledge, critical thinking and
                professional values.
              </p>
             
              <div className="law-hod-points">
                <span><CheckCircle2 size={17} /> Academic Guidance</span>
                <span><CheckCircle2 size={17} /> Student Development</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* FACULTY */}
      <section className="law-section law-faculty-section">
        <div className="law-container">
          <div className="law-heading">
            <span className="law-label">OUR ACADEMIC TEAM</span>
            <h2>
              Meet Our <span>Faculty Members</span>
            </h2>
            <p>
              Dedicated academic professionals supporting student learning
              and development.
            </p>
          </div>

          <div className="law-faculty-grid">
            {faculty.map((member) => (
              <article className="law-faculty-card" key={member.name}>
                <div className="law-faculty-image">
                  <img src={member.image} alt={member.name} />
                </div>
                <div className="law-faculty-info">
                  <span>DEPARTMENT OF LAW</span>
                  <h3>{member.name}</h3>
                  <strong>{member.designation}</strong>
                  <p>{member.qualification}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SUBJECTS */}
      <section className="law-section law-subjects">
        <div className="law-container">
          <div className="law-heading">
            <span className="law-label">AREAS OF LEGAL STUDY</span>
            <h2>
              Explore Important <span>Law Subjects</span>
            </h2>
            <p>
              Develop an understanding of important legal concepts, rights,
              institutions and the justice system.
            </p>
          </div>

          <div className="law-subject-grid">
            {subjects.map((item, index) => {
              const Icon = item.icon;
              return (
                <article className="law-subject-card" key={item.title}>
                  <div className="law-subject-icon">
                    <Icon size={28} />
                  </div>
                  <span className="law-number">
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
      <section className="law-section">
        <div className="law-container law-learning-grid">
          <div className="law-learning-content">
            <span className="law-label">ACADEMIC LEARNING</span>
            <h2>
              Learn to Think.
              <span> Understand the Law.</span>
            </h2>
            <p>
              Legal studies encourage students to examine real-world issues,
              understand legal frameworks and develop responsible perspectives
              on justice and society.
            </p>

            <div className="law-learning-list">
              {learningAreas.map((item) => (
                <div key={item}>
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="law-learning-image">
            <img
              src="https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=1100&q=85"
              alt="Law library and legal education"
            />
          </div>
        </div>
      </section>

      {/* FACILITIES */}
      <section className="law-section law-facilities-section">
        <div className="law-container">
          <div className="law-heading">
            <span className="law-label">LEARNING ENVIRONMENT</span>
            <h2>
              Department <span>Facilities</span>
            </h2>
            <p>
              Academic resources and activities that support the learning
              experience.
            </p>
          </div>

          <div className="law-facility-grid">
            {facilities.map((item) => {
              const Icon = item.icon;
              return (
                <article className="law-facility-card" key={item.title}>
                  <div className="law-facility-icon">
                    <Icon size={28} />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ACTIVITIES */}
      <section className="law-section law-activities">
        <div className="law-container">
          <div className="law-heading">
            <span className="law-label">BEYOND THE CLASSROOM</span>
            <h2>
              Practical Exposure & <span>Legal Activities</span>
            </h2>
            <p>
              Educational activities help students connect legal concepts
              with real-world situations.
            </p>
          </div>

          <div className="law-activity-grid">
            {activities.map((item, index) => (
              <div className="law-activity-item" key={item}>
                <span className="law-activity-count">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Gavel size={21} />
                <strong>{item}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="law-section law-gallery-section">
        <div className="law-container">
          <div className="law-heading">
            <span className="law-label">CAMPUS MOMENTS</span>
            <h2>
              Department <span>Gallery</span>
            </h2>
            <p>
              Explore the academic spaces and activities of the Department
              of Law.
            </p>
          </div>

          <div className="law-gallery-grid">
            {gallery.map((item) => (
              <article className="law-gallery-item" key={item.title}>
                <img src={item.image} alt={item.title} />
                <div className="law-gallery-caption">
                  <ImageIcon size={18} />
                  <strong>{item.title}</strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DOCUMENTS */}
      <section className="law-section law-documents-section">
        <div className="law-container">
          <div className="law-heading">
            <span className="law-label">STUDENT RESOURCES</span>
            <h2>
              Documents & <span>Downloads</span>
            </h2>
            <p>
              Access available academic documents and department resources.
            </p>
          </div>

          <div className="law-document-grid">
            {documents.map((item) => (
              <article className="law-document-card" key={item.title}>
                <div className="law-document-icon">
                  <FileText size={28} />
                </div>
                <div className="law-document-info">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a
                    href={item.file}
                    download
                    className="law-download-link"
                  >
                    Download PDF <Download size={17} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CAREERS */}
      <section className="law-section law-careers">
        <div className="law-container">
          <div className="law-heading">
            <span className="law-label">FUTURE OPPORTUNITIES</span>
            <h2>
              Explore Your Future in <span>Legal Studies</span>
            </h2>
            <p>
              Depending on the programme, eligibility, professional
              qualifications and applicable regulatory requirements,
              students may explore these pathways.
            </p>
          </div>

          <div className="law-career-grid">
            {[
              "Advocate",
              "Legal Advisor",
              "Corporate Legal Professional",
              "Judicial Services",
              "Legal Researcher",
              "Legal Assistant",
            ].map((career) => (
              <div className="law-career-item" key={career}>
                <BriefcaseBusiness size={22} />
                <strong>{career}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="law-cta">
        <div className="law-container law-cta-content">
          <div>
            <span>YOUR JOURNEY STARTS HERE</span>
            <h2>Learn the Law. Make a Difference.</h2>
            <p>
              Contact D.D. College to know more about the Department of Law
              and available academic programmes.
            </p>
          </div>
          <Link
            href="/contact?course=Law#contact-form"
            className="law-btn law-btn-primary"
          >
            Admission Enquiry <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>
    </main>
  );
}
