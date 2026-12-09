"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import backicon from "../../../public/icons/back.png";
import bag from "../../../public/icons/bag.png";
import calendar from "../../../public/icons/calendar.png";
import { MobileNav } from "../../components/MobileNav";

interface SectionItem {
  id: string;
  label: string;
}

const SECTIONS: SectionItem[] = [
  { id: "overview", label: "Overview" },
  { id: "problem", label: "The Problem" },
  { id: "solution", label: "Design Solution" },
  { id: "security-experience", label: "Security Experience" },
  { id: "landing-page", label: "Landing Page" },
  { id: "impact", label: "Impact & Results" },
  { id: "what-i-learnt", label: "What I Learnt" },
];

export default function GatedCaseStudy() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeSection, setActiveSection] = useState("overview");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Scroll listener for progress indicator
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const progress =
        docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;
      setScrollPercent(Math.min(100, Math.max(0, progress)));

      // Determine active section
      for (const sec of [...SECTIONS].reverse()) {
        const el = document.getElementById(sec.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 240) {
            setActiveSection(sec.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Keyboard navigation and body scroll lock for lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImage(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (lightboxImage) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [lightboxImage]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("oluwatobiomosewa@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const renderScreen = (
    src: string,
    alt: string,
    options?: { priority?: boolean; width?: number; height?: number; first?: boolean }
  ) => (
    <div
      key={src}
      onClick={() => setLightboxImage(src)}
      className={`${options?.first ? "mt-5 sm:mt-10" : "mt-4 sm:mt-8"
        } w-full rounded-xl sm:rounded-3xl overflow-hidden flex items-center justify-center cursor-zoom-in transition-all duration-300 group`}
    >
      <Image
        src={src}
        alt={alt}
        width={options?.width ?? 1109}
        height={options?.height ?? 733}
        sizes="(max-width: 1024px) 100vw, 75vw"
        priority={options?.priority}
        className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500"
      />
    </div>
  );

  return (
    <div className="min-h-screen bg-[#EDEDEB] text-neutral-900 selection:bg-neutral-900 selection:text-white font-rounded relative overflow-x-clip">
      {/* Right Floating Scroll Progress Indicator */}
      <aside
        aria-label="Page scroll progress"
        className="hidden xl:flex fixed right-8 top-1/2 -translate-y-1/2 flex-col items-center gap-1.5 z-40 select-none"
      >
        <span className="text-[12px] font-medium text-neutral-600 mb-1 tracking-tight">
          {scrollPercent}%
        </span>
        <div className="flex flex-col items-center gap-1.5">
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => scrollToSection(sec.id)}
                title={sec.label}
                aria-label={`Jump to ${sec.label}`}
                className="group relative flex items-center justify-center p-0.5 cursor-pointer"
              >
                <span
                  className={`block w-4 h-[1.5px] rounded-full transition-all duration-200 ${isActive
                    ? "bg-neutral-900 w-5"
                    : "bg-neutral-300 group-hover:bg-neutral-500"
                    }`}
                />
                {/* Tooltip on hover */}
                <span className="absolute right-6 px-2 py-0.5 rounded bg-neutral-900 text-white text-[11px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-sm">
                  {sec.label}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Fixed Back Button with Figma Glass Effect */}
      <div className="fixed top-4 sm:top-6 left-5 sm:left-12 lg:left-20 z-40">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-[14px] text-neutral-800 hover:text-black transition-all font-medium group cursor-pointer py-1.5 px-3 rounded-full border border-neutral-200/50 shadow-2xs hover:border-neutral-300"
          style={{
            backgroundColor: "rgba(237, 237, 235, 0.04)",
            backdropFilter: "blur(19.9px)",
            WebkitBackdropFilter: "blur(19.9px)",
          }}
        >
          <Image src={backicon} alt="back" width={20} height={20} />
          <span>Back</span>
        </Link>
      </div>

      {/* Main Content Container */}
      <main className="w-full mx-auto px-5 sm:px-12 lg:px-20 pt-20 sm:pt-24 pb-16 sm:pb-24">
        {/* Project Header Title & Metadata */}
        <div className="pb-8 sm:pb-12">
          <h1 className="text-[28px] sm:text-[48px] md:text-[56px] font-bold text-neutral-950 tracking-tight leading-tight font-rounded">
            Gated
          </h1>

          {/* Metadata Badges */}
          <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:gap-6 text-[13.5px] sm:text-[14.5px] text-black font-normal font-rounded">
            {/* Category / Platform Tag */}
            <div className="inline-flex items-center gap-2">
              <Image src={bag} alt="" width={20} height={20} className="shrink-0" />
              <span>Mobile Application | Website | Web Application | Admin Dashboard</span>
            </div>

            {/* Year Tag */}
            <div className="inline-flex items-center gap-2">
              <Image src={calendar} alt="" width={20} height={20} className="shrink-0" />
              <span>2025</span>
            </div>

            {/* Live Site Link */}
            <a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-black hover:text-neutral-600 transition-colors cursor-pointer"
            >
              <span>View Live Site</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </a>
          </div>
        </div>

        {/* Top Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        {/* ------------------------------------------------------------------ */}
        {/* SECTION 1: OVERVIEW */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="overview"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Label */}
          <div className="lg:col-span-3">
            <span className="text-[13.5px] sm:text-[14.5px] text-[#08080899] font-medium select-none">
              Overview
            </span>
          </div>

          {/* Right Column Content */}
          <div className="lg:col-span-9">
            <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
              Making Estate Access Easier, One Visitor at a Time
            </h2>

            <div className="mt-3.5 sm:mt-4 space-y-3.5 sm:space-y-4 text-[14.5px] sm:text-[16px] text-[#5C5C5C] leading-relaxed font-normal">
              <p>
                Gated.ng is a digital estate pass platform designed to simplify visitor management for residential communities. It gives residents an easier way to manage who visits their homes by creating gate passes for guests before they arrive. With passes generated in advance, visitors can have their access verified and approved by estate security, making entry faster, safer, and more organised.
                <br />
                For this project, I focused on the resident-facing experience, designing a simple way for residents to create visitor passes, manage upcoming and previous visits, and stay informed about access activities.
                <br />
                The goal was simple: <span className="font-bold text-black">give residents more control over who enters their community without making visitor access another thing to worry about.</span>
              </p>
            </div>

            {/* Hero Cover Preview */}
            {renderScreen("/projects/gated/img1.webp", "Gated preview", {
              priority: true,
              width: 1200,
              height: 900,
              first: true,
            })}
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        {/* ------------------------------------------------------------------ */}
        {/* SECTION 2: THE PROBLEM */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="problem"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Label */}
          <div className="lg:col-span-3">
            <span className="text-[13.5px] sm:text-[14.5px] font-medium text-[#08080899] select-none">
              The Problem
            </span>
          </div>

          {/* Right Column Content */}
          <div className="lg:col-span-9">
            <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
              Managing Visitors Shouldn't Start at the Gate
            </h2>

            <div className="mt-3.5 sm:mt-4 space-y-3.5 sm:space-y-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
              <p>
                In many residential communities, visitor access depends on manual verification, phone calls, and conversations between residents and security personnel.
                <br />
                When a guest arrives, security may need to contact the resident to confirm their identity and request permission before allowing entry. This can create delays, interrupt residents, and make the arrival experience inconvenient for everyone involved.
                <br />
                The challenge was to create a more organised process that allows residents to arrange visitor access before their guests get to the gate.
              </p>
              <div>
                <p>Residents needed a straightforward way to:</p>
                <ul className="list-disc pl-6 mt-1 space-y-1">
                  <li>Create access passes for expected visitors.</li>
                  <li>Keep track of upcoming and previous visitors.</li>
                  <li>Stay informed about visitor-related activities.</li>
                  <li>Manage their account and personal information.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        {/* ------------------------------------------------------------------ */}
        {/* SECTION 3: DESIGN SOLUTION */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="solution"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Label */}
          <div className="lg:col-span-3">
            <span className="text-[13.5px] sm:text-[14.5px] font-medium text-neutral-500 select-none">
              Design Solution
            </span>
          </div>

          {/* Right Column Content */}
          <div className="lg:col-span-9 space-y-10 sm:space-y-16">
            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                Putting Visitor Management in Residents' Hands
              </h2>

              <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                I designed the resident experience around one core action: <span className="font-bold">creating and managing visitor passes before guests arrive.</span>  Rather than relying on calls or last-minute approvals, residents can create a pass, provide the necessary visitor details, and arrange access ahead of time.
                <br />
                The experience brings the essential tools into one place. Residents can view their visitors, create new passes, receive notifications, and manage their profiles without navigating a complicated interface.
                <br />
                The result is a more structured visitor management experience that gives residents visibility and control while helping make estate entry more efficient.
              </p>

              {renderScreen("/projects/gated/img2.webp", "Gated design solution", {
                first: true,
              })}
            </div>
          </div>
        </section>

        <div className="border-t border-dashed border-neutral-300 w-full" />
        <section
          id="onboarding"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Spacer (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Column Content */}
          <div className="lg:col-span-9 space-y-10 sm:space-y-16">
            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                User Onboarding
              </h2>

              <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
                Helping Residents Get Started With Confidence
              </h3>

              <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                The first interaction with Gated.ng needed to make the purpose of the platform immediately clear. I designed an onboarding experience that introduces residents to the idea of managing visitor access digitally and helps them get familiar with the app.
                <br />
                The flow guides users through getting started and accessing their resident account, keeping the experience straightforward and easy to follow. The focus was to establish clarity from the beginning: residents should understand how Gated.ng works and how it makes welcoming visitors easier.
                <br />
                <span className="font-bold text-neutral-900">
                  The goal was to make the transition from traditional visitor management to a digital experience feel natural.
                </span>
              </p>

              {[3, 4, 5].map((num, idx) =>
                renderScreen(
                  `/projects/gated/img${num}.webp`,
                  `Gated user onboarding screen ${idx + 1}`,
                  { first: idx === 0 }
                )
              )}
            </div>
          </div>
        </section>
        <div className="border-t border-dashed border-neutral-300 w-full" />
        <section
          id="my-visitors"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Spacer (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Column Content */}
          <div className="lg:col-span-9 space-y-10 sm:space-y-16">
            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                My Visitors
              </h2>

              <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
                Keeping Every Visit Organised
              </h3>

              <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                Residents need more than a way to create visitor passes. They also need to know who is expected and keep track of previous visits so i designed the My Visitors section to give residents a clear overview of their visitor activity, separating visits into two categories:
                <br />
                <br />
                <span className="font-bold">Upcoming Visitors:</span> Residents can see visitors expected to arrive, making it easier to keep track of planned visits and prepare for their arrival.
                <br />
                <span className="font-bold">Past Visitors:</span> Previous visits remain accessible, giving residents a record of visitors who have already been scheduled.
                <br />
                <br />
                By separating upcoming and past visits, we created a more organised experience that helps residents understand their visitor activity at a glance.
              </p>

              {[6, 7, 8].map((num, idx) =>
                renderScreen(
                  `/projects/gated/img${num}.webp`,
                  `Gated my visitors screen ${idx + 1}`,
                  { first: idx === 0 }
                )
              )}
            </div>
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        <section
          id="create-new-pass"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Spacer (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Column Content */}
          <div className="lg:col-span-9 space-y-10 sm:space-y-16">
            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                Create New Pass
              </h2>

              <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
                Arranging Visitor Access Before They Arrive
              </h3>

              <div className="mt-3.5 sm:mt-4 space-y-3 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                <p>
                  Creating a visitor pass is at the heart of Gated.ng&apos;s
                  resident experience. I designed the pass creation flow to make
                  arranging a visit simple and straightforward. Residents can
                  provide the necessary visitor information and generate a pass
                  ahead of the guest&apos;s arrival.
                </p>
                <p>
                  This moves visitor coordination away from the gate and into
                  the hands of residents, giving them a more convenient way to
                  arrange access. The experience focuses on making each step
                  clear, reducing unnecessary effort, and helping residents
                  complete the process with confidence.{" "}
                  <span className="font-bold text-neutral-900">
                    Instead of waiting for a visitor to arrive before arranging
                    access, residents can take care of it in advance.
                  </span>
                </p>
              </div>

              {[9, 10, 11, 12].map((num, idx) =>
                renderScreen(
                  `/projects/gated/img${num}.webp`,
                  `Gated create new pass screen ${idx + 1}`,
                  { first: idx === 0 }
                )
              )}
            </div>
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        <section
          id="notifications"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Spacer (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Column Content */}
          <div className="lg:col-span-9 space-y-10 sm:space-y-16">
            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                Notifications
              </h2>

              <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
                Keeping Residents in the Loop
              </h3>

              <div className="mt-3.5 sm:mt-4 space-y-3 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                <p>
                  Visitor management involves activities that residents should
                  be able to stay informed about. I designed a dedicated
                  notifications section where residents can keep up with
                  relevant updates and visitor-related activities.
                </p>
                <p>
                  Rather than having to constantly check their visitor list,
                  users have a central place to review notifications and stay
                  aware of what&apos;s happening. This adds another layer of
                  visibility to the experience and helps residents feel more
                  connected to their visitor activity.
                </p>
              </div>

              {renderScreen(
                "/projects/gated/img13.webp",
                "Gated notifications screen",
                { first: true }
              )}
            </div>
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        <section
          id="profile"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Spacer (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Column Content */}
          <div className="lg:col-span-9 space-y-10 sm:space-y-16">
            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                Profile
              </h2>

              <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
                Keeping Resident Information in One Place
              </h3>

              <div className="mt-3.5 sm:mt-4 space-y-3 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                <p>
                  A well-organised experience also needs a straightforward way
                  for users to manage their personal information. I designed the
                  profile section as a central space where residents can access
                  their account details and manage their personal information.
                </p>
                <p>
                  Keeping these settings separate from the main visitor
                  management experience makes navigation clearer and ensures
                  residents can find what they need without disrupting their
                  primary tasks.
                </p>
              </div>

              {renderScreen(
                "/projects/gated/img14.webp",
                "Gated profile screen",
                { first: true }
              )}
            </div>
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        <section
          id="security-experience"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Spacer (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Column Content */}
          <div className="lg:col-span-9 space-y-10 sm:space-y-16">
            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                Gated.ng — Security Experience
              </h2>

              <h3 className="text-black text-[15px] sm:text-[20px] font-semibold mt-2 sm:mt-4">
                Visitor Pass Verification &amp; Approval
              </h3>

              <h4 className="text-black text-[14.5px] sm:text-[17px] font-medium mt-2 sm:mt-3">
                Reviewing Access Requests Before Visitors Enter
              </h4>

              <div className="mt-3.5 sm:mt-4 space-y-3 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                <p>
                  At the heart of the security interface is the ability to
                  review and approve visitor passes. When a visitor arrives with
                  a pass created by a resident, security personnel can access
                  the relevant visitor details and verify the information before
                  making an access decision.
                </p>
                <p>
                  I designed the approval experience to make the necessary
                  information easy to review and the primary actions easy to
                  identify. Security personnel can approve valid passes or
                  reject requests where the details do not meet the required
                  conditions. This helps reduce unnecessary delays at the gate
                  while ensuring that visitor access remains controlled.
                </p>
              </div>

              {[15, 16, 17, 18].map((num, idx) =>
                renderScreen(
                  `/projects/gated/img${num}.webp`,
                  `Gated security experience screen ${idx + 1}`,
                  { first: idx === 0 }
                )
              )}
            </div>
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        <section
          id="live-visitor-logs"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Spacer (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Column Content */}
          <div className="lg:col-span-9 space-y-10 sm:space-y-16">
            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                Live Visitor Logs
              </h2>

              <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
                Knowing Who&apos;s Coming In and Going Out
              </h3>

              <div className="mt-3.5 sm:mt-4 space-y-3 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                <p>
                  Security teams need more than a list of approved visitors.
                  They also need visibility into actual movement within the
                  estate. I designed a live visitor log that gives security
                  personnel an overview of visitor activity as it happens.
                </p>
                <p>
                  The interface helps them monitor visitor records, including
                  arrivals and departures, making it easier to understand who is
                  currently within the estate and review recent access activity.
                  By bringing these records into one place, the live log
                  supports better visibility and helps security personnel
                  maintain a more organised record of estate entry.
                </p>
              </div>

              {[19, 20].map((num, idx) =>
                renderScreen(
                  `/projects/gated/img${num}.webp`,
                  `Gated live visitor logs screen ${idx + 1}`,
                  { first: idx === 0 }
                )
              )}
            </div>
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        <section
          id="landing-page"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Spacer (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Column Content */}
          <div className="lg:col-span-9 space-y-10 sm:space-y-16">
            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                Landing Page
              </h2>

              {[21, 22].map((num, idx) =>
                renderScreen(
                  `/projects/gated/img${num}.webp`,
                  `Gated landing page screen ${idx + 1}`,
                  { first: idx === 0 }
                )
              )}
            </div>
          </div>
        </section>


        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        {/* ------------------------------------------------------------------ */}
        {/* IMPACT & RESULTS */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="impact"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Label */}
          <div className="lg:col-span-3">
            <span className="text-[13.5px] sm:text-[14.5px] font-medium text-neutral-500 select-none">
              Impact &amp; Results
            </span>
          </div>

          {/* Right Column Content */}
          <div className="lg:col-span-9">
            <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug">
              Making Visitor Management More Convenient for Residents
            </h2>

            <div className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
              <p>
                Gated.ng transforms the resident side of visitor management from
                a reactive process into a more organised, proactive experience.
                Residents can now:
              </p>
              <ul className="pl-0 list-none">
                <li>
                  <span className="font-semibold text-neutral-900">
                    Prepare:
                  </span>{" "}
                  Create visitor passes before guests arrive.
                </li>
                <li>
                  <span className="font-semibold text-neutral-900">
                    Organise:
                  </span>{" "}
                  View upcoming and past visitors in one place.
                </li>
                <li>
                  <span className="font-semibold text-neutral-900">
                    Manage:
                  </span>{" "}
                  Create and keep track of visitor access passes.
                </li>
                <li>
                  <span className="font-semibold text-neutral-900">
                    Stay informed:
                  </span>{" "}
                  Receive updates about relevant visitor activities.
                </li>
                <li>
                  <span className="font-semibold text-neutral-900">
                    Control:
                  </span>{" "}
                  Access and manage their resident profile.
                </li>
              </ul>
              <p>
                By giving residents a direct way to arrange visitor access,
                Gated.ng helps reduce the friction associated with traditional
                gate entry and creates a more convenient experience for
                residential communities.
              </p>
            </div>
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        {/* ------------------------------------------------------------------ */}
        {/* WHAT I LEARNT */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="what-i-learnt"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Label */}
          <div className="lg:col-span-3">
            <span className="text-[13.5px] sm:text-[14.5px] font-medium text-neutral-500 select-none">
              What I Learnt
            </span>
          </div>

          {/* Right Column Content */}
          <div className="lg:col-span-9">
            <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug">
              Good Security Experiences Shouldn&apos;t Feel Restrictive
            </h2>

            <div className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
              <p>
                Working on Gated.ng reinforced an important design principle:
                security and convenience shouldn&apos;t have to compete. A
                process can be secure without feeling unnecessarily complicated.
                Residents shouldn&apos;t have to jump through multiple hoops
                just to welcome someone into their community.
              </p>
              <p>
                The opportunity was to make the process more proactive, give
                residents visibility over their visitors, and make the steps
                involved feel natural.{" "}
                <span className="font-bold text-neutral-900">
                  Good product design doesn&apos;t just make a process faster.
                  It makes people feel more in control of it.
                </span>
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* ------------------------------------------------------------------ */}
      {/* BOTTOM CTA SECTION */}
      {/* ------------------------------------------------------------------ */}
      <section className="w-full bg-[#F8F8F8] border-t border-neutral-100">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-12 lg:px-20 py-14 sm:py-20">
          {/* Available Badge */}
          <div
            className="inline-flex items-center gap-[5.08px] px-3 py-1 rounded-full border border-[#299B75]/30 text-[#299B75] text-[13px] sm:text-[14px] font-medium tracking-wide shadow-2xs"
            style={{
              background:
                "linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.04) 100%), #F2FFFF",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#299B75] shrink-0" />
            <span>Available</span>
          </div>

          {/* Heading */}
          <h2 className="mt-5 text-[22px] sm:text-[32px] md:text-[40px] font-normal text-black tracking-tight leading-tight max-w-2xl font-rounded">
            Always searching for new problems,
            <br />
            fun teams and great ideas.
          </h2>

          {/* Subtitle */}
          <div className="flex items-center gap-1 mt-2.5 sm:mt-3">
            <p className="text-[14px] sm:text-[16.5px] text-[#00000080] font-normal">
              If this sounds like you, reach out
            </p>
            <span>🙂</span>
          </div>

          {/* Mobile view (< sm): single cohesive row matching design spec */}
          <div className="flex sm:hidden items-center justify-between gap-2 mt-7 w-full pt-1">
            <a
              href="mailto:oluwatobiomosewa@gmail.com"
              className="inline-flex items-center gap-2 min-w-0 flex-1 group cursor-pointer"
            >
              <div className="w-7 h-7 min-[390px]:w-8 min-[390px]:h-8 rounded-lg flex items-center justify-center shrink-0">
                <Image
                  src="/images/direct-send.png"
                  alt="Outbox Tray"
                  width={32}
                  height={32}
                  className="w-full h-full object-contain"
                />
              </div>

              <span className="text-[15px] min-[375px]:text-[16.5px] min-[400px]:text-[18px] font-medium font-rounded text-neutral-900 tracking-tight truncate">
                oluwatobiomosewa@gmail.com
              </span>
            </a>

            {/* Mobile Copy Icon Button */}
            <button
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="p-1 text-neutral-900 hover:text-neutral-600 active:scale-90 transition cursor-pointer shrink-0"
            >
              {copiedEmail ? (
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-emerald-600 w-6 h-6"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <Image
                  src="/images/copy.png"
                  alt="Copy"
                  width={24}
                  height={24}
                  className="size-8 min-[390px]:size-9 object-contain"
                />
              )}
            </button>
          </div>

          {/* Desktop & Tablet View (>= sm): Large email & Copy pill button */}
          <div className="hidden sm:flex flex-wrap items-center justify-between gap-6 mt-8 pt-2">
            <a
              href="mailto:oluwatobiomosewa@gmail.com"
              className="inline-flex items-center gap-3.5 group cursor-pointer"
            >
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg flex items-center justify-center shrink-0 text-neutral-900 group-hover:scale-105 transition-transform">
                <Image
                  src="/images/direct-send.png"
                  alt="Outbox Tray"
                  width={44}
                  height={44}
                />
              </div>

              <span className="text-[20px] sm:text-[28px] md:text-[34px] font-bold text-neutral-900 tracking-tight group-hover:text-neutral-700 transition-colors break-all">
                oluwatobiomosewa@gmail.com
              </span>
            </a>

            {/* Copy Button */}
            <button
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className={`inline-flex items-center gap-2 px-4 py-1 rounded-[40px] border-2 bg-white text-black text-[20px] sm:text-[24px] font-medium hover:bg-neutral-50 active:scale-95 transition-all shadow-2xs cursor-pointer shrink-0 ${copiedEmail
                ? "border-emerald-600 text-emerald-700"
                : "border-black"
                }`}
            >
              {copiedEmail ? (
                <>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-emerald-600"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Image
                    src="/images/copy.png"
                    alt="Copy"
                    width={16}
                    height={16}
                    className="size-6 object-contain"
                  />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* FOOTER */}
      {/* ------------------------------------------------------------------ */}
      <footer className="w-full bg-white border-t border-neutral-100 pb-28 sm:pb-0">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-12 lg:px-20 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-neutral-400">
          <p className="order-2 sm:order-1 text-center sm:text-left">
            © oluwafemi, 2026.
          </p>

          <button
            onClick={handleScrollToTop}
            className="order-1 sm:order-2 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#F3F4F6] hover:bg-neutral-200 active:scale-95 text-neutral-700 font-medium transition cursor-pointer text-[12px]"
          >
            <span className="text-[13px]">↑</span>
            <span>Back to Top</span>
          </button>

          <p className="order-3 text-center sm:text-right">
            All rights reserved, all wrongs denied.
          </p>
        </div>
      </footer>

      {/* ------------------------------------------------------------------ */}
      {/* LIGHTBOX MODAL */}
      {/* ------------------------------------------------------------------ */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-3 sm:p-4 animate-in fade-in duration-200"
        >
          {/* Close button */}
          <button
            onClick={() => setLightboxImage(null)}
            aria-label="Close modal"
            className="absolute top-4 right-4 sm:top-5 sm:right-5 z-50 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          {/* Modal Image */}
          <div
            className="relative max-w-5xl max-h-[85vh] sm:max-h-[88vh] w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <Image
                src={lightboxImage}
                alt="Case study mockup enlarged"
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      )}
      <MobileNav />
    </div>
  );
}
