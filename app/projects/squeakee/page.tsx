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
  { id: "booking", label: "Booking" },
  { id: "bookings", label: "Bookings" },
  { id: "profile", label: "Profile" },
  { id: "landing-page", label: "Landing Page" },
  { id: "impact", label: "Impact & Results" },
  { id: "what-i-learnt", label: "What I Learnt" },
];

export default function SqueakeeCaseStudy() {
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
    options?: {
      priority?: boolean;
      width?: number;
      height?: number;
      first?: boolean;
    }
  ) => (
    <div
      key={src}
      onClick={() => setLightboxImage(src)}
      className={`${
        options?.first ? "mt-5 sm:mt-10" : "mt-4 sm:mt-8"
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
                  className={`block w-4 h-[1.5px] rounded-full transition-all duration-200 ${
                    isActive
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
            Squakee
          </h1>

          {/* Metadata Badges */}
          <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:gap-6 text-[13.5px] sm:text-[14.5px] text-black font-normal font-rounded">
            {/* Category / Platform Tag */}
            <div className="inline-flex items-center gap-2">
              <Image src={bag} alt="" width={20} height={20} className="shrink-0" />
              <span>Mobile App | Website</span>
            </div>

            {/* Year Tag */}
            <div className="inline-flex items-center gap-2">
              <Image src={calendar} alt="" width={20} height={20} className="shrink-0" />
              <span>2025</span>
            </div>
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
              Making Home Cleaning Easier to Book and Manage
            </h2>

            <div className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[16px] text-[#5C5C5C] leading-relaxed font-normal">
              <p>
                Squakee is a home-cleaning service platform designed to make
                keeping your apartment clean less of a chore. Instead of
                searching for cleaners, making calls, or coordinating
                appointments manually, users can explore available cleaning
                services, choose what their space needs, and book a professional
                cleaner directly through the platform.
              </p>
              <p>
                From selecting a service to scheduling appointments and managing
                bookings, Squakee brings the entire experience into one simple
                place.
              </p>
              <p>
                The goal was simple:{" "}
                <span className="font-bold text-black">
                  make booking a cleaner as easy as ordering a service from your
                  phone.
                </span>
              </p>
            </div>

            {/* Hero Cover Preview */}
            {renderScreen("/projects/squeakee/img1.webp", "Squakee preview", {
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
              Finding and Booking Reliable Cleaning Services Shouldn&apos;t Be a
              Hassle
            </h2>

            <div className="mt-3.5 sm:mt-4 space-y-3.5 sm:space-y-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
              <p>
                Getting an apartment cleaned can involve more effort than it
                should. Users often have to search for available cleaners,
                explain what they need, negotiate schedules, and coordinate the
                entire process themselves. Even after arranging a cleaning,
                keeping track of appointments, managing different addresses, and
                remembering previous bookings can become inconvenient.
              </p>
              <p>
                The challenge was to create a platform that makes the entire
                process easier, from discovering the right cleaning service to
                managing appointments without unnecessary back-and-forth.
              </p>
              <div>
                <p>Users needed a straightforward way to:</p>
                <ul className="list-disc pl-6 mt-1 space-y-1">
                  <li>Find a cleaning service that fits their needs.</li>
                  <li>Book a cleaner at a convenient date and time.</li>
                  <li>Keep track of upcoming and previous appointments.</li>
                  <li>Manage their addresses and payment information.</li>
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
                Bringing Home Cleaning Into One Simple Experience
              </h2>

              <div className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                <p>
                  We designed Squakee around a straightforward idea:{" "}
                  <span className="font-bold text-neutral-900">
                    finding and booking a cleaning service should take only a
                    few simple steps.
                  </span>
                </p>
                <p>
                  The platform allows users to explore available cleaning
                  services, select the one that suits their needs, and schedule
                  a cleaning without having to coordinate everything manually.
                </p>
                <p>
                  Beyond the booking process, we created supporting experiences
                  that help users manage their cleaning activities. A dedicated
                  bookings section keeps appointments organised, while the
                  profile area gives users access to their saved addresses,
                  payment cards, and personal information.
                </p>
                <p>
                  The result is a service experience that makes booking a
                  cleaner feel simple, organised, and convenient.
                </p>
              </div>

              {renderScreen(
                "/projects/squeakee/img2.webp",
                "Squakee design solution",
                { first: true }
              )}
            </div>
          </div>
        </section>

        {/* Dashed Divider */}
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
                Getting Users Ready for a Cleaner, More Convenient Experience
              </h3>

              <div className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                <p>
                  First impressions matter, especially when users are trying a
                  service for the first time. We designed Squakee&apos;s
                  onboarding experience to introduce users to the platform,
                  communicate its value, and make getting started feel
                  effortless.
                </p>
                <p>
                  The flow guides users through the initial steps of accessing
                  the platform and setting up their account, keeping the
                  experience simple and easy to follow.
                </p>
                <p>
                  Rather than overwhelming users with too much information
                  upfront, the focus was on helping them understand what Squakee
                  offers and getting them closer to booking their first cleaning
                  service.{" "}
                  <span className="font-bold text-neutral-900">
                    The goal was to remove the friction between discovering
                    Squakee and making that first booking.
                  </span>
                </p>
              </div>

              {[3, 4].map((num, idx) =>
                renderScreen(
                  `/projects/squeakee/img${num}.webp`,
                  `Squakee onboarding screen ${idx + 1}`,
                  { first: idx === 0 }
                )
              )}
            </div>
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        <section
          id="booking"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Spacer (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Column Content */}
          <div className="lg:col-span-9 space-y-10 sm:space-y-16">
            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                Booking a Cleaning Service
              </h2>

              <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
                Turning a Cleaning Request Into a Confirmed Booking
              </h3>

              <div className="mt-3.5 sm:mt-4 space-y-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                <div>
                  <p>
                    Once users find the service they need, the next step is
                    getting it booked. We designed the booking flow to guide
                    users through the process of selecting their preferred
                    service and providing the necessary details for their
                    cleaning appointment.
                  </p>
                  <p>
                    The experience keeps the process focused and
                    straightforward, helping users move from choosing a service
                    to arranging a cleaner&apos;s visit without unnecessary
                    friction.
                  </p>
                  <p>
                    Every step is designed to give users a clear understanding
                    of what they&apos;re booking and what happens next.
                  </p>
                </div>

                <div>
                  <p>
                    Convenience isn&apos;t just about finding a cleaner.
                    It&apos;s also about finding a time that works. The
                    scheduling feature allows users to arrange their cleaning
                    appointments around their availability.
                  </p>
                  <p>
                    Instead of having to coordinate schedules through calls or
                    messages, users can select a suitable time directly within
                    the platform.
                  </p>
                  <p>
                    This gives users more control over their appointments and
                    makes fitting professional cleaning into their daily
                    routines easier.
                  </p>
                </div>
              </div>

              {[5, 6, 7, 8, 9].map((num, idx) =>
                renderScreen(
                  `/projects/squeakee/img${num}.webp`,
                  `Squakee booking screen ${idx + 1}`,
                  { first: idx === 0 }
                )
              )}
            </div>
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        <section
          id="bookings"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Spacer (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Column Content */}
          <div className="lg:col-span-9 space-y-10 sm:space-y-16">
            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                Bookings
              </h2>

              <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
                Keeping Every Cleaning Appointment in One Place
              </h3>

              <div className="mt-3.5 sm:mt-4 space-y-3 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                <p>
                  Once a booking is made, users need a reliable way to keep
                  track of it. We designed a dedicated bookings section that
                  gives users an organised view of their cleaning activities,
                  separated into three categories:
                </p>
                <p>
                  <span className="font-bold text-black">
                    Upcoming Bookings:
                  </span>{" "}
                  Users can view their scheduled cleaning appointments and keep
                  track of services they have arranged.
                </p>
                <p>
                  <span className="font-bold text-black">Past Bookings:</span>{" "}
                  Completed appointments remain accessible, allowing users to
                  revisit their previous cleaning activities.
                </p>
                <p>
                  <span className="font-bold text-black">
                    Cancelled Bookings:
                  </span>{" "}
                  Cancelled appointments are kept separate, making it easier to
                  review booking history without confusing them with active
                  reservations.
                </p>
                <p>
                  By grouping bookings based on their status, we made it easier
                  for users to understand what&apos;s happening with their
                  cleaning appointments at a glance.
                </p>
              </div>

              {[10, 11, 12].map((num, idx) =>
                renderScreen(
                  `/projects/squeakee/img${num}.webp`,
                  `Squakee bookings screen ${idx + 1}`,
                  { first: idx === 0 }
                )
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
                Profile &amp; Personal Information
              </h2>

              <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
                Making Repeat Bookings More Convenient
              </h3>

              <div className="mt-3.5 sm:mt-4 space-y-3 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                <p>
                  A good service experience shouldn&apos;t require users to
                  enter the same information every time they return. We designed
                  the profile section as a central place where users can manage
                  the details associated with their Squakee account. This
                  includes personal information, saved addresses, and saved
                  payment cards.
                </p>
                <p>
                  <span className="font-bold text-black">Saved Addresses:</span>{" "}
                  Users can store their apartment addresses and manage different
                  locations, making it easier to arrange cleaning services
                  without repeatedly entering their address.
                </p>
                <p>
                  <span className="font-bold text-black">Saved Cards:</span>{" "}
                  Users can securely manage their saved payment cards, making
                  payment details easier to access when booking services.
                </p>
                <p>
                  The idea was to reduce repetitive steps and make future
                  bookings feel even more convenient.
                </p>
              </div>

              {[13, 14, 15].map((num, idx) =>
                renderScreen(
                  `/projects/squeakee/img${num}.webp`,
                  `Squakee profile screen ${idx + 1}`,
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

              {[16, 17].map((num, idx) =>
                renderScreen(
                  `/projects/squeakee/img${num}.webp`,
                  `Squakee landing page screen ${idx + 1}`,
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
              Making Professional Home Cleaning More Accessible
            </h2>

            <div className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
              <p>
                Squakee brings the process of finding, booking, and managing
                cleaning services into one organised digital experience. Users
                can now:
              </p>
              <ul className="pl-0 list-none">
                <li>
                  <span className="font-semibold text-neutral-900">
                    Discover:
                  </span>{" "}
                  Explore cleaning services and choose what their apartment
                  needs.
                </li>
                <li>
                  <span className="font-semibold text-neutral-900">Book:</span>{" "}
                  Arrange a cleaning service without unnecessary coordination.
                </li>
                <li>
                  <span className="font-semibold text-neutral-900">
                    Schedule:
                  </span>{" "}
                  Choose a convenient time for a cleaner to visit.
                </li>
                <li>
                  <span className="font-semibold text-neutral-900">
                    Manage:
                  </span>{" "}
                  Keep track of upcoming, past, and cancelled bookings.
                </li>
                <li>
                  <span className="font-semibold text-neutral-900">
                    Personalise:
                  </span>{" "}
                  Save addresses and payment cards for easier repeat bookings.
                </li>
              </ul>
              <p>
                By bringing these experiences together, Squakee reduces the
                effort involved in arranging home cleaning and gives users a
                more convenient way to manage their spaces.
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
              Convenience Is More Than Fewer Steps
            </h2>

            <div className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
              <p>
                Working on Squakee reinforced the idea that a good service
                platform needs to think beyond the moment a user makes a
                booking. The experience doesn&apos;t end when someone selects a
                cleaning service. Users still need to manage appointments,
                remember where and when a service was booked, and access their
                information when they return.
              </p>
              <p>
                That meant designing for the entire service lifecycle, not just
                the initial transaction.{" "}
                <span className="font-bold text-neutral-900">
                  The real value of convenience is making every interaction feel
                  easier, including the ones that happen after the first
                  booking.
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
              className={`inline-flex items-center gap-2 px-4 py-1 rounded-[40px] border-2 bg-white text-black text-[20px] sm:text-[24px] font-medium hover:bg-neutral-50 active:scale-95 transition-all shadow-2xs cursor-pointer shrink-0 ${
                copiedEmail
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
