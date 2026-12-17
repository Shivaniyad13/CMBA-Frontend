"use client";

import Image from "next/image";

export interface CertificateTemplateProps {
  userName: string;
  certificateId: string;
  date: string;
  className?: string;
}

export default function CertificateTemplate({
  userName,
  certificateId,
  date,
  className = "",
}: CertificateTemplateProps) {
  const nameFontScale = Math.min(2.9, 44 / Math.max(userName.length, 1));

  return (
    <div className={`certificate-template w-full flex justify-center items-center ${className}`}>
      <div
        className="certificate-template__outer relative w-full max-w-[1000px] aspect-[1078/768] overflow-hidden rounded-sm shadow-2xl select-none"
        style={{ containerType: "inline-size" }}
      >
        <Image
          src="/images/cmba-quiz-certificate-template.png"
          alt="Certificate of appreciation"
          fill
          sizes="(max-width: 768px) 100vw, 1000px"
          className="object-fill"
        />

        <div
          className="absolute left-[28%] top-[46.5%] w-[44%] -translate-y-1/2 overflow-hidden text-center font-serif font-bold text-[#b20e4c] whitespace-nowrap"
          style={{ fontSize: `clamp(10px, ${nameFontScale}cqw, 28px)` }}
        >
          {userName || "Participant"}
        </div>

        <div
          className="absolute left-[14.7%] top-[95.7%] w-[60%] -translate-y-1/2 overflow-hidden font-mono text-slate-800 whitespace-nowrap"
          style={{ fontSize: "clamp(6px, 0.8cqw, 8px)" }}
        >
          {certificateId}
        </div>

        <div
          className="absolute left-[87.5%] top-[95.7%] w-[12%] -translate-y-1/2 overflow-hidden text-slate-800 whitespace-nowrap"
          style={{ fontSize: "clamp(6px, 0.8cqw, 8px)" }}
        >
          {date}
        </div>
      </div>
    </div>
  );
}
