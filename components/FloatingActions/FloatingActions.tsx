
"use client";

import {
  Mail,
  FileText,
  ArrowDownToLine,
  Phone,
} from "lucide-react";

import "./FloatingActions.css";

export default function FloatingActions() {
  return (
    <div className="floating-actions">

      {/* EMAIL ENQUIRY */}
      <a
        href="mailto:info@ddcollege.in?subject=Enquiry%20-%20D.D.%20College"
        className="floating-action enquiry-action"
        aria-label="Email D.D. College"
        title="info@ddcollege.in"
      >
        <span className="floating-icon">
          <Mail size={18} />
        </span>
        <span className="floating-text">Enquiry</span>
      </a>

      {/* CALL NOW */}
      <a
        href="tel:+9174179 34929"
        className="floating-action call-action"
        aria-label="Call D.D. College"
        title="Call D.D. College"
      >
        <span className="floating-icon">
          <Phone size={18} />
        </span>
        <span className="floating-text">Call Now</span>
      </a>

      {/* DOWNLOAD COURSES AND FEES */}
      <a
        href="/courses/ddcollegefee.pdf"
        download="DD-College-Courses-and-Fee-Structure.pdf"
        className="floating-action brochure-action"
        aria-label="Download courses and fee structure"
        title="Download Courses and Fees"
      >
        <span className="floating-icon">
          <FileText size={18} />
        </span>
        <span className="floating-text">Courses & Fees</span>
        <span className="floating-download-icon">
          <ArrowDownToLine size={13} />
        </span>
      </a>

    </div>
  );
}
