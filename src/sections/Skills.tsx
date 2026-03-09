import { FadeContent, AnimatedContent } from '@/components/animations';
import { 
  Cpu, 
  Code2, 
  Wrench, 
  Settings,
  PenTool,
  Database,
  BarChart3,
  Award,
  Building2,
  CalendarDays,
  ExternalLink
} from 'lucide-react';

const skillCategories = [
  {
    title: 'PLC & Automation',
    icon: Cpu,
    color: 'from-blue-500 to-cyan-500',
    skills: [
      'Mitsubishi PLC',
      'Omron PLC',
      'Siemens PLC',
      'Ladder Diagram',
      'HMI Programming',
      'Modbus Communication',
    ],
  },
  {
    title: 'Programming',
    icon: Code2,
    color: 'from-purple-500 to-pink-500',
    skills: [
      'HTML & CSS',
      'JavaScript',
      'Python',
      'R Programming',
      'PHP',
      'SQL',
    ],
  },
  {
    title: 'Maintenance',
    icon: Wrench,
    color: 'from-orange-500 to-red-500',
    skills: [
      'TPM (Total Productive Maintenance)',
      'Preventive Maintenance',
      'Troubleshooting',
      'Root Cause Analysis',
      'Welding Repair',
      'Hydraulic & Pneumatic',
    ],
  },
  {
    title: 'Data & Analytics',
    icon: BarChart3,
    color: 'from-green-500 to-emerald-500',
    skills: [
      'Microsoft Excel',
      'Pivot Tables',
      'Data Analysis',
      'Data Cleaning',
      'Grafana Labs',
      'Power BI',
    ],
  },
  {
    title: 'CAD & Design',
    icon: PenTool,
    color: 'from-amber-500 to-yellow-500',
    skills: [
      'SolidWorks 2D & 3D',
      'AutoCAD MEP',
      'Inventor 2D & 3D',
      'Technical Drawing',
      'Mechanical Design',
      'Electrical Schematics',
    ],
  },
  {
    title: 'Tools & Systems',
    icon: Settings,
    color: 'from-indigo-500 to-violet-500',
    skills: [
      'Google AppSheet',
      'MS Office Suite',
      'Inventory Systems',
      'PM Scheduling',
      'Version Control',
      'Project Management',
    ],
  },
];

const certifications = [
  {
    title: 'PLC Automation Engineer Bootcamp',
    issuer: 'Automation Community',
    issuedAt: 'Verified Certificate',
    credentialId: '24f9e1eced29adb4',
    credentialUrl: 'https://learn.automationcommunity.com/tutor-certificate/?cert_hash=24f9e1eced29adb4&regenerate=1',
  },
  {
    title: 'Data Science and Analitics with Python Bootcamp',
    issuer: 'Udemy',
    issuedAt: 'Verified Certificate',
    credentialId: 'UC-ede000eb-ed5c-4f97-9e5c-5f4bd1051940',
    credentialUrl: 'https://www.udemy.com/certificate/UC-ede000eb-ed5c-4f97-9e5c-5f4bd1051940/',
  },
  {
    title: 'Fullstack Web-Developement Bootcamp',
    issuer: 'Udemy',
    issuedAt: 'Verified Certificate',
    credentialId: 'UC-7b60b407-b7d5-46e1-a5cd-2636024dcd7a',
    credentialUrl: 'https://www.udemy.com/certificate/UC-7b60b407-b7d5-46e1-a5cd-2636024dcd7a/',
  },
];

export function Skills() {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-r from-amber-500/5 to-transparent" />

      <div className="container-custom mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <FadeContent delay={0.1}>
            <span className="text-amber-400 font-medium text-sm tracking-wider uppercase mb-4 block">
              Expertise
            </span>
          </FadeContent>
          
          <FadeContent delay={0.2}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Skills & <span className="gradient-text">Technologies</span>
            </h2>
          </FadeContent>
          
          <FadeContent delay={0.3}>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A diverse skill set spanning industrial automation, software development, 
              and engineering design, enabling end-to-end solution development.
            </p>
          </FadeContent>
        </div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <AnimatedContent
              key={category.title}
              delay={0.2 + index * 0.1}
              direction="up"
              distance={40}
            >
              <div className="group p-6 rounded-2xl glass card-hover h-full">
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-white group-hover:text-amber-400 transition-colors">
                    {category.title}
                  </h3>
                </div>

                {/* Skills list */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg text-sm bg-gray-800/50 text-gray-300 border border-gray-700/50 hover:border-amber-500/30 hover:text-amber-400 transition-all duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedContent>
          ))}
        </div>

        {/* Education section */}
        <FadeContent delay={0.8} className="mt-20">
          <div className="p-8 rounded-2xl glass">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">
              Education <span className="gradient-text">Background</span>
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              {/* University */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
                  <Database className="w-6 h-6 text-amber-400" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">
                    Universitas Terbuka
                  </h4>
                  <p className="text-amber-400 text-sm mb-2">
                    Sistem Informasi (IPK 3.47/4.00)
                  </p>
                  <p className="text-gray-500 text-sm">
                    Agustus 2023 – Sekarang
                  </p>
                  <p className="text-gray-400 text-sm mt-2">
                    Studying information systems development, data management, 
                    programming, database systems, and IT-based industrial solutions.
                  </p>
                </div>
              </div>

              {/* Vocational School */}
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                  <Settings className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-white mb-1">
                    SMKN 1 Karawang
                  </h4>
                  <p className="text-orange-400 text-sm mb-2">
                    Teknik Pemesinan (Rata-rata 86.8/100)
                  </p>
                  <p className="text-gray-500 text-sm">
                    Juni 2019 – Mei 2022
                  </p>
                  <p className="text-gray-400 text-sm mt-2">
                    Nominated as best student in Mechanical Engineering. 
                    Active in various school activities including organizing 
                    MABIT 2020 event.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeContent>

        {/* Licenses and certifications */}
        <div className="mt-12">
          <FadeContent delay={0.9}>
            <h3 className="text-2xl font-bold text-white mb-8 text-center">
              Licenses & <span className="gradient-text">Certifications</span>
            </h3>
          </FadeContent>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <AnimatedContent
                key={cert.title + index}
                delay={1 + index * 0.1}
                direction="up"
                distance={40}
              >
                <div className="group p-6 rounded-2xl glass card-hover h-full">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-4 group-hover:bg-amber-500/20 transition-colors">
                    <Award className="w-6 h-6 text-amber-400" />
                  </div>

                  <h4 className="text-lg font-semibold text-white mb-3 group-hover:text-amber-400 transition-colors">
                    {cert.title}
                  </h4>

                  <div className="space-y-2 text-sm">
                    <p className="flex items-center gap-2 text-gray-400">
                      <Building2 className="w-4 h-4 text-amber-500/80" />
                      {cert.issuer}
                    </p>
                    <p className="flex items-center gap-2 text-gray-400">
                      <CalendarDays className="w-4 h-4 text-amber-500/80" />
                      {cert.issuedAt}
                    </p>
                    <p className="text-gray-500 text-xs pt-2 border-t border-gray-700/60">
                      ID: {cert.credentialId}
                    </p>
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-amber-400 hover:text-amber-300 transition-colors pt-1"
                    >
                      View Certificate
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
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
