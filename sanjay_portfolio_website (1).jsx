import { useState, useEffect } from "react";
import {
  Plus, Github, Linkedin, Mail, Phone,
  GraduationCap, Award, X
} from "lucide-react";

export default function Portfolio() {
  const [time, setTime] = useState(new Date());
  const [showWelcome, setShowWelcome] = useState(false);
  const [visitorCount, setVisitorCount] = useState(0);

  const [certifications] = useState([
    { title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional", issuer: "Oracle", date: "Oct 2025" },
    { title: "Oracle APEX Cloud Developer Certified Professional", issuer: "Oracle University", date: "Oct 2025" },
    { title: "Introduction to Generative AI Studio", issuer: "Google Cloud", date: "Jul 2025" },
    { title: "Cybersecurity Training", issuer: "Skill India – Tech Mahindra", date: "Aug 2025" },
    { title: "Master Data Management for Beginners", issuer: "TCS", date: "Jan 2025" }
  ]);

  // Live date & time
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Visitor count (local)
  useEffect(() => {
    let count = Number(localStorage.getItem("visitorCount") || 0);
    count += 1;
    localStorage.setItem("visitorCount", count);
    setVisitorCount(count);
  }, []);

  // Welcome popup (one-time)
  useEffect(() => {
    const visited = localStorage.getItem("visited");
    if (!visited) {
      setShowWelcome(true);
      localStorage.setItem("visited", "true");
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 px-6 py-10">

      {/* WELCOME POPUP */}
      {showWelcome && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 max-w-md w-full relative shadow-lg">
            <button
              className="absolute top-3 right-3"
              onClick={() => setShowWelcome(false)}
            >
              <X />
            </button>
            <h2 className="text-xl font-bold mb-2">Welcome 👋</h2>
            <p>
              Thanks for visiting my portfolio. Feel free to explore my projects,
              experience, and certifications.
            </p>
          </div>
        </div>
      )}

      {/* HEADER BAR */}
      <div className="flex justify-between text-sm text-gray-600 mb-6">
        <span>{time.toLocaleDateString()} · {time.toLocaleTimeString()}</span>
        <span>Visitors: {visitorCount}</span>
      </div>

      {/* HERO */}
      <section className="text-center space-y-4">
        <div className="w-40 h-40 mx-auto rounded-full bg-gray-200 flex items-center justify-center">
          <Plus className="cursor-pointer" />
        </div>
        <h1 className="text-4xl font-bold">Sanjay Kumar</h1>
        <p className="text-lg">B.Tech IT Undergraduate | Data Analytics | AI</p>
        <div className="flex justify-center gap-6">
          <a href="https://github.com/sanjayreddy1" target="_blank"><Github /></a>
          <a href="https://www.linkedin.com/in/sanjay-kumar-89a79b32b" target="_blank"><Linkedin /></a>
          <a href="mailto:sanjaykumar4112006@gmail.com"><Mail /></a>
          <a href="tel:+916380756490"><Phone /></a>
        </div>
      </section>

      {/* ABOUT */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <GraduationCap />
          <h2 className="text-2xl font-semibold">About Me</h2>
          <Plus className="cursor-pointer" />
        </div>
        <div className="mt-4 max-w-4xl space-y-3 text-justify">
          <p>
            I am a Bachelor of Technology student in Information Technology at Saveetha School of Engineering (SIMATS), Chennai (2024–2028). I have a strong academic foundation combined with hands-on experience in data analytics, artificial intelligence, and software-oriented problem solving.
          </p>
          <p>
            My primary interests include data-driven system design, machine learning model development, and algorithmic optimization. I enjoy transforming raw datasets into meaningful insights and building applications that solve real-world problems efficiently.
          </p>
          <p>
            Alongside academics, I actively participate in virtual industry programs, competitive programming, and self-driven projects to strengthen my practical skills. My long-term goal is to become a high-impact software or data engineer in a product-based or research-driven organization.
          </p>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <Award />
          <h2 className="text-2xl font-semibold">Experience</h2>
          <Plus className="cursor-pointer" />
        </div>
        <div className="mt-4 max-w-4xl space-y-5">
          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold">Deloitte Australia – Data Analytics Job Simulation</h3>
            <p className="text-sm text-gray-600">Forage · September 2025</p>
            <ul className="list-disc ml-5 mt-2">
              <li>Performed exploratory data analysis and forensic data investigation tasks.</li>
              <li>Designed interactive dashboards using Tableau to visualize business trends.</li>
              <li>Applied Excel-based classification techniques to derive actionable insights.</li>
            </ul>
          </div>

          <div className="bg-white p-4 rounded-xl shadow">
            <h3 className="font-semibold">AWS APAC – Solutions Architecture Virtual Experience</h3>
            <p className="text-sm text-gray-600">Forage · September 2025</p>
            <ul className="list-disc ml-5 mt-2">
              <li>Designed a scalable web hosting architecture using AWS Elastic Beanstalk.</li>
              <li>Analyzed performance bottlenecks and proposed cost-efficient solutions.</li>
              <li>Explained cloud architecture decisions in client-friendly language.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* LEETCODE */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <Award />
          <h2 className="text-2xl font-semibold">LeetCode & Problem Solving</h2>
          <Plus className="cursor-pointer" />
        </div>
        <div className="mt-4 max-w-4xl bg-white p-4 rounded-xl shadow space-y-2">
          <p>
            I actively practice Data Structures and Algorithms on LeetCode to strengthen my problem-solving and coding efficiency.
          </p>
          <ul className="list-disc ml-5">
            <li>Regularly solve problems on arrays, strings, recursion, and basic dynamic programming.</li>
            <li>Focus on writing optimized and clean solutions using Python and C.</li>
            <li>Consistently improving logical thinking and time–space complexity analysis.</li>
          </ul>
          <p className="mt-2">
            🔗 Profile: <a href="https://leetcode.com" target="_blank" className="text-blue-600 underline">LeetCode (add your profile link)</a>
          </p>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="mt-14">
        <div className="flex items-center gap-2">
          <Award />
          <h2 className="text-2xl font-semibold">Certifications</h2>
          <Plus className="cursor-pointer" />
        </div>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((c, i) => (
            <div key={i} className="bg-white p-4 rounded-xl shadow">
              <h3 className="font-semibold">{c.title}</h3>
              <p className="text-sm">{c.issuer} · {c.date}</p>
              <div className="mt-2 h-32 bg-gray-100 flex items-center justify-center">
                Certificate Image
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
