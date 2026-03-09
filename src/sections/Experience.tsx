import { FadeContent, AnimatedContent } from "@/components/animations";
import { Briefcase, Calendar, MapPin, ChevronRight } from "lucide-react";

const experiences = [
  {
    company: "PT. ANVITA PHARMA INDONESIA",
    position: "Machinery Engineering",
    type: "Fulltime",
    location: "Karawang, Jawa Barat",
    period: "Januari 2025 – Sekarang",
    achievements: [
      "Troubleshooting production machines to minimize downtime",
      "PLC program improvements for Siemens, Mitsubishi, and Samkoon systems",
      "Developed kWh monitoring system with Grafana Labs visualization using Modbus USB RS485",
      "Built web-based inventory system for spare part management",
      "Created Android daily activity logging app using Google AppSheet",
    ],
    color: "from-amber-500 to-orange-500",
  },
  {
    company: "PT. YAMAHA MOTOR PARTS MANUFACTURING INDONESIA",
    position: "Teknisi Maintenance Mold Casting Wheel",
    type: "Kontrak – Fulltime",
    location: "Karawang, Jawa Barat",
    period: "Januari 2023 – Oktober 2024",
    achievements: [
      "Developed innovative maintenance management app, increasing productivity by 80%",
      "Troubleshooting and repairs on Mitsubishi and Omron PLC systems",
      "Developed PM scheduling system using MS Excel",
      "Achieved 95% on-time work order completion in shift operations",
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    company: "PT. TOYOTA MOTOR MANUFACTURING INDONESIA",
    position: "Assembly and QC Final Test",
    type: "Magang – Fulltime",
    location: "Karawang, Jawa Barat",
    period: "Mei 2022 – Januari 2023",
    achievements: [
      "Developed innovative poka-yoke system preventing horn installation errors",
      "Achieved 99.9% assembly accuracy and reduced production defects",
      "Participated in root cause analysis and corrective action implementation",
      "Executed vehicle component assembly according to SOP standards",
    ],
    color: "from-red-500 to-pink-500",
  },
  {
    company: "PT. YUSAMASU TECH INDONESIA",
    position: "Junior Engineering Plan Internship",
    type: "Praktik Kerja Lapang",
    location: "Cikarang, Jawa Barat",
    period: "April 2021 – September 2021",
    achievements: [
      "Developed hydraulic bracket improvement, reducing accident risk by 70%",
      "Participated in product design and development using CAD software",
    ],
    color: "from-green-500 to-emerald-500",
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="section-padding relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-1/2 left-0 w-1/4 h-1/2 bg-gradient-to-r from-amber-500/5 to-transparent" />

      <div className="container-custom mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <FadeContent delay={0.1}>
            <span className="text-amber-400 font-medium text-sm tracking-wider uppercase mb-4 block">
              Career Journey
            </span>
          </FadeContent>

          <FadeContent delay={0.2}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Work <span className="gradient-text">Experience</span>
            </h2>
          </FadeContent>

          <FadeContent delay={0.3}>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A progressive career path through leading manufacturing companies,
              combining technical expertise with innovative problem-solving.
            </p>
          </FadeContent>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-amber-500/50 via-amber-500/20 to-transparent hidden md:block" />

          {/* Experience cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <AnimatedContent
                key={exp.company}
                delay={0.2 + index * 0.15}
                direction={index % 2 === 0 ? "left" : "right"}
              >
                <div
                  className={`relative md:grid md:grid-cols-2 md:gap-8 ${
                    index % 2 === 0 ? "" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 -translate-x-1/2 rounded-full bg-amber-500 border-4 border-gray-900 hidden md:block" />

                  {/* Content */}
                  <div
                    className={`md:pl-8 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:col-start-2 md:pl-12"}`}
                  >
                    <div className="group p-6 rounded-2xl glass card-hover">
                      {/* Header */}
                      <div
                        className={`flex items-start gap-4 mb-4 ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                      >
                        <div
                          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${exp.color} flex items-center justify-center flex-shrink-0`}
                        >
                          <Briefcase className="w-6 h-6 text-white" />
                        </div>
                        <div className={index % 2 === 0 ? "md:text-right" : ""}>
                          <h3 className="text-lg font-semibold text-white group-hover:text-amber-400 transition-colors">
                            {exp.position}
                          </h3>
                          <p className="text-amber-400 font-medium">
                            {exp.company}
                          </p>
                        </div>
                      </div>

                      {/* Meta info */}
                      <div
                        className={`flex flex-wrap gap-4 mb-4 text-sm text-gray-500 ${index % 2 === 0 ? "md:justify-end" : ""}`}
                      >
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </span>
                      </div>

                      {/* Achievements */}
                      <ul
                        className={`space-y-2 ${index % 2 === 0 ? "md:text-right" : ""}`}
                      >
                        {exp.achievements.map((achievement, i) => (
                          <li
                            key={i}
                            className={`flex items-start gap-2 text-gray-400 text-sm ${index % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                          >
                            <ChevronRight className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
