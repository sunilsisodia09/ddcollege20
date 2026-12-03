import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Sprout,
  Leaf,
  Wheat,
  GraduationCap,
  BookOpen,
  Microscope,
  FlaskConical,
  Trees,
  Droplets,
  Sun,
  Bug,
  Tractor,
  ChartNoAxesCombined,
  Building2,
  BriefcaseBusiness,
  Users,
  Target,
  Brain,
  CheckCircle2,
  Lightbulb,
  Recycle,
  Flower2,
  Globe,
  HandHeart,
  UserRound,
} from "lucide-react";

import "./agro-sciences.css";

const programmes = [
  {
    icon: Sprout,
    title: "Bachelor of Science in Agriculture (Honours)",
    shortName: "B.Sc. Agriculture (Hons.)",
    duration: "4 Years",
    level: "Undergraduate",
    description:
      "Develop comprehensive knowledge of crop production, soil science, agricultural economics, plant protection and modern farming practices.",
  },
  {
    icon: Flower2,
    title: "Master of Science in Horticulture",
    shortName: "M.Sc. Horticulture",
    duration: "2 Years",
    level: "Postgraduate",
    description:
      "Gain advanced knowledge of fruit science, vegetable science, floriculture, plantation crops and modern horticultural production techniques.",
  },
  {
    icon: Wheat,
    title: "Master of Science in Agronomy",
    shortName: "M.Sc. Agronomy",
    duration: "2 Years",
    level: "Postgraduate",
    description:
      "Explore advanced crop production, soil and water management, sustainable agriculture, cropping systems and modern agronomic practices.",
  },
];

const subjectAreas = [
  {
    icon: Sprout,
    title: "Crop Production",
    description:
      "Understand crop cultivation, crop management, agricultural practices and techniques for improving productivity.",
  },
  {
    icon: Trees,
    title: "Horticulture",
    description:
      "Explore fruit science, vegetable production, floriculture, landscaping and plantation crop management.",
  },
  {
    icon: FlaskConical,
    title: "Soil Science",
    description:
      "Learn about soil properties, soil fertility, nutrient management and sustainable soil conservation.",
  },
  {
    icon: Bug,
    title: "Plant Protection",
    description:
      "Study plant diseases, agricultural pests, weed management and methods of protecting crops.",
  },
  {
    icon: Droplets,
    title: "Irrigation & Water Management",
    description:
      "Understand irrigation methods, water conservation and efficient use of agricultural resources.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Agricultural Economics",
    description:
      "Explore farm management, agricultural marketing, financial planning and rural development.",
  },
];

const benefits = [
  "Strong foundation in agricultural sciences",
  "Knowledge of modern farming techniques",
  "Understanding of sustainable agriculture",
  "Academic guidance from faculty members",
  "Scientific and analytical skill development",
  "Career awareness in agriculture and allied sectors",
];

const careers = [
  { icon: Sprout, title: "Agriculture Officer" },
  { icon: Wheat, title: "Agronomist" },
  { icon: Flower2, title: "Horticulture Specialist" },
  { icon: Microscope, title: "Agricultural Researcher" },
  { icon: Tractor, title: "Farm Manager" },
  { icon: Building2, title: "Agricultural Consultant" },
  { icon: BriefcaseBusiness, title: "Agri-Business Professional" },
  { icon: Globe, title: "Rural Development Professional" },
];

const learningFeatures = [
  {
    icon: BookOpen,
    title: "Strong Academic Foundation",
    description:
      "Build knowledge of agricultural sciences, crop production, soil science and horticulture.",
  },
  {
    icon: Microscope,
    title: "Scientific Understanding",
    description:
      "Develop scientific thinking through the study of plants, soil, crops and agricultural systems.",
  },
  {
    icon: Target,
    title: "Practical Learning",
    description:
      "Connect classroom concepts with agricultural applications, field-based learning and demonstrations.",
  },
  {
    icon: Recycle,
    title: "Sustainable Agriculture",
    description:
      "Understand resource conservation, environmental responsibility and sustainable farming practices.",
  },
];

const learningAreas = [
  "Principles of crop production and crop management",
  "Soil fertility and nutrient management",
  "Plant breeding and crop improvement",
  "Horticulture and plantation crop production",
  "Agricultural pests, diseases and weed management",
  "Irrigation and water resource management",
  "Agricultural economics and farm management",
  "Sustainable and modern agricultural practices",
];

const activities = [
  {
    icon: Sprout,
    title: "Crop Production Learning",
    description:
      "Understand crop cultivation, seasonal crops and agricultural production practices.",
  },
  {
    icon: FlaskConical,
    title: "Laboratory Learning",
    description:
      "Explore scientific concepts related to soil, seeds, plants and agricultural sciences.",
  },
  {
    icon: Trees,
    title: "Horticulture Activities",
    description:
      "Learn about fruit crops, vegetables, flowers and plantation crop management.",
  },
  {
    icon: Droplets,
    title: "Natural Resource Awareness",
    description:
      "Understand soil conservation, water management and responsible use of natural resources.",
  },
];

const values = [
  {
    icon: Leaf,
    title: "Sustainable Development",
    description:
      "Encourage responsible agricultural practices and environmental awareness.",
  },
  {
    icon: BookOpen,
    title: "Academic Excellence",
    description:
      "Build a strong foundation in agricultural knowledge and scientific concepts.",
  },
  {
    icon: Lightbulb,
    title: "Innovation in Agriculture",
    description:
      "Promote awareness of modern agricultural technologies and innovative farming practices.",
  },
];

export default function AgroSciencesPage() {
  return (
    <main className="agro-page">

      {/* HERO SECTION */}
      <section className="agro-hero">
        <div className="agro-hero-overlay" />

        <div className="agro-container agro-hero-content">
          <div className="agro-eyebrow">
            <span />
            DD COLLEGE | AGRICULTURAL SCIENCES
          </div>

          <h1>
            SCHOOL OF
            <span> AGRICULTURAL SCIENCES</span>
          </h1>

          <p>
            Growing knowledge, encouraging innovation and developing
            sustainable agricultural practices for a better future.
            Explore the science behind agriculture and contribute to
            the development of a stronger agricultural sector.
          </p>

          <div className="agro-hero-actions">
            <Link
              href="#programmes"
              className="agro-btn agro-btn-primary"
            >
              Explore Programmes <ArrowRight size={18} />
            </Link>

            <Link
              href="https://admissions.ddcollege.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="agro-btn agro-btn-outline"
            >
              Admission Enquiry <ArrowUpRight size={18} />
            </Link>
          </div>

          <div className="agro-hero-bottom">
            <div>
              <Sprout size={21} />
              <span>Agricultural Sciences</span>
            </div>

            <div>
              <Leaf size={21} />
              <span>Sustainable Farming</span>
            </div>

            <div>
              <GraduationCap size={21} />
              <span>Academic Excellence</span>
            </div>
          </div>
        </div>

        <div className="agro-hero-shape" />
      </section>

      {/* BREADCRUMB */}
      <div className="agro-breadcrumb">
        <div className="agro-container">
          <Link href="/">Home</Link>
          <span>/</span>
          <span>Departments</span>
          <span>/</span>
          <strong>Agricultural Sciences</strong>
        </div>
      </div>

      {/* ABOUT SECTION */}
      <section className="agro-section agro-about" id="about-agriculture">
        <div className="agro-container agro-about-grid">

          <div className="agro-about-visual">
            <div className="agro-about-image">
              <img
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1100&q=85"
                alt="Green agricultural fields"
              />

              <div className="agro-image-caption">
                <Sprout size={30} />
                <div>
                  <strong>Growing a Better Future</strong>
                  <span>Knowledge, Innovation & Sustainability</span>
                </div>
              </div>
            </div>

            <div className="agro-floating-card">
              <Leaf size={29} />
              <div>
                <strong>Agricultural Sciences</strong>
                <span>Learning for a sustainable future</span>
              </div>
            </div>
          </div>

          <div className="agro-about-content">
            <span className="agro-label">ABOUT THE SCHOOL</span>

            <h2>
              Cultivating Knowledge for
              <span> Agricultural Excellence</span>
            </h2>

            <p>
              Agriculture plays an important role in economic
              development, food security and environmental
              sustainability. The study of agricultural sciences
              helps students understand crop production, soil
              management, horticulture and modern farming systems.
            </p>

            <p>
              The School of Agricultural Sciences at DD College
              aims to develop academic understanding, scientific
              thinking and awareness of modern agricultural
              practices through structured learning and
              subject-based education.
            </p>

            <div className="agro-about-points">
              <div>
                <CheckCircle2 size={19} />
                Agricultural and scientific knowledge
              </div>

              <div>
                <CheckCircle2 size={19} />
                Crop production and management concepts
              </div>

              <div>
                <CheckCircle2 size={19} />
                Sustainable farming awareness
              </div>

              <div>
                <CheckCircle2 size={19} />
                Horticulture and agronomy education
              </div>
            </div>

            <Link href="#programmes" className="agro-text-link">
              Explore Our Programmes <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>



        {/* HOD / FACULTY SECTION */}
      <section className="agro-section agro-hod-section">
        <div className="agro-container">

          <div className="agro-heading">
            <span className="agro-label">OUR FACULTY</span>

            <h2>
              Meet Our <span>Head of Department</span>
            </h2>

            <p>
              Academic leadership and faculty guidance supporting
              agricultural education and student development.
            </p>
          </div>

          <article className="agro-hod-card">

            <div className="agro-hod-photo-wrap">
              <img
                src="/gallery/negi.png"
                alt="Head of Department - Agricultural Sciences"
                className="agro-hod-photo"
              />
            </div>

            <div className="agro-hod-content">
              <span className="agro-hod-tag">
                HEAD OF DEPARTMENT
              </span>

              <h3>Dr. Prerna Negi</h3>

              <p className="agro-hod-qualification">
                PhD in Agronomy  / HOD AGRICULTURE
              </p>

              <div className="agro-faculty-detail">
                <UserRound size={19} />
                <span>
                  Role: Head of Agricultural Sciences Department
                </span>
              </div>

              <p className="agro-hod-description">
                The Head of Department provides academic leadership
                and guidance to students, encouraging scientific
                understanding, agricultural knowledge, research
                awareness and sustainable farming practices.
              </p>

              <div className="agro-faculty-detail">
                <GraduationCap size={19} />
                <span>
                  Academic Guidance & Student Development
                </span>
              </div>
            </div>

          </article>
        </div>
      </section>


      {/* ACADEMIC PROGRAMMES */}
      <section className="agro-section agro-programmes" id="programmes">
        <div className="agro-container">

          <div className="agro-heading">
            <span className="agro-label">ACADEMIC PROGRAMMES</span>

            <h2>
              Explore Our <span>Programmes</span>
            </h2>

            <p>
              Choose from undergraduate and postgraduate programmes
              designed to build knowledge in agriculture, horticulture
              and agronomy.
            </p>
          </div>

          <div className="agro-programme-grid">
            {programmes.map((programme, index) => {
              const Icon = programme.icon;

              return (
                <article
                  className="agro-programme-card"
                  key={programme.shortName}
                >
                  <div className="agro-programme-top">
                    <div className="agro-programme-icon">
                      <Icon size={29} />
                    </div>

                    <span className="agro-programme-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <span className="agro-programme-level">
                    {programme.level}
                  </span>

                  <h3>{programme.title}</h3>

                  <span className="agro-programme-short">
                    {programme.shortName}
                  </span>

                  <p>{programme.description}</p>

                  <div className="agro-programme-duration">
                    <GraduationCap size={18} />
                    <span>{programme.duration}</span>
                  </div>

                  <Link
                    href={`https://admissions.ddcollege.in/`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="agro-programme-link"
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
      <section className="agro-section agro-subjects">
        <div className="agro-container">

          <div className="agro-heading">
            <span className="agro-label">AREAS OF STUDY</span>

            <h2>
              Explore the World of
              <span> Agricultural Sciences</span>
            </h2>

            <p>
              Discover important areas of agricultural education
              that help students understand crops, plants, soil
              and sustainable farming systems.
            </p>
          </div>

          <div className="agro-subject-grid">
            {subjectAreas.map((area, index) => {
              const Icon = area.icon;

              return (
                <article className="agro-subject-card" key={area.title}>
                  <span className="agro-subject-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="agro-subject-icon">
                    <Icon size={29} />
                  </div>

                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* ACADEMIC LEARNING */}
      <section className="agro-section agro-learning">
        <div className="agro-container agro-learning-grid">

          <div className="agro-learning-content">
            <span className="agro-label">ACADEMIC LEARNING</span>

            <h2>
              Knowledge That
              <span> Grows with Agriculture</span>
            </h2>

            <p>
              Agricultural education combines scientific
              understanding, practical concepts and awareness
              of natural resources. Students develop a foundation
              in crop production, horticulture, agronomy and
              sustainable agricultural systems.
            </p>

            <div className="agro-learning-list">
              {learningAreas.map((item) => (
                <div key={item}>
                  <CheckCircle2 size={19} />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <Link
              href="https://admissions.ddcollege.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="agro-btn agro-btn-primary"
            >
              Enquire About Admissions <ArrowRight size={18} />
            </Link>
          </div>

          <div className="agro-learning-image">
            <img
              src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=1100&q=85"
              alt="Agricultural crop cultivation"
            />
          </div>

        </div>
      </section>

     

      {/* PRACTICAL LEARNING */}
      <section className="agro-section agro-activities">
        <div className="agro-container">

          <div className="agro-heading">
            <span className="agro-label">BEYOND THE CLASSROOM</span>

            <h2>
              Practical Learning &
              <span> Agricultural Activities</span>
            </h2>

            <p>
              Educational activities help students connect
              agricultural concepts with scientific understanding
              and real-world applications.
            </p>
          </div>

          <div className="agro-activity-grid">
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <article
                  className="agro-activity-card"
                  key={activity.title}
                >
                  <span className="agro-activity-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <Icon size={32} />

                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                </article>
              );
            })}
          </div>

        </div>
      </section>

      {/* LEARNING FEATURES */}
      <section className="agro-section agro-features">
        <div className="agro-container">

          <div className="agro-heading">
            <span className="agro-label">OUR APPROACH</span>

            <h2>
              Learning Beyond
              <span> Textbooks</span>
            </h2>

            <p>
              An educational approach focused on scientific
              knowledge, innovation and sustainable agriculture.
            </p>
          </div>

          <div className="agro-feature-grid">
            {learningFeatures.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  className="agro-feature-card"
                  key={feature.title}
                >
                  <div className="agro-feature-icon">
                    <Icon size={29} />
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
      <section className="agro-section agro-benefits">
        <div className="agro-container agro-benefits-grid">

          <div className="agro-benefits-image">
            <img
              src="https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?w=1100&q=85"
              alt="Green agricultural landscape"
            />
          </div>

          <div className="agro-benefits-content">
            <span className="agro-label">WHY CHOOSE US</span>

            <h2>
              Learn Today.
              <span> Grow Tomorrow.</span>
            </h2>

            <p>
              We encourage academic learning, scientific thinking
              and awareness of modern agricultural practices to
              help students prepare for opportunities in agriculture
              and allied sectors.
            </p>

            <div className="agro-benefits-list">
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
      <section className="agro-section agro-careers">
        <div className="agro-container">

          <div className="agro-heading">
            <span className="agro-label">FUTURE OPPORTUNITIES</span>

            <h2>
              Build Your Future in
              <span> Agriculture</span>
            </h2>

            <p>
              Agricultural education can lead to opportunities
              in farming, research, horticulture, agronomy,
              agri-business and allied sectors. Career eligibility
              depends on qualifications and applicable requirements.
            </p>
          </div>

          <div className="agro-career-grid">
            {careers.map((career) => {
              const Icon = career.icon;

              return (
                <article
                  className="agro-career-card"
                  key={career.title}
                >
                  <Icon size={28} />
                  <h3>{career.title}</h3>
                </article>
              );
            })}
          </div>

        </div>
      </section>

     

    </main>
  );
}