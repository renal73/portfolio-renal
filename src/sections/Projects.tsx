import {
  FadeContent,
  AnimatedContent,
  Magnet,
  GlareHover,
  LiveProjectThumbnail,
} from '@/components/animations';
import { ExternalLink, Github, Zap, Package, Smartphone } from 'lucide-react';

import project1_1 from '../../thumbnail_project/project1/1.png';
import project1_2 from '../../thumbnail_project/project1/2.jpeg';
import project1_3 from '../../thumbnail_project/project1/3.jpeg';
import project1_4 from '../../thumbnail_project/project1/4.jpeg';

import project2_1 from '../../thumbnail_project/project2/1.png';
import project2_2 from '../../thumbnail_project/project2/2.jpeg';

import project3_1 from '../../thumbnail_project/project3/1.png';
import project3_2 from '../../thumbnail_project/project3/2.jpg';
import project3_3 from '../../thumbnail_project/project3/3.jpg';
import project3_4 from '../../thumbnail_project/project3/4.jpg';

const projects = [
  {
    title: 'Sistem Monitoring Energi Listrik',
    subtitle: 'kWh Meter with Grafana Labs',
    description: 'A comprehensive energy monitoring system that tracks real-time electricity consumption across multiple panels using Modbus USB RS485 communication protocol.',
    icon: Zap,
    tags: ['Grafana Labs', 'Modbus', 'RS485', 'IoT', 'Data Visualization'],
    features: [
      'Real-time kWh consumption monitoring',
      'Grafana dashboard visualization',
      'Modbus USB RS485 integration',
      'Multi-panel monitoring capability',
      'Energy efficiency analysis',
    ],
    thumbnails: [project1_1, project1_2, project1_3, project1_4],
    detailsUrl: 'https://github.com/renal73/Monitoring_system',
    githubUrl: 'https://github.com/renal73/Monitoring_system',
    color: 'from-yellow-400 to-orange-500',
    bgGradient: 'from-yellow-500/10 to-orange-500/10',
  },
  {
    title: 'Web-Based Inventory System',
    subtitle: 'Spare Part Management',
    description: 'A comprehensive web application for managing spare parts inventory, tracking item movements, and maintaining accurate stock records for maintenance operations.',
    icon: Package,
    tags: ['Web Development', 'Database', 'Inventory', 'PHP', 'MySQL'],
    features: [
      'Real-time stock monitoring',
      'Structured in/out item recording',
      'Spare part categorization',
      'Usage history tracking',
      'Automated low stock alerts',
    ],
    thumbnails: [project2_1, project2_2],
    detailsUrl: 'https://github.com/renal73/inventory-management',
    githubUrl: 'https://github.com/renal73/inventory-management',
    color: 'from-blue-400 to-cyan-500',
    bgGradient: 'from-blue-500/10 to-cyan-500/10',
  },
  {
    title: 'Daily Activity Logger',
    subtitle: 'Android App with Google AppSheet',
    description: 'A mobile application for technicians to log daily maintenance activities, repairs, and work progress, replacing manual paper-based reporting systems.',
    icon: Smartphone,
    tags: ['Google AppSheet', 'Mobile App', 'Android', 'Automation'],
    features: [
      'Daily activity logging',
      'Maintenance report automation',
      'Technician performance tracking',
      'Photo documentation support',
      'Paperless reporting system',
    ],
    thumbnails: [project3_1, project3_2, project3_3, project3_4],
    detailsUrl: '#',
    githubUrl: '#',
    color: 'from-green-400 to-emerald-500',
    bgGradient: 'from-green-500/10 to-emerald-500/10',
  },
];

export function Projects() {
  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-amber-500/5 to-transparent" />

      <div className="container-custom mx-auto relative z-10">
        {/* Section header */}
        <div className="text-center mb-16">
          <FadeContent delay={0.1}>
            <span className="text-amber-400 font-medium text-sm tracking-wider uppercase mb-4 block">
              Featured Work
            </span>
          </FadeContent>
          
          <FadeContent delay={0.2}>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              My <span className="gradient-text">Projects</span>
            </h2>
          </FadeContent>
          
          <FadeContent delay={0.3}>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Innovative solutions developed to solve real-world industrial challenges, 
              combining hardware integration with modern software development.
            </p>
          </FadeContent>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 gap-8 max-w-4xl mx-auto">
          {projects.map((project, index) => (
            <AnimatedContent
              key={project.title}
              delay={0.2 + index * 0.15}
              direction="up"
              distance={60}
            >
              <Magnet strength={0.1} range={100}>
                <GlareHover className="h-full">
                  <div className="group h-full p-6 rounded-2xl glass card-hover flex flex-col">
                    <LiveProjectThumbnail images={project.thumbnails} title={project.title} />

                    {/* Icon */}
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <project.icon className="w-7 h-7 text-white" />
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-amber-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-amber-400 text-sm mb-4">{project.subtitle}</p>
                    <p className="text-gray-400 text-sm mb-6 flex-grow">
                      {project.description}
                    </p>

                    {/* Features */}
                    <div className="mb-6">
                      <p className="text-gray-500 text-xs uppercase tracking-wider mb-2">Key Features</p>
                      <ul className="space-y-1">
                        {project.features.slice(0, 3).map((feature, i) => (
                          <li key={i} className="flex items-center gap-2 text-gray-400 text-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-xs font-medium bg-gray-800 text-gray-400 border border-gray-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3">
                      <a
                        href={project.detailsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-amber-500/10 text-amber-400 text-sm font-medium hover:bg-amber-500/20 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        View Details
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </GlareHover>
              </Magnet>
            </AnimatedContent>
          ))}
        </div>

        {/* View all projects CTA */}
        <FadeContent delay={0.8} className="text-center mt-12">
          <Magnet strength={0.15} range={80}>
            <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-amber-500/30 text-amber-400 hover:bg-amber-500/10 transition-all duration-300">
              <Github className="w-5 h-5" />
              View All Projects on GitHub
            </button>
          </Magnet>
        </FadeContent>
      </div>
    </section>
  );
}
