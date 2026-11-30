import SkillsRecord from "@/components/SkillsRecord";
import type { Skill } from "@/types";

const skills: Skill[] = [
  { id: 1, titleAr: "ورشة تطوير الويب بـ Next.js", titleEn: "Web Development with Next.js", issuerAr: "نادي مَصدر", issuerEn: "Masdar Club", category: "workshop", hours: 6, date: "2026-11-20" },
  { id: 2, titleAr: "أساسيات الأمن السيبراني", titleEn: "Cybersecurity Fundamentals", issuerAr: "الكلية التقنية العالمية", issuerEn: "International Technical College", category: "course", hours: 12, date: "2026-10-05" },
  { id: 3, titleAr: "التطوع في ملتقى التوظيف", titleEn: "Career Fair Volunteering", issuerAr: "وحدة الأنشطة الطلابية", issuerEn: "Student Activities Unit", category: "volunteer", hours: 8, date: "2026-09-18" },
  { id: 4, titleAr: "نظام إدارة المكتبة", titleEn: "Library Management System", issuerAr: "قسم تقنية المعلومات", issuerEn: "IT Department", category: "project", hours: 30, date: "2026-05-12" },
];

export default function Home() {
  return <SkillsRecord skills={skills} />;
}