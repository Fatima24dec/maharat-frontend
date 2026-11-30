export type Category = "course" | "workshop" | "volunteer" | "project" | "certificate";
export type Lang = "ar" | "en";

export type Skill = {
  id: number;
  titleAr: string;
  titleEn: string;
  issuerAr: string;
  issuerEn: string;
  category: Category;
  hours: number;
  date: string;
};

export const dict = {
  ar: {
    college: "الكلية التقنية العالمية",
    system: "مهارات",
    tagline: "توثيق المهارات والإنجازات غير الأكاديمية خلال الرحلة الجامعية",
    student: "الطالبة",
    major: "التخصص",
    majorValue: "تطوير البرمجيات",
    totalRecords: "عدد الإنجازات",
    totalHours: "مجموع الساعات",
    verified: "موثّقة",
    title: "الإنجاز",
    issuer: "الجهة المانحة",
    category: "التصنيف",
    hours: "الساعات",
    date: "التاريخ",
    print: "طباعة السجل",
    footer: "عمادة شؤون الطلاب — وحدة الأنشطة الطلابية",
    categories: {
      course: "دورة", workshop: "ورشة", volunteer: "عمل تطوعي",
      project: "مشروع", certificate: "شهادة احترافية",
    },
  },
  en: {
    college: "International Technical College",
    system: "Maharat",
    tagline: "Documenting non-academic skills and achievements throughout the academic journey",
    student: "Student",
    major: "Major",
    majorValue: "Software Development",
    totalRecords: "Records",
    totalHours: "Total Hours",
    verified: "Verified",
    title: "Achievement",
    issuer: "Issuing Body",
    category: "Category",
    hours: "Hours",
    date: "Date",
    print: "Print Record",
    footer: "Deanship of Student Affairs — Student Activities Unit",
    categories: {
      course: "Course", workshop: "Workshop", volunteer: "Volunteer Work",
      project: "Project", certificate: "Professional Certificate",
    },
  },
} as const;