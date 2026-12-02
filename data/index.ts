export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "I prioritize client collaboration, fostering open communication",
    description: "",
    className: "lg:col-span-3 md:col-span-5 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.webp",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-2 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for development.",
    description: "",
    className: "lg:col-span-2 md:col-span-2 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.webp",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Exploring Computer Vision, Explainable AI & Interactive Web",
    description: "The Inside Scoop",
    className: "lg:col-span-3 md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.webp",
    spareImg: "/grid.webp",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-2 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "EALPR — License Plate Recognition AI",
    des: "An Egyptian Automatic License Plate Recognition web app powered by computer vision and deep learning.",
    img: "/pp6.webp",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg", "/gsap.webp"],
    link: "https://smart-parking-system-bay-xi.vercel.app/",
  },
  {
    id: 2,
    title: "CarDD — AI Vehicle Damage Detection",
    des: "An AI-powered web application that detects and classifies vehicle damage from uploaded images.",
    img: "/pp5.webp",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg", "/gsap.webp"],
    link: "https://cardd-ai.vercel.app/",
  },
  {
    id: 3,
    title: "Gaming Clips Platform",
    des: "A responsive gaming highlights platform built for a client with smooth playback and modern UI.",
    img: "/pp1.webp",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/fm.svg"],
    link: "https://peteremad2.github.io/clips-project/",
  },
  {
    id: 4,
    title: "Movie Discovery Web App",
    des: "An interactive movie browsing application with real-time search, filtering, and a personal watchlist.",
    img: "/pp2.webp",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/stream.svg", "/c.svg"],
    link: "https://peteremad2.github.io/movie-project/",
  },
  {
    id: 5,
    title: "Flappy Bird V2 — Web Arcade Game",
    des: "A custom web arcade twist on Flappy Bird featuring shooting mechanics and smooth browser gameplay.",
    img: "/pp3.webp",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/c.svg"],
    link: "https://peteremad2.github.io/Flappy-bird-V-2.7.1-web/",
  },
  {
    id: 6,
    title: "Interactive Frontend Showcase",
    des: "A responsive frontend showcase focused on clean layout architecture, motion, and modern UI polish.",
    img: "/pp4.webp",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg", "/gsap.webp"],
    link: "https://peteremad2.github.io/Project-1-code/",
  },
];

export const testimonials = [
  {
    index: 1,
    quote:
      "Peter developed my gaming clips website and exceeded my expectations. He was professional, creative, and delivered a smooth, well-designed platform. I would definitely recommend him for web development projects.",
    name: "Bakr",
    title: "Client — Gaming Clips Platform",
  },
];

export const companies = [
  {
    id: 1,
    name: "cloudinary",
    img: "/cloud.svg",
    nameImg: "/cloudName.svg",
  },
  {
    id: 2,
    name: "appwrite",
    img: "/app.svg",
    nameImg: "/appName.svg",
  },
  {
    id: 3,
    name: "HOSTINGER",
    img: "/host.svg",
    nameImg: "/hostName.svg",
  },
  {
    id: 4,
    name: "stream",
    img: "/s.svg",
    nameImg: "/streamName.svg",
  },
  {
    id: 5,
    name: "docker.",
    img: "/dock.svg",
    nameImg: "/dockerName.svg",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "Freelance Frontend Developer",
    desc: "Designed and deployed responsive, animated web platforms for clients using Next.js, React, TypeScript, and Tailwind CSS.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "AI & ML Trainee — ERI & IEEE",
    desc: "Built machine learning, CNN, and Explainable AI (SHAP & LIME) models using Python, TensorFlow, and Scikit-learn.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Problem Solving Mentor — FEHU-CPC",
    desc: "Mentored engineering students at Helwan University in C++, data structures, and competitive programming algorithms.",
    className: "md:col-span-2",
    thumbnail: "/exp3.webp",
  },
  {
    id: 4,
    title: "Embedded & IoT Trainee — NTI & IEEE",
    desc: "Engineered embedded C hardware drivers (DIO, LCD, ADC) and MQTT-based cloud IoT architectures.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

export const socialMedia = [
  {
    id: 1,
    name: "GitHub",
    img: "/git.svg",
    link: "https://github.com/PeterEmad2",
  },
  {
    id: 2,
    name: "Codeforces",
    img: "/codeforces.svg",
    link: "https://codeforces.com/profile/_peter_salakan",
    invert: true,
  },
  {
    id: 3,
    name: "LinkedIn",
    img: "/link.svg",
    link: "https://www.linkedin.com/in/peter-emad-azmy/",
  },
];
