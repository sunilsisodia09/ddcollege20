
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
    title: "Arts & Humanities",
    subtitle: "Undergraduate and Postgraduate Programmes",
    courses: [
      { name: "B.A. (Bachelor of Arts)", fees: ["₹40,000", "₹40,000", "₹40,000", "–", "–"] },
      { name: "M.A. (English)", fees: ["₹40,000", "₹40,000", "–", "–", "–"] },
      { name: "M.A. (Political Science)", fees: ["₹40,000", "₹40,000", "–", "–", "–"] },
      { name: "M.A. (History)", fees: ["₹40,000", "₹40,000", "–", "–", "–"] },
    ],
  },
  {
    title: "Commerce & Management",
    subtitle: "Commerce and Business Administration Programmes",
    courses: [
      { name: "B.Com (Bachelor of Commerce)", fees: ["₹60,000", "₹60,000", "₹60,000", "–", "–"] },
      { name: "B.Com (Hons.)", fees: ["₹60,000", "₹60,000", "₹60,000", "–", "–"] },
      { name: "B.B.A. (Bachelor of Business Administration)", fees: ["₹70,000", "₹70,000", "₹70,000", "–", "–"] },
      { name: "M.Com (Master of Commerce)", fees: ["₹50,000", "₹50,000", "–", "–", "–"] },
    ],
  },
  {
    title: "Science & Agriculture",
    subtitle: "Science and Agricultural Programmes",
    courses: [
      { name: "B.Sc. (Agriculture)", fees: ["₹60,000", "₹60,000", "₹60,000", "₹60,000", "–"] },
      { name: "M.Sc. (Agronomy)", fees: ["₹60,000", "₹60,000", "–", "–", "–"] },
      { name: "M.Sc. (Horticulture)", fees: ["₹60,000", "₹60,000", "–", "–", "–"] },
      { name: "M.Sc. (Physics)", fees: ["₹50,000", "₹50,000", "–", "–", "–"] },
      { name: "M.Sc. (Chemistry)", fees: ["₹50,000", "₹50,000", "–", "–", "–"] },
      { name: "M.Sc. (Botany)", fees: ["₹50,000", "₹50,000", "–", "–", "–"] },
      { name: "M.Sc. (Mathematics)", fees: ["₹50,000", "₹50,000", "–", "–", "–"] },
    ],
  },
  {
    title: "Computer & IT",
    subtitle: "Information Technology and Computer Applications",
    courses: [
      { name: "B.Sc. (IT)", fees: ["₹65,000", "₹65,000", "₹65,000", "–", "–"] },
      { name: "B.C.A. (Bachelor of Computer Applications)", fees: ["₹65,000", "₹65,000", "₹65,000", "–", "–"] },
    ],
  },
  {
    title: "Education",
    subtitle: "Teacher Education Programme",
    courses: [
      { name: "B.Ed. (Bachelor of Education)", fees: ["₹50,000", "₹50,000", "–", "–", "–"] },
    ],
  },
  {
    title: "Pharmacy & Nursing",
    subtitle: "Healthcare and Nursing Programmes",
    courses: [
      { name: "D.Pharm", fees: ["₹55,000", "₹55,000", "–", "–", "–"] },
      { name: "G.N.M. (General Nursing & Midwifery)", fees: ["₹85,000", "₹85,000", "₹85,000", "–", "–"] },
    ],
  },
  {
    title: "Law",
    subtitle: "Legal Education Programmes",
    courses: [
      { name: "BA.LL.B", fees: ["₹60,000", "₹60,000", "₹60,000", "₹60,000", "₹60,000"] },
      { name: "LL.B", fees: ["₹60,000", "₹60,000", "₹60,000", "–", "–"] },
    ],
  },
  {
    title: "Yoga",
    subtitle: "Yoga and Wellness Programmes",
    courses: [
      { name: "B.A. (Yoga)", fees: ["₹40,000", "₹40,000", "₹40,000", "–", "–"] },
      { name: "M.A. (Yoga)", fees: ["₹40,000", "₹40,000", "–", "–", "–"] },
      { name: "P.G. Diploma (Yoga)", fees: ["₹40,000", "–", "–", "–", "–"] },
    ],
  },
];

export default function FeeStructurePage() {
  const totalCourses = feeCategories.reduce(
    (total, category) => total + category.courses.length,
    0
  );

  return (
    <main className="fee-page">

      {/* HERO */}
      <section className="fee-hero">
        <div className="fee-hero-overlay" />

        <div className="fee-container fee-hero-content">
          <span className="fee-eyebrow">
            DD COLLEGE DEHRADUN
          </span>

          <h1>Fee Structure</h1>

          <p>
            Explore programme-wise fee details for undergraduate,
            postgraduate and professional courses at DD College.
          </p>

          <div className="fee-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Fee Structure</span>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="fee-intro fee-container">
        <div className="fee-intro-icon">
          <IndianRupee size={32} />
        </div>

        <div>
          <span className="fee-section-label">
            ADMISSION INFORMATION
          </span>

          <h2>Programme Wise Fee Details</h2>

          <p>
            Explore the complete academic fee structure of DD College.
            Fees are displayed year-wise to help students and parents
            understand programme costs before admission.
          </p>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="fee-highlights fee-container">

        <div className="fee-highlight-card">
          <GraduationCap size={29} />

          <div>
            <h3>{totalCourses} Programmes</h3>
            <p>UG, PG and Professional Courses</p>
          </div>
        </div>

        <div className="fee-highlight-card">
          <ShieldCheck size={29} />

          <div>
            <h3>Admission Guidance</h3>
            <p>Get assistance from our admission team</p>
          </div>
        </div>

        <div className="fee-highlight-card">
          <FileText size={29} />

          <div>
            <h3>Official Fee Details</h3>
            <p>Download the complete fee structure</p>
          </div>
        </div>

      </section>

      {/* FEE TABLES */}
      <section className="fee-courses-section">
        <div className="fee-container">

          <div className="fee-heading">
            <span className="fee-section-label">
              COURSES & FEES
            </span>

            <h2>Explore Our Fee Structure</h2>

            <p>
              Find the academic fees for each programme across
              all applicable academic years.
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
                    <span>
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3>{category.title}</h3>

                    <p>{category.subtitle}</p>
                  </div>

                </div>

                <div className="fee-table-wrapper">

                  <table className="fee-table">

                    <thead>
                      <tr>
                        <th>Programme Name</th>
                        <th>1st Year</th>
                        <th>2nd Year</th>
                        <th>3rd Year</th>
                        <th>4th Year</th>
                        <th>5th Year</th>
                      </tr>
                    </thead>

                    <tbody>
                      {category.courses.map((course) => (
                        <tr key={course.name}>

                          <td className="fee-course-name">
                            {course.name}
                          </td>

                          {course.fees.map((fee, feeIndex) => (
                            <td
                              key={`${course.name}-${feeIndex}`}
                              className={
                                fee === "–"
                                  ? "fee-not-applicable"
                                  : "fee-amount"
                              }
                            >
                              {fee}
                            </td>
                          ))}

                        </tr>
                      ))}
                    </tbody>

                  </table>

                </div>
              </div>
            ))}

          </div>

          {/* IMPORTANT NOTES */}
          <div className="fee-note">

            <ShieldCheck size={25} />

            <div>
              <h3>Important Fee Information</h3>

              <ul>
                <li>
                  Fees are shown per academic year (two semesters),
                  calculated from the published per-semester fee.
                  D.Pharm and G.N.M. fees are published per year.
                </li>

                <li>
                  Course duration is as per university and regulatory norms.
                </li>

                <li>
                  A dash (–) means no fee applies for that academic year.
                </li>

                <li>
                  For any other charges and the latest fee details,
                  please contact the college admission office.
                </li>
              </ul>
            </div>

          </div>

          {/* DOWNLOAD PDF */}
          <div className="fee-download-section">

            <div className="fee-download-icon">
              <FileText size={32} />
            </div>

            <div className="fee-download-content">
              <h3>Official Fee Structure PDF</h3>

              <p>
                Download the complete DD College fee structure
                for detailed programme-wise information.
              </p>
            </div>

            <a
              href="/courses/ddcollegefee.pdf"
              download
              className="fee-download-btn"
            >
              <Download size={19} />
              Download PDF
            </a>

          </div>

        </div>
      </section>

      {/* ADMISSION CTA */}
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
              Apply Now
              <ArrowRight size={18} />
            </a>

            <a
              href="tel:+917417555666"
              className="fee-secondary-btn"
            >
              <Phone size={17} />
              Call Us
            </a>

          </div>

        </div>

      </section>

    </main>
  );
}
