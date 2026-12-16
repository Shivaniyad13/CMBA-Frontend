"use client";

import React from "react";
import Image from "next/image";

export interface CertificateTemplateProps {
  userName: string;
  certificateId: string;
  date: string;
  quizName?: string;
  className?: string;
}

export default function CertificateTemplate({
  userName,
  certificateId,
  date,
  quizName = "CMBA-QUIZ",
  className = "",
}: CertificateTemplateProps) {
  return (
    <div className={`certificate-template w-full flex justify-center items-center ${className}`}>
      {/* Outer Aspect Ratio Wrapper for A4 Landscape (1.414:1 ratio) */}
      <div className="certificate-template__outer relative w-full max-w-[1000px] aspect-[1.414/1] bg-gradient-to-br from-[#fffbfa] via-[#ffffff] to-[#fff5f7] rounded-sm shadow-2xl overflow-hidden border border-pink-100 flex flex-col justify-between p-6 sm:p-10 md:p-12 text-slate-800 select-none">
        
        {/* Decorative Wavy Side Ribbons / Borders */}
        <div className="absolute top-0 bottom-0 left-0 w-3 md:w-5 bg-gradient-to-b from-[#fce7f3] via-[#f472b6] to-[#db2777] opacity-60 rounded-r-md pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-3 md:w-5 bg-gradient-to-b from-[#db2777] via-[#f472b6] to-[#fce7f3] opacity-60 rounded-l-md pointer-events-none" />

        {/* Outer Fine Double Frame Border */}
        <div className="absolute inset-3 sm:inset-4 md:inset-5 border-2 border-[#f472b6]/40 rounded-sm pointer-events-none" />
        <div className="absolute inset-4 sm:inset-5 md:inset-6 border border-[#c49a45]/50 rounded-sm pointer-events-none" />

        {/* Corner Filigree Ornaments */}
        {/* Top-Left Corner Filigree */}
        <svg className="absolute top-4 left-4 w-10 h-10 text-[#c49a45] opacity-80 pointer-events-none" viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <path d="M10 10 C 40 10, 50 20, 50 50 C 20 50, 10 40, 10 10 Z" strokeWidth="3" />
          <path d="M15 15 C 35 15, 40 25, 40 40" strokeWidth="2" />
          <circle cx="10" cy="10" r="4" fill="currentColor" />
        </svg>

        {/* Top-Right Corner Filigree */}
        <svg className="absolute top-4 right-4 w-10 h-10 text-[#c49a45] opacity-80 pointer-events-none transform scale-x-[-1]" viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <path d="M10 10 C 40 10, 50 20, 50 50 C 20 50, 10 40, 10 10 Z" strokeWidth="3" />
          <path d="M15 15 C 35 15, 40 25, 40 40" strokeWidth="2" />
          <circle cx="10" cy="10" r="4" fill="currentColor" />
        </svg>

        {/* Bottom-Left Corner Filigree */}
        <svg className="absolute bottom-4 left-4 w-10 h-10 text-[#c49a45] opacity-80 pointer-events-none transform scale-y-[-1]" viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <path d="M10 10 C 40 10, 50 20, 50 50 C 20 50, 10 40, 10 10 Z" strokeWidth="3" />
          <path d="M15 15 C 35 15, 40 25, 40 40" strokeWidth="2" />
          <circle cx="10" cy="10" r="4" fill="currentColor" />
        </svg>

        {/* Bottom-Right Corner Filigree */}
        <svg className="absolute bottom-4 right-4 w-10 h-10 text-[#c49a45] opacity-80 pointer-events-none transform scale-x-[-1] scale-y-[-1]" viewBox="0 0 100 100" fill="none" stroke="currentColor">
          <path d="M10 10 C 40 10, 50 20, 50 50 C 20 50, 10 40, 10 10 Z" strokeWidth="3" />
          <path d="M15 15 C 35 15, 40 25, 40 40" strokeWidth="2" />
          <circle cx="10" cy="10" r="4" fill="currentColor" />
        </svg>

        {/* MAIN CONTENT AREA */}
        <div className="relative z-10 flex flex-col justify-between h-full space-y-3 sm:space-y-4">
          
          {/* TOP HEADER: LOGOS & SLOGAN */}
          <div className="flex items-center justify-between border-b border-pink-100/60 pb-3 sm:pb-4">
            {/* Top Left Brand */}
            <div className="flex items-center gap-2">
              <div className="w-28 sm:w-36 h-10 sm:h-12 flex items-center justify-start">
                <span className="text-[10px] sm:text-sm md:text-base font-bold tracking-[0.12em] text-[#be185d]">
                  CMBA-QUIZ
                </span>
              </div>
            </div>

            {/* Top Center: Pink Ribbon Icon & Slogan */}
            <div className="flex flex-col items-center text-center px-2">
              <div className="w-5 h-7 text-[#e11d48] mb-0.5">
                <svg viewBox="0 0 24 32" fill="currentColor">
                  <path d="M12 0C7 0 4 4 4 9C4 13 8 18 12 24C16 18 20 13 20 9C20 4 17 0 12 0ZM12 4C14.2 4 16 5.8 16 8C16 10.2 14.2 12 12 12C9.8 12 8 10.2 8 8C8 5.8 9.8 4 12 4Z" />
                </svg>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 sm:w-10 h-[1px] bg-[#e11d48]/40" />
                <span className="text-[9px] sm:text-[11px] font-bold uppercase tracking-widest text-[#be185d]">
                  Together For Awareness • Together For A Cure
                </span>
                <div className="w-6 sm:w-10 h-[1px] bg-[#e11d48]/40" />
              </div>
            </div>

            {/* Top Right Logo: Khushi Centre */}
            <div className="flex items-center gap-2">
              <div className="relative w-28 sm:w-36 h-10 sm:h-12">
                <Image
                  src="/images/khushi-logo.jpg"
                  alt="Khushi Centre for Rehabilitation & Research"
                  fill
                  className="object-contain object-right"
                />
              </div>
            </div>
          </div>

          {/* CENTER TITLE & RECIPIENT SECTION */}
          <div className="certificate-template__center flex flex-col items-center text-center my-auto space-y-2 sm:space-y-3">
            
            {/* Title: CERTIFICATE */}
            <h1 className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold tracking-widest text-[#8b1c43] uppercase drop-shadow-xs">
              Certificate
            </h1>

            {/* Subtitle: OF APPRECIATION with flanked gold rules */}
            <div className="flex items-center justify-center gap-3 w-full max-w-md">
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#c49a45] to-transparent" />
              <span className="font-serif text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-[#b8860b]">
                Of Appreciation
              </span>
              <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#c49a45] to-transparent" />
            </div>

            {/* Pink Ribbon Banner: PROUDLY PRESENTED TO */}
            <div className="relative my-1 sm:my-2">
              <div className="bg-gradient-to-r from-[#ec4899] via-[#e0528e] to-[#db2777] text-white font-sans text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] px-8 sm:px-12 py-1 sm:py-1.5 shadow-md clip-ribbon">
                Proudly Presented To
              </div>
            </div>

            {/* RECIPIENT NAME (Cursive / Elegant Script typography) */}
            <div className="pt-1 pb-1 sm:pb-2">
              <span className="font-serif italic text-2xl sm:text-4xl md:text-5xl font-bold text-[#8a1c4a] tracking-wide leading-tight drop-shadow-xs">
                {userName || "Participant Name"}
              </span>
              {/* Gold Flourish Divider */}
              <div className="flex justify-center items-center mt-1 text-[#c49a45]">
                <svg className="w-24 sm:w-36 h-3" viewBox="0 0 150 15" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M0 7.5 C 50 15, 40 0, 75 7.5 C 110 15, 100 0, 150 7.5" />
                  <circle cx="75" cy="7.5" r="2.5" fill="currentColor" />
                </svg>
              </div>
            </div>

            {/* Sub-description line */}
            <p className="text-[11px] sm:text-xs md:text-sm text-slate-600 font-medium tracking-wide">
              for successfully completing the
            </p>

            {/* QUIZ / PROGRAM TITLE */}
            <h2 className="font-serif text-sm sm:text-lg md:text-xl font-bold text-[#8b1c43] tracking-wide">
              {quizName}
            </h2>

            {/* DESCRIPTIVE BODY TEXT */}
            <p className="certificate-template__body-copy text-[10px] sm:text-xs md:text-sm text-slate-600 max-w-xl leading-relaxed px-4">
              Your participation demonstrates your commitment to spreading awareness, promoting early detection, and supporting breast cancer education.
            </p>
            <p className="certificate-template__body-copy text-[10px] sm:text-xs font-semibold text-[#be185d] pt-0.5">
              Thank you for contributing to a healthier and more informed community.
            </p>
          </div>

          {/* SIGNATURES */}
          <div className="certificate-template__signatures grid grid-cols-2 items-end pt-3 sm:pt-4 border-t border-pink-100/60">
            
            {/* Left Signature */}
            <div className="flex flex-col items-center text-center">
              {/* Simulated Signature Graphics */}
              <div className="h-8 sm:h-10 flex items-center justify-center">
                <span className="font-serif italic text-lg sm:text-xl font-bold text-slate-800 tracking-tighter transform -rotate-3">
                  Renu
                </span>
              </div>
              <div className="w-28 sm:w-36 h-[1px] bg-slate-300 my-1" />
              <span className="text-[10px] sm:text-xs font-bold text-slate-800 tracking-wider uppercase">
                Dr. Renu Kushestha
              </span>
              <span className="text-[9px] sm:text-[10px] text-slate-500 font-medium">
                Executive Director
              </span>
            </div>

            {/* Right Signature */}
            <div className="flex flex-col items-center text-center">
              {/* Simulated Signature Graphics */}
              <div className="h-8 sm:h-10 flex items-center justify-center">
                <span className="font-serif italic text-lg sm:text-xl font-bold text-slate-800 tracking-tighter transform rotate-2">
                  Saket
                </span>
              </div>
              <div className="w-28 sm:w-36 h-[1px] bg-slate-300 my-1" />
              <span className="text-[10px] sm:text-xs font-bold text-slate-800 tracking-wider uppercase">
                Saket Mani Trivedi
              </span>
              <span className="text-[9px] sm:text-[10px] text-slate-500 font-medium">
                Cancer Ambassador
              </span>
            </div>
          </div>

          {/* BOTTOM FOOTER: CERTIFICATE ID & DATE */}
          <div className="flex items-center justify-between text-[9px] sm:text-[11px] font-bold text-slate-600 pt-1">
            <div className="flex items-center gap-1">
              <span className="text-[#be185d] font-bold uppercase">Certificate ID:</span>
              <span className="font-mono text-slate-800">{certificateId}</span>
            </div>

            {/* Center Decorative Star */}
            <div className="text-[#be185d]">
              ✦ • 🌸 • ✦
            </div>

            <div className="flex items-center gap-1">
              <span className="text-[#be185d] font-bold uppercase">Date:</span>
              <span className="text-slate-800">{date}</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
