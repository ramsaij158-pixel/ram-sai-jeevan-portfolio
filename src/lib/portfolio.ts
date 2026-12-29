/** Replace nulls and explicitly marked placeholders with verified information. */
export const profile = {
  name: "Paluvadi Ram Sai Jeevan",
  shortName: "Ram Sai Jeevan",
  field: "AI & Data Science",
  email: null as string | null,
  github: "https://github.com/ramsaij158-pixel",
  linkedin: "https://www.linkedin.com/in/ram-sai-jeevan-447753332/",
  resume: "/resume.pdf",
};

export const projects = [
  {
    id: "ecommerce",
    number: "01",
    title: "AI-Powered E-commerce Management System",
    category: "AI Systems",
    visual: "commerce",
    color: "violet",
    description:
      "Exploring the intersection of artificial intelligence and everyday commerce operations.",
    focus: ["Artificial intelligence", "E-commerce"],
    context:
      "An AI-powered approach to e-commerce management. The specific features, architecture, and implementation are awaiting verified project information.",
  },
  {
    id: "maintenance",
    number: "02",
    title: "Engine Predictive Maintenance",
    category: "Machine Learning",
    visual: "engine",
    color: "cyan",
    description:
      "Looking ahead at equipment health through the lens of predictive intelligence.",
    focus: ["Predictive modeling", "Equipment health"],
    context:
      "A project centered on predictive maintenance for engines. Dataset sources, model choices, and evaluation results are awaiting verified project information.",
  },
  {
    id: "churn",
    number: "03",
    title: "Customer Churn Prediction",
    category: "Machine Learning",
    visual: "churn",
    color: "blue",
    description:
      "Understanding customer behavior to explore the signals behind customer churn.",
    focus: ["Customer analytics", "Classification"],
    context:
      "A customer churn prediction project. The problem scope, data pipeline, and model evaluation are awaiting verified project information.",
  },
  {
    id: "expense",
    number: "04",
    title: "Smart Expense Forecasting",
    category: "Data Analytics",
    visual: "expense",
    color: "pink",
    description:
      "Exploring spending patterns and the possibilities of forward-looking financial insights.",
    focus: ["Forecasting", "Expense analytics"],
    context:
      "An expense forecasting project. Data sources, forecasting methods, and implemented functionality are awaiting verified project information.",
  },
] as const;

export type Project = (typeof projects)[number];

// Suggested groups only: these are not claims of proficiency or experience.
export const skillGroups = [
  {
    name: "Languages & data",
    icon: "code",
    skills: ["Python", "SQL", "Pandas", "NumPy"],
  },
  {
    name: "AI & machine learning",
    icon: "brain",
    skills: [
      "Scikit-learn",
      "TensorFlow",
      "Model evaluation",
      "Feature engineering",
    ],
  },
  {
    name: "Analysis & visualization",
    icon: "chart",
    skills: ["Power BI", "Matplotlib", "Seaborn", "Exploratory analysis"],
  },
  {
    name: "Development & tools",
    icon: "terminal",
    skills: ["Git & GitHub", "Jupyter", "Streamlit", "VS Code"],
  },
];
