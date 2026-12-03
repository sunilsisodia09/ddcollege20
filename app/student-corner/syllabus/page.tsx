
"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Search,
  BookOpen,
  GraduationCap,
  Download,
  ExternalLink,
  ChevronDown,
  FileText,
  ArrowRight,
  Phone,
  Mail,
  X,
} from "lucide-react";

import "./syllabus.css";

type SyllabusCourse = {
  id: number;
  name: string;
  shortName: string;
  category: string;
  description: string;
  file: string;
  keywords?: string[];
};

// ==========================================
// ALL SYLLABUS COURSES
// ==========================================

const syllabusCourses: SyllabusCourse[] = [
  {
    id: 1,
    name: "Bachelor of Science (Honours)",
    shortName: "B.Sc. (Hons.)",
    category: "Undergraduate",
    description:
      "Honours-level science education with in-depth subject knowledge, scientific research and practical laboratory learning.",
    file: "/syb/bschon.pdf",
    keywords: ["BSc", "Science", "Honours", "Hons"],
  },
  {
    id: 2,
    name: "Master of Arts in Political Science",
    shortName: "M.A. Political Science",
    category: "Postgraduate",
    description:
      "Advanced study of political theory, Indian government and politics, comparative politics, international relations, public administration and political thought.",
    file: "/syb/ma.pdf",
    keywords: ["MA", "M.A.", "Political Science", "Politics"],
  },
  {
    id: 3,
    name: "Master of Science in Horticulture",
    shortName: "M.Sc. Horticulture",
    category: "Postgraduate",
    description:
      "Advanced study of fruit and vegetable science, floriculture, plant propagation, landscaping, nursery management, horticultural crop production and post-harvest technology.",
    file: "/syb/MSc.pdf",
    keywords: ["MSc", "M.Sc.", "Horticulture", "Agriculture"],
  },
  {
    id: 4,
    name: "Master of Science in Agronomy",
    shortName: "M.Sc. Agronomy",
    category: "Postgraduate",
    description:
      "Advanced study of crop production, soil fertility, agricultural practices, crop physiology, weed management, irrigation and sustainable farming systems.",
    file: "/syb/sc.pdf",
    keywords: ["MSc", "M.Sc.", "Agronomy", "Agriculture"],
  },
  {
    id: 5,
    name: "Master of Arts in Political Science (Complete Syllabus)",
    shortName: "M.A. Political Science",
    category: "Postgraduate",
    description:
      "Complete Master of Arts in Political Science syllabus covering all semesters.",
    file: "/syb/maPolitical.pdf",
    keywords: ["MA", "M.A.", "Political Science", "Complete Syllabus"],
  },
  {
    id: 6,
    name: "Bachelor of Science in Information Technology (Non-NEP)",
    shortName: "B.Sc. (IT) Non-NEP",
    category: "Undergraduate",
    description:
      "Bachelor of Science in Information Technology Non-NEP complete syllabus.",
    file: "/syb/bscnonit.pdf",
    keywords: ["BSc IT", "B.Sc IT", "IT", "Information Technology", "Non NEP"],
  },
  {
    id: 7,
    name: "Bachelor of Business Administration (5th & 6th Semester)",
    shortName: "BBA 5th & 6th Sem",
    category: "Undergraduate",
    description:
      "Bachelor of Business Administration syllabus for 5th and 6th semester.",
    file: "/syb/BBA.pdf",
    keywords: ["BBA", "Business Administration", "5th Semester", "6th Semester"],
  },
  {
    id: 8,
    name: "Bachelor of Commerce Honours (5th & 6th Semester)",
    shortName: "BCH 5th & 6th Sem",
    category: "Undergraduate",
    description:
      "Bachelor of Commerce Honours syllabus for 5th and 6th semester.",
    file: "/syb/bch.pdf",
    keywords: ["BCH", "BCom", "B.Com", "Commerce", "Honours", "Hons"],
  },
 {
  id: 9,
  name: "B.Com NEP & Honours (1st, 2nd, 3rd & 4th Semester)",
  shortName: "B.Com NEP & Honours",
  category: "Undergraduate",
  description:
    "B.Com NEP and B.Com Honours syllabus for 1st, 2nd, 3rd and 4th semesters.",
  file: "/syb/bcom.pdf",
  keywords: [
    "BCom",
    "B.Com",
    "Commerce",
    "NEP",
    "Honours",
    "Hons",
    "Undergraduate",
    "1st Semester",
    "2nd Semester",
    "3rd Semester",
    "4th Semester",
  ],
},
{
  id: 10,
  name: "M.Com (1st, 2nd, 3rd & 4th Semester)",
  shortName: "M.Com",
  category: "Postgraduate",
  description:
    "M.Com syllabus for 1st, 2nd, 3rd and 4th semesters.",
  file: "/syb/mcom.pdf",
  keywords: [
    "MCom",
    "M.Com",
    "Commerce",
    "Postgraduate",
    "1st Semester",
    "2nd Semester",
    "3rd Semester",
    "4th Semester",
  ],
},
  {
    id: 11,
    name: "Bachelor of Arts (1st, 2nd, 3rd & 4th Semester)",
    shortName: "B.A. 1st–4th Sem",
    category: "Undergraduate",
    description:
      "Bachelor of Arts syllabus for 1st, 2nd, 3rd and 4th semesters.",
    file: "/syb/ba.pdf",
    keywords: [
      "BA",
      "B.A.",
      "Arts",
      "1st Semester",
      "2nd Semester",
      "3rd Semester",
      "4th Semester",
    ],
  },
  {
    id: 12,
    name: "Bachelor of Science in Computer Science (Non-NEP)",
    shortName: "B.Sc. (CS) Non-NEP",
    category: "Undergraduate",
    description:
      "Bachelor of Science in Computer Science Non-NEP complete syllabus.",
    file: "/syb/bsccs.pdf",
    keywords: [
      "BSc CS",
      "B.Sc CS",
      "Computer Science",
      "CS",
      "Non NEP",
    ],
  },
  {
    id: 13,
    name: "Bachelor of Computer Applications (Non-NEP)",
    shortName: "BCA Non-NEP",
    category: "Undergraduate",
    description:
      "Bachelor of Computer Applications Non-NEP complete syllabus.",
    file: "/syb/bcanonit.pdf",
    keywords: ["BCA", "Computer Applications", "Non NEP"],
  },
  {
    id: 14,
    name: "Bachelor of Computer Applications (NEP)",
    shortName: "BCA NEP",
    category: "Undergraduate",
    description:
      "Bachelor of Computer Applications NEP complete syllabus.",
    file: "/syb/bcanp.pdf",
    keywords: ["BCA", "Computer Applications", "NEP"],
  },
  {
    id: 15,
    name: "Bachelor of Science in Information Technology (NEP)",
    shortName: "B.Sc. (IT) NEP",
    category: "Undergraduate",
    description:
      "Bachelor of Science in Information Technology NEP complete syllabus.",
    file: "/syb/bcait.pdf",
    keywords: ["BSc IT", "B.Sc IT", "Information Technology", "NEP"],
  },
  {
    id: 16,
    name: "Bachelor of Science in Computer Science (NEP)",
    shortName: "B.Sc. (CS) NEP",
    category: "Undergraduate",
    description:
      "Bachelor of Science in Computer Science NEP complete syllabus.",
    file: "/syb/bsccss.pdf",
    keywords: ["BSc CS", "B.Sc CS", "Computer Science", "NEP"],
  },
];

// ==========================================
// SEARCH CATEGORIES
// ==========================================

const categories = [
  "All Courses",
  "Undergraduate",
  "Postgraduate",
];

// ==========================================
// SEARCH NORMALIZATION
// ==========================================

const normalizeSearch = (value: string) => {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
};

// ==========================================
// MAIN PAGE
// ==========================================

export default function SyllabusPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All Courses");

  const [openCourse, setOpenCourse] = useState<number | null>(null);

  // ==========================================
  // ADVANCED COURSE SEARCH
  // ==========================================

  const filteredCourses = useMemo(() => {
    const query = normalizeSearch(searchQuery);

    const searchWords = query.split(/\s+/).filter(Boolean);

    return syllabusCourses.filter((course) => {
      // Category matching
      const matchesCategory =
        selectedCategory === "All Courses" ||
        course.category.includes(selectedCategory);

      // Searchable course information
      const searchableText = normalizeSearch(
        [
          course.name,
          course.shortName,
          course.description,
          course.category,
          course.file,
          ...(course.keywords || []),
        ].join(" ")
      );

      // Also support abbreviations without spaces:
      // B.Sc / BSc, M.Com / MCom, B.A / BA
      const compactSearchableText = searchableText.replace(/\s/g, "");

      // Every search word must match
      const matchesSearch =
        searchWords.length === 0 ||
        searchWords.every((word) => {
          const compactWord = word.replace(/\s/g, "");

          return (
            searchableText.includes(word) ||
            compactSearchableText.includes(compactWord)
          );
        });

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  // ==========================================
  // ACCORDION
  // ==========================================

  const toggleCourse = (id: number) => {
    setOpenCourse((current) => (current === id ? null : id));
  };

  // ==========================================
  // CLEAR FILTERS
  // ==========================================

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All Courses");
    setOpenCourse(null);
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <main className="syllabus-page">

      {/* HERO SECTION */}

      <section className="syllabus-hero">
        <div className="syllabus-hero-overlay" />

        <div className="syllabus-hero-content">

          <div className="syllabus-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/student-corner/studentportal">
              Student Corner
            </Link>
            <span>/</span>
            <span>Syllabus</span>
          </div>

          <span className="syllabus-eyebrow">
            <BookOpen size={16} />
            ACADEMIC RESOURCES
          </span>

          <h1>
            Academic <span>Syllabus</span>
          </h1>

          <p>
            Access complete course-wise syllabus PDFs and download
            your academic curriculum at D.D. College, Dehradun.
          </p>

          <a href="#syllabus-list" className="syllabus-hero-btn">
            Explore Syllabus
            <ArrowRight size={18} />
          </a>

        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="syllabus-intro">
        <div className="syllabus-container">

          <div className="syllabus-intro-icon">
            <GraduationCap size={35} />
          </div>

          <div className="syllabus-intro-content">
            <span>STUDENT RESOURCES</span>

            <h2>Find Your Course Syllabus</h2>

            <p>
              Browse the complete syllabus for your selected course.
              Each course has one combined PDF containing its available
              academic curriculum.
            </p>
          </div>

        </div>
      </section>

      {/* SYLLABUS LIST */}

      <section className="syllabus-main" id="syllabus-list">
        <div className="syllabus-container">

          {/* SECTION HEADING */}

          <div className="syllabus-section-heading">

            <div>
              <span className="syllabus-section-tag">
                ACADEMIC PROGRAMS
              </span>

              <h2>Courses & Syllabus</h2>

              <p>
                Search your course by name, abbreviation, subject,
                NEP status or semester.
              </p>
            </div>

            <div className="syllabus-total">
              <BookOpen size={19} />

              <span>
                {filteredCourses.length} Courses Available
              </span>
            </div>

          </div>

          {/* SEARCH AND FILTER */}

          <div className="syllabus-toolbar">

            <div className="syllabus-search">
              <Search size={21} />

              <input
                type="search"
                placeholder="Search BCA, B.Sc CS, M.Com, NEP, Semester..."
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                aria-label="Search courses"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                >
                  <X size={19} />
                </button>
              )}
            </div>

            <div className="syllabus-filters">
              {categories.map((category) => (
                <button
                  type="button"
                  key={category}
                  className={
                    selectedCategory === category ? "active" : ""
                  }
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

          </div>

          {/* SEARCH RESULT INFORMATION */}

          <div className="syllabus-search-info">
            {searchQuery ? (
              <p>
                Showing <strong>{filteredCourses.length}</strong>{" "}
                results for <strong>&quot;{searchQuery}&quot;</strong>
              </p>
            ) : (
              <p>
                Showing all available courses.
              </p>
            )}
          </div>

          {/* COURSE ACCORDIONS */}

          <div className="syllabus-course-list">

            {filteredCourses.length > 0 ? (

              filteredCourses.map((course) => {
                const isOpen = openCourse === course.id;

                return (
                  <article
                    className={`syllabus-course-card ${
                      isOpen ? "expanded" : ""
                    }`}
                    key={course.id}
                  >

                    {/* COURSE HEADER */}

                    <button
                      type="button"
                      className="syllabus-course-header"
                      onClick={() => toggleCourse(course.id)}
                      aria-expanded={isOpen}
                    >

                      <div className="syllabus-course-icon">
                        <FileText size={25} />
                      </div>

                      <div className="syllabus-course-info">

                        <div className="syllabus-course-meta">
                          <span>{course.category}</span>
                        </div>

                        <h3>{course.name}</h3>

                        <p>{course.shortName}</p>

                      </div>

                      <div className="syllabus-course-toggle">
                        <ChevronDown
                          size={22}
                          className={isOpen ? "rotate" : ""}
                        />
                      </div>

                    </button>

                    {/* COURSE DETAILS */}

                    {isOpen && (
                      <div className="syllabus-course-body">

                        <p className="syllabus-course-description">
                          {course.description}
                        </p>

                        <div className="syllabus-year-heading">
                          <BookOpen size={19} />
                          Complete Course Syllabus
                        </div>

                        <div className="syllabus-year-grid">

                          <div className="syllabus-year-card">

                            <div className="syllabus-year-file">

                              <FileText size={25} />

                              <div>
                                <h4>
                                  {course.shortName} Complete Syllabus
                                </h4>

                                <span>
                                  Combined PDF Document
                                </span>
                              </div>

                            </div>

                            <div className="syllabus-year-actions">

                              <a
                                href={course.file}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="syllabus-view-btn"
                                aria-label={`View ${course.shortName} syllabus`}
                              >
                                <ExternalLink size={16} />
                                View PDF
                              </a>

                              <a
                                href={course.file}
                                download
                                className="syllabus-download-btn"
                                aria-label={`Download ${course.shortName} syllabus`}
                              >
                                <Download size={16} />
                                Download PDF
                              </a>

                            </div>

                          </div>

                        </div>

                      </div>
                    )}

                  </article>
                );
              })

            ) : (

              /* NO RESULTS */

              <div className="syllabus-no-results">

                <Search size={38} />

                <h3>No Courses Found</h3>

                <p>
                  No syllabus matched your search. Try another course
                  name, abbreviation, NEP status or semester.
                </p>

                <button
                  type="button"
                  onClick={clearFilters}
                >
                  Clear Search & Filters
                </button>

              </div>

            )}

          </div>

        </div>
      </section>

      {/* HELP SECTION */}

      <section className="syllabus-help">
        <div className="syllabus-container">

          <div className="syllabus-help-content">

            <div className="syllabus-help-icon">
              <GraduationCap size={32} />
            </div>

            <div>
              <span>NEED ASSISTANCE?</span>

              <h2>Need Help With Your Syllabus?</h2>

              <p>
                For syllabus-related questions or academic
                assistance, contact our college team.
              </p>
            </div>

          </div>

          <div className="syllabus-help-actions">

            <Link
              href="/contact"
              className="syllabus-contact-btn"
            >
              Contact Us
              <ArrowRight size={18} />
            </Link>

            <a
              href="tel:+917417555666"
              className="syllabus-phone-btn"
            >
              <Phone size={17} />
              Call Us
            </a>

            <a
              href="mailto:info@ddcollege.in"
              className="syllabus-email-btn"
            >
              <Mail size={17} />
              Email Us
            </a>

          </div>

        </div>
      </section>

    </main>
  );
}
