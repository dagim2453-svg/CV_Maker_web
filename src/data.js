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
    phone: "0945202453",
    location: "Arba Minch, Ethiopia",
    linkedIn: "linekdin.com/dagim-matthew",
    github: "github.com/dagim2453-svg",
  },
  educational: [
    {
      id: 1,
      school: "Arba Minch University",
      degree: "B.Sc.",
      field: "Software Engineering",
      from: " Sep 2024",
      to: "Jul 2028",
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
