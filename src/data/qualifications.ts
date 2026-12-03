export type Qualification = {
  type: "Degree" | "School" | "Certification";
  title: string;
  place: string;
  dates: string;
};

export type QualificationCategory = {
  name: string;
  items: Qualification[];
};

export const qualificationCategories: QualificationCategory[] = [
  {
    name: "Education",
    items: [
      {
        type: "Degree",
        title: "BSc Computer Science",
        place: "Wilfrid Laurier University",
        dates: "2022 – 2027",
      },
    ],
  },
  {
    name: "Certifications",
    items: [],
  },
];
