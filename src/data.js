export const initialCvData = {
  personal: {
    name: "",
    email: "",
    phone: "",
    location: "",
    linkedIn: "",
    github: "",
  },
  educational: [{ id: 1, school: "", degree: "", field: "", from: "", to: "" }],

  experience: [
    { id: 1, company: "", role: "", from: "", to: "", description: "" },
  ],
  skills: [],
};

export const sampleCvData = {
  personal: {
    name: "Dagim Mathewos",
    email: "dagim2453@gmail.com",
    phone: "+251 945 202 453",
    location: "Arba Minch, Ethiopia",
    linkedin: "",
    github: "github.com/dagim2453-svg",
  },
  education: [
    {
      id: 1,
      school: "Arba Minch University",
      degree: "B.Sc.",
      field: "Software Engineering",
      from: "2024",
      to: "2028",
    },
  ],
  experience: [
    {
      id: 1,
      company: "Individual startup company",
      role: "Junior Frontend Developer",
      from: "Jun 2025",
      to: "Oct 2026",
      description:
        "Built responsive user interfaces with React and JavaScript.",
    },
  ],
  skills: ["React", "JavaScript", "HTML5", "CSS3"],
};
