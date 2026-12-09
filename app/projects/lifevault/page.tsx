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
  { id: "offline-vault", label: "Offline Vault & Export" },
  { id: "subscription", label: "Subscription & Payments" },
  { id: "other-screens", label: "Other Screens" },
  { id: "analytics", label: "Product Analytics" },
  { id: "impact", label: "Impact & Results" },
  { id: "what-i-learnt", label: "What I Learnt" },
];

function range(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

export default function LifeVaultCaseStudy() {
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
    num: number,
    alt: string,
    options?: { priority?: boolean; width?: number; height?: number; first?: boolean }
  ) => {
    const src = `/projects/lifevault/img${num}.webp`;
    return (
      <div
        key={num}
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
  };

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
            LifeVault
          </h1>

          {/* Metadata Badges */}
          <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-4 sm:gap-6 text-[13.5px] sm:text-[14.5px] text-black font-normal font-rounded">
            {/* Category / Platform Tag */}
            <div className="inline-flex items-center gap-2">
              <Image src={bag} alt="" width={20} height={20} />
              <span>Web Application</span>
            </div>

            {/* Year Tag */}
            <div className="inline-flex items-center gap-2">
              <Image src={calendar} alt="" width={20} height={20} />
              <span>2026</span>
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
              Giving People One Trusted Place for Everything They Need to Leave
              Behind
            </h2>

            <div className="mt-3.5 sm:mt-4 space-y-3.5 sm:space-y-4 text-[14.5px] sm:text-[16px] text-[#5C5C5C] leading-relaxed font-normal">
              <p>
                LifeVault is a secure digital legacy and asset organization
                platform that helps individuals and families document, organize,
                and manage their personal, financial, digital, and
                business-related assets in one trusted system.
              </p>
              <p>
                Unlike traditional financial platforms, LifeVault isn&apos;t built
                around transactions. It acts as a digital system of record for
                everything that matters, from properties and investments to
                important documents, digital assets, beneficiaries, and family
                information.
              </p>
              <p>
                The goal was to make something people rarely think about feel
                simple: organizing what they own today and making sure it can be
                understood and accessed tomorrow.
              </p>
            </div>

            {/* Overview Hero Mockup Banner */}
            {renderScreen(1, "LifeVault overview preview", {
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
              Important Information Was Scattered Everywhere
            </h2>

            <div className="mt-3.5 sm:mt-4 space-y-3.5 sm:space-y-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
              <p>
                People accumulate important assets and information throughout
                their lives, but that information rarely lives in one place.
              </p>
              <p>
                Property documents might be in a physical folder. Investment
                information could be in an email. Insurance documents might sit
                in cloud storage, while details about digital accounts,
                businesses, or family assets exist only in someone&apos;s head.
              </p>
              <p>
                When something happens unexpectedly, families are often left
                trying to figure out what exists, where it is, and who should
                have access to it.
              </p>
              <p>
                The challenge wasn&apos;t simply storing documents. It was
                creating a structured, trusted system that could help people
                organize their entire digital legacy and make it accessible to
                the right people at the right time.
              </p>
            </div>

            {renderScreen(2, "LifeVault problem overview", {
              width: 1200,
              height: 900,
              first: true,
            })}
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
                Designing a Digital Home for Everything That Matters
              </h2>

              <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                We designed LifeVault as a centralized system where users can
                organize their assets, documents, digital legacy, beneficiaries,
                and trusted contacts from one place. The experience is
                structured around the things people need to manage rather than
                complex financial terminology. Users can add assets, upload
                important documents, create their digital will, assign
                beneficiaries, and give trusted family members or executors
                controlled access. The dashboard brings the most important
                information forward, while dedicated sections give users deeper
                control over their legacy. The result is a product that feels
                less like another financial application and more like a{" "}
                <span className="font-bold text-neutral-900 font-rounded">
                  secure digital vault for a person&apos;s life.
                </span>
              </p>

              {range(3, 6).map((num, idx) =>
                renderScreen(num, `LifeVault dashboard screen ${idx + 1}`, {
                  first: idx === 0,
                })
              )}
            </div>

            <div className="border-t border-dashed border-neutral-300 w-full" />

            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                User Onboarding
              </h2>

              <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
                A Guided Setup for Building Your Digital Legacy
              </h3>

              <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                LifeVault can involve sensitive and highly personal information,
                so the onboarding experience needed to establish trust from the
                beginning. Instead of overwhelming users with a long form, we
                created a guided onboarding experience that gradually introduces
                the platform and helps users set up their profile, understand
                the vault, and begin organizing their information. The
                experience is designed to answer an important question at every
                step:{" "}
                <span className="font-bold text-neutral-900 font-rounded">
                  &quot;What do I need to do next?&quot;
                </span>{" "}
                Clear progress indicators, simple instructions, and structured
                steps make the process feel manageable, even for users who have
                never organized their digital legacy before.
              </p>

              {range(7, 13).map((num, idx) =>
                renderScreen(num, `LifeVault onboarding screen ${idx + 1}`, {
                  first: idx === 0,
                })
              )}
            </div>

            <div className="border-t border-dashed border-neutral-300 w-full" />

            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                Asset Library
              </h2>

              <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
                Bringing Every Important Asset Into One Place
              </h3>

              <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                The Asset Library is the core of LifeVault. Users can create and
                organize records for different types of assets, including
                property, financial assets, businesses, digital assets,
                vehicles, valuables, and other personal possessions. Rather than
                simply creating another list of assets, we designed each asset
                record to capture the information someone would actually need to
                understand and manage it. Users can attach relevant documents,
                add ownership information, assign beneficiaries, and connect
                assets to the people who may eventually need access. This turns
                LifeVault into a{" "}
                <span className="font-bold text-neutral-900">
                  structured record of what a person owns, not just a storage
                  folder.
                </span>
              </p>

              {range(14, 24).map((num, idx) =>
                renderScreen(num, `LifeVault asset library screen ${idx + 1}`, {
                  first: idx === 0,
                })
              )}
            </div>

            <div className="border-t border-dashed border-neutral-300 w-full" />

            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                Digital Will &amp; Beneficiary Mapping
              </h2>

              <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
                Making Intentions Clear Before They&apos;re Needed
              </h3>

              <p className="mt-3.5 sm:mt-4 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                A major challenge with legacy planning is knowing who should
                receive what. LifeVault allows users to document their wishes
                and connect assets to beneficiaries in a structured way. The
                experience makes it easier to see{" "}
                <span className="font-bold text-neutral-900 font-rounded">
                  what has been assigned, who it has been assigned to, and where
                  gaps still exist.
                </span>{" "}
                Instead of leaving important decisions buried in paperwork or
                conversations, users can create a clearer digital record of
                their intentions.
              </p>

              {range(25, 33).map((num, idx) =>
                renderScreen(num, `LifeVault digital will screen ${idx + 1}`, {
                  first: idx === 0,
                })
              )}
            </div>

            <div className="border-t border-dashed border-neutral-300 w-full" />

            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                Documents &amp; Media Vault
              </h2>

              <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
                Keeping Important Documents Close to Their Related Assets
              </h3>

              <div className="mt-3.5 sm:mt-4 space-y-3.5 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                <p>
                  Important documents shouldn&apos;t exist in isolation. The
                  Documents &amp; Media Vault allows users to securely store
                  documents, images, and other important files alongside the
                  assets and information they relate to.
                </p>
                <p>
                  This creates a stronger connection between{" "}
                  <span className="font-bold text-neutral-900 font-rounded">
                    the thing someone owns and the proof or information associated
                    with it.
                  </span>{" "}
                  Whether it&apos;s a property document, insurance record,
                  business document, identification document, or family record,
                  users can keep everything organized within their vault.
                </p>
              </div>

              {range(34, 39).map((num, idx) =>
                renderScreen(num, `LifeVault documents vault screen ${idx + 1}`, {
                  first: idx === 0,
                })
              )}
            </div>

            <div className="border-t border-dashed border-neutral-300 w-full" />

            <div>
              <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug font-rounded">
                Family, Executors &amp; Emergency Access
              </h2>

              <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
                Giving the Right People Access Without Giving Everyone
                Everything
              </h3>

              <h4 className="text-black font-medium text-[14px] sm:text-[16px] mt-4">
                Notifications
              </h4>
              <div className="mt-2.5 sm:mt-3 space-y-3.5 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                <p>
                  Legacy information is highly sensitive, so access needed to be
                  intentional. We designed a controlled access system that allows
                  users to designate family members, executors, or trusted
                  contacts and determine what they can access.
                </p>
                <p>
                  This means users don&apos;t have to choose between keeping
                  everything private and giving someone complete access. Instead,
                  LifeVault provides a more thoughtful approach:{" "}
                  <span className="font-bold text-neutral-900 font-rounded">
                    the right information, to the right person, when it matters.
                  </span>
                </p>
                <p>
                  Emergency access also provides a pathway for trusted contacts to
                  access critical information when predefined conditions are met.
                </p>
              </div>

              <h4 className="text-black font-medium text-[14px] sm:text-[16px] mt-5">
                Profile &amp; Tiers
              </h4>
              <p className="mt-2.5 sm:mt-3 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
                The profile and settings area gives users control over their
                account information, security preferences, notifications, and
                other personal settings. The screens were structured to make
                account management straightforward without taking attention away
                from the core product.
              </p>

              {range(40, 47).map((num, idx) =>
                renderScreen(num, `LifeVault family and access screen ${idx + 1}`, {
                  first: idx === 0,
                })
              )}
            </div>
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        {/* ------------------------------------------------------------------ */}
        {/* SECTION 4: OFFLINE VAULT & EXPORT */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="offline-vault"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Spacer (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Column Content */}
          <div className="lg:col-span-9">
            <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug">
              Offline Vault &amp; Export
            </h2>

            <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
              Making Important Information Available Beyond the Platform
            </h3>

            <div className="mt-3.5 sm:mt-4 space-y-3.5 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
              <p>
                A digital legacy shouldn&apos;t become inaccessible simply
                because a user can&apos;t access the platform. We designed an
                Offline Vault and Export experience that gives users a way to
                retain important information outside the primary LifeVault
                experience.
              </p>
              <p>
                This provides an additional layer of continuity and gives users
                greater ownership over their information.
              </p>
            </div>

            {renderScreen(48, "LifeVault offline vault and export screen", {
              first: true,
            })}
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        {/* ------------------------------------------------------------------ */}
        {/* SECTION 5: SUBSCRIPTION & PAYMENTS */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="subscription"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Spacer (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Column Content */}
          <div className="lg:col-span-9">
            <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug">
              Subscription &amp; Payments
            </h2>

            <h3 className="text-black text-[15px] sm:text-[20px] font-medium mt-2 sm:mt-4">
              Making the Vault Sustainable Without Adding Friction
            </h3>

            <div className="mt-3.5 sm:mt-4 space-y-3.5 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
              <p>
                LifeVault uses a subscription model to support the secure
                storage, management, and continued availability of users&apos;
                information. The subscription experience was designed to make
                plans, billing, payment status, and account management easy to
                understand.
              </p>
              <p>
                Users can manage their subscription without having to navigate
                through complicated settings or leave the core product
                experience.
              </p>
            </div>

            {range(49, 57).map((num, idx) =>
              renderScreen(num, `LifeVault subscription screen ${idx + 1}`, {
                first: idx === 0,
              })
            )}
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        {/* ------------------------------------------------------------------ */}
        {/* SECTION 6: OTHER SCREENS */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="other-screens"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Spacer (Desktop Only) */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Column Content */}
          <div className="lg:col-span-9">
            <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug">
              Other Screens
            </h2>

            {range(58, 68).map((num, idx) =>
              renderScreen(num, `LifeVault additional screen ${idx + 1}`, {
                first: idx === 0,
              })
            )}
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        {/* ------------------------------------------------------------------ */}
        {/* SECTION 7: PRODUCT ANALYTICS */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="analytics"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Label */}
          <div className="lg:col-span-3">
            <span className="text-[13.5px] sm:text-[14.5px] font-medium text-neutral-500 select-none">
              Product Analytics
            </span>
          </div>

          {/* Right Column Content */}
          <div className="lg:col-span-9">
            <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug">
              Turning Product Activity Into Better Decisions
            </h2>

            <div className="mt-3.5 sm:mt-4 space-y-3.5 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
              <p>
                The analytics experience gives the LifeVault team a clearer
                picture of how users interact with the platform. Instead of only
                looking at signups, the team can understand meaningful product
                behaviour, including onboarding progress, asset creation,
                document activity, and engagement across key areas of the
                platform.
              </p>
              <p>
                This helps the team identify where users are getting value and
                where the experience may still need improvement.
              </p>
            </div>
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        {/* ------------------------------------------------------------------ */}
        {/* SECTION 8: IMPACT & RESULTS */}
        {/* ------------------------------------------------------------------ */}
        <section
          id="impact"
          className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-5 lg:gap-14 py-8 sm:py-14 lg:py-16 scroll-mt-16"
        >
          {/* Left Column Label */}
          <div className="lg:col-span-3">
            <span className="text-[13.5px] sm:text-[14.5px] font-medium text-neutral-500 select-none">
              Impacts &amp; Results
            </span>
          </div>

          {/* Right Column Content */}
          <div className="lg:col-span-9">
            <h2 className="text-[18px] sm:text-[26px] md:text-[29px] font-bold text-neutral-950 tracking-tight leading-snug">
              Turning Legacy Planning Into Something People Can Actually Manage
            </h2>

            <div className="mt-3.5 sm:mt-4 space-y-3.5 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
              <p>
                LifeVault transformed a traditionally fragmented and
                overwhelming process into a structured digital experience. Users
                can now organize their assets, documents, beneficiaries, and
                trusted contacts from one place instead of relying on scattered
                files, emails, physical documents, and memory.
              </p>
              <p>The product creates value across three key areas:</p>
              <ul className="space-y-2.5 pl-0 list-none">
                <li>
                  <span className="font-bold text-black">Clarity:</span> Users
                  can see what they own and how everything is organized.
                </li>
                <li>
                  <span className="font-bold text-black">Control:</span> Users
                  decide how their information is structured and who can access
                  it.
                </li>
                <li>
                  <span className="font-bold text-black">Continuity:</span>{" "}
                  Important information can remain accessible to trusted people
                  when it matters most.
                </li>
              </ul>
              <p>
                LifeVault isn&apos;t just a place to store information. It
                creates a{" "}
                <em className="italic font-semibold text-neutral-900">
                  single source of truth for a person&apos;s digital legacy.
                </em>
              </p>
            </div>
          </div>
        </section>

        {/* Dashed Divider */}
        <div className="border-t border-dashed border-neutral-300 w-full" />

        {/* ------------------------------------------------------------------ */}
        {/* SECTION 9: WHAT I LEARNT */}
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
              Designing for the Future Means Designing for Emotion
            </h2>

            <div className="mt-3.5 sm:mt-4 space-y-3.5 text-[14.5px] sm:text-[16px] text-neutral-600 leading-relaxed font-normal">
              <p>
                The biggest lesson from LifeVault was that you&apos;re not just
                designing screens when you&apos;re working with someone&apos;s
                legacy. You&apos;re designing around things people care deeply
                about — family, ownership, privacy, uncertainty, and what
                happens when they&apos;re no longer around to explain everything
                themselves. That changed how I approached the product.
              </p>
              <p>
                Every interaction had to feel intentional. Every permission
                needed to be understandable. Every piece of information needed
                context.
              </p>
              <p>
                The project reinforced something I now carry into products
                involving sensitive information:
              </p>
              <p className="font-bold text-black">
                Good design doesn&apos;t just make information easier to manage.
                It gives people confidence that what matters to them will be
                understood, protected, and there when it&apos;s needed.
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
