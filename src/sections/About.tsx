import { FadeContent, AnimatedContent } from "@/components/animations";
import { Code2, Cpu, Wrench, Zap } from "lucide-react";

const highlights = [
  {
    icon: Wrench,
    title: "Maintenance Expert",
    description:
      "3+ years handling industrial machinery, press machines, welding, and assembling systems.",
  },
  {
    icon: Cpu,
    title: "PLC Programming",
    description:
      "Proficient in Mitsubishi, Omron, and Siemens PLC systems with HMI integration.",
  },
  {
    icon: Code2,
    title: "Software Development",
    description:
      "Building web-based systems and applications to enhance operational efficiency.",
  },
  {
    icon: Zap,
    title: "Energy Monitoring",
    description:
      "Developed real-time kWh monitoring systems with Grafana visualization.",
  },
];

export function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-amber-500/5 to-transparent" />

      <div className="container-custom mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column - Content */}
          <div>
            <FadeContent delay={0.1}>
              <span className="text-amber-400 font-medium text-sm tracking-wider uppercase mb-4 block">
                About Me
              </span>
            </FadeContent>

            <FadeContent delay={0.2}>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 line-decoration">
                Bridging <span className="gradient-text">Engineering</span> &{" "}
                <span className="gradient-text">Technology</span>
              </h2>
            </FadeContent>

            <FadeContent delay={0.3}>
              <p className="text-gray-400 text-lg mb-6 leading-relaxed">
                I am a graduate of SMK Negeri 1 Karawang majoring in Mechanical
                Engineering, currently pursuing a degree in Information Systems
                at Universitas Terbuka (GPA 3.47/4.00). My unique background
                combines hands-on industrial experience with modern software
                development skills.
              </p>
            </FadeContent>

            <FadeContent delay={0.4}>
              <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                With experience at leading automotive companies like Yamaha and
                Toyota, I have developed a strong track record in improving
                operational efficiency through innovative solutions. I
                specialize in creating systems that bridge the gap between
                traditional manufacturing and digital transformation.
              </p>
            </FadeContent>

            {/* Stats */}
            <FadeContent delay={0.5}>
              <div className="grid grid-cols-3 gap-6">
                {[
                  { value: "3+", label: "Years Experience" },
                  { value: "4", label: "Companies" },
                  { value: "80%", label: "Efficiency Gain" },
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl md:text-4xl font-bold gradient-text mb-1">
                      {stat.value}
                    </div>
                    <div className="text-gray-500 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </FadeContent>
          </div>

          {/* Right column - Highlights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => (
              <AnimatedContent
                key={item.title}
                delay={0.2 + index * 0.1}
                direction={index % 2 === 0 ? "left" : "right"}
              >
                <div className="group p-6 rounded-2xl glass card-hover h-full">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4 group-hover:bg-amber-500/20 transition-colors">
                    <item.icon className="w-6 h-6 text-amber-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </AnimatedContent>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
