import { motion } from 'framer-motion';
import { 
  Monitor, 
  FlaskConical, 
  BookOpen, 
  Trees, 
  Presentation, 
  Users,
  Sparkles
} from 'lucide-react';

const facilities = [
  {
    title: 'Computer Lab',
    description: 'Modern computers with latest software for digital learning',
    icon: Monitor,
    image: '/images/computer-lab.jpg',
  },
  {
    title: 'Science Lab',
    description: 'Well-equipped laboratories for physics, chemistry, and biology',
    icon: FlaskConical,
    image: '/images/science-lab.jpg',
  },
  {
    title: 'Library',
    description: 'Extensive collection of books and digital resources',
    icon: BookOpen,
    image: '/images/library.jpg',
  },
  {
    title: 'Playground',
    description: 'Spacious sports fields and playground equipment',
    icon: Trees,
    image: '/images/playground.jpg',
  },
  {
    title: 'Smart Classrooms',
    description: 'Technology-enabled classrooms with interactive boards',
    icon: Presentation,
    image: '/images/smart-classroom.jpg',
  },
  {
    title: 'Activity Hall',
    description: 'Multi-purpose hall for events and extracurricular activities',
    icon: Users,
    image: '/images/activity-hall.jpg',
  },
];

export default function FacilitiesSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-medium">Our Facilities</span>
          </div>
          <h2 className="font-poppins text-3xl lg:text-4xl font-bold text-foreground mb-4">
            World-Class
            <span className="text-primary"> Facilities</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We provide state-of-the-art facilities to ensure the best learning 
            environment for our students, from modern labs to spacious playgrounds.
          </p>
        </motion.div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl bg-slate-50 hover-lift">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent" />
                  
                  {/* Icon Badge */}
                  <div className="absolute top-4 left-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center">
                    <facility.icon className="w-6 h-6 text-primary" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-poppins text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {facility.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
