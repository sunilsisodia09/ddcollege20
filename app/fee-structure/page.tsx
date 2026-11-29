
import Link from "next/link";
import {
  ArrowRight,
  Download,
  GraduationCap,
  BookOpen,
  IndianRupee,
  Phone,
  ShieldCheck,
  FileText,
} from "lucide-react";
import "./fee-structure.css";

const feeCategories = [
  {
    title: "Undergraduate Programmes",
    subtitle: "Bachelor Degree Courses",
    courses: [
      { name: "Bachelor of Arts (B.A.)", duration: "3 Years", fee: "Contact College" },
      { name: "Bachelor of Commerce (B.Com.)", duration: "3 Years", fee: "Contact College" },
      { name: "Bachelor of Science (B.Sc.)", duration: "3 Years", fee: "Contact College" },
      { name: "Bachelor of Computer Applications (BCA)", duration: "3 Years", fee: "Contact College" },
      { name: "Bachelor of Business Administration (BBA)", duration: "3 Years", fee: "Contact College" },
      { name: "Bachelor of Education (B.Ed.)", duration: "2 Years", fee: "Contact College" },
      { name: "Bachelor of Laws (LL.B.)", duration: "3 Years", fee: "Contact College" },
    ],
  },
  {
    title: "Postgraduate Programmes",
    subtitle: "Master Degree Courses",
    courses: [
      { name: "Master of Arts (M.A.)", duration: "2 Years", fee: "Contact College" },
      { name: "Master of Commerce (M.Com.)", duration: "2 Years", fee: "Contact College" },
      { name: "Master of Science (M.Sc.)", duration: "2 Years", fee: "Contact College" },
      { name: "M.Sc. Agriculture (Agronomy)", duration: "2 Years", fee: "Contact College" },
      { name: "M.Sc. Horticulture", duration: "2 Years", fee: "Contact College" },
    ],
  },
  {
    title: "Professional Programmes",
    subtitle: "Career-Oriented Courses",
    courses: [
      { name: "Nursing Programmes", duration: "As per course", fee: "Contact College" },
      { name: "Yoga Programmes", duration: "As per course", fee: "Contact College" },
      { name: "Health Science Programmes", duration: "As per course", fee: "Contact College" },
      { name: "Computer Science Programmes", duration: "As per course", fee: "Contact College" },
    ],
  },
];

export default function FeeStructurePage() {
  return (
    <main className="fee-page">
      <section className="fee-hero">
        <div className="fee-hero-overlay" />
        <div className="fee-container fee-hero-content">
          <span className="fee-eyebrow">
            DD COLLEGE DEHRADUN
          </span>
          <h1>Fee Structure</h1>
          <p>
            Explore programme-wise fee information and plan your academic
            journey with confidence.
          </p>

          <div className="fee-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Fee Structure</span>
          </div>
        </div>
      </section>

      <section className="fee-intro fee-container">
        <div className="fee-intro-icon">
          <IndianRupee size={32} />
        </div>
        <div>
          <span className="fee-section-label">ADMISSION INFORMATION</span>
          <h2>Programme Wise Fee Details</h2>
          <p>
            Find information about the academic programmes offered at DD
            College. Contact the admission office for the latest approved
            fee details.
          </p>
        </div>
      </section>

      <section className="fee-highlights fee-container">
        <div className="fee-highlight-card">
          <GraduationCap size={29} />
          <div>
            <h3>Multiple Programmes</h3>
            <p>UG, PG and Professional Courses</p>
          </div>
        </div>

        <div className="fee-highlight-card">
          <ShieldCheck size={29} />
          <div>
            <h3>Admission Guidance</h3>
            <p>Get assistance from our team</p>
          </div>
        </div>

        <div className="fee-highlight-card">
          <FileText size={29} />
          <div>
            <h3>Fee Information</h3>
            <p>Contact college for latest fees</p>
          </div>
        </div>
      </section>

      <section className="fee-courses-section">
        <div className="fee-container">
          <div className="fee-heading">
            <span className="fee-section-label">COURSES & FEES</span>
            <h2>Explore Our Fee Structure</h2>
            <p>
              Select your preferred programme and contact the college for
              detailed fee information.
            </p>
          </div>

          <div className="fee-category-list">
            {feeCategories.map((category, index) => (
              <div className="fee-category" key={category.title}>
                <div className="fee-category-heading">
                  <div className="fee-category-icon">
                    <BookOpen size={25} />
                  </div>
                  <div>
                    <span>0{index + 1}</span>
                    <h3>{category.title}</h3>
                    <p>{category.subtitle}</p>
                  </div>
                </div>

                <div className="fee-table-wrapper">
                  <table className="fee-table">
                    <thead>
                      <tr>
                        <th>Programme Name</th>
                        <th>Duration</th>
                        <th>Fee Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {category.courses.map((course) => (
                        <tr key={course.name}>
                          <td className="fee-course-name">
                            {course.name}
                          </td>
                          <td>{course.duration}</td>
                          <td>
                            <span className="fee-contact-label">
                              {course.fee}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          <div className="fee-note">
            <ShieldCheck size={23} />
            <div>
              <h3>Important Fee Information</h3>
              <p>
                The fee mentioned above is subject to confirmation by the
                college admission office. Please contact DD College for
                the latest approved fee structure, examination fees,
                registration charges and other applicable charges.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="fee-cta-section">
        <div className="fee-container fee-cta">
          <div className="fee-cta-icon">
            <GraduationCap size={42} />
          </div>

          <div className="fee-cta-content">
            <span>START YOUR JOURNEY</span>
            <h2>Ready to Take Admission?</h2>
            <p>
              Connect with our admission team to know about course fees,
              eligibility and admission procedures.
            </p>
          </div>

          <div className="fee-cta-actions">
            <a
              href="https://admissions.ddcollege.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="fee-primary-btn"
            >
              Apply Now <ArrowRight size={18} />
            </a>

            <a href="tel:+917417555666" className="fee-secondary-btn">
              <Phone size={17} /> Call Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
