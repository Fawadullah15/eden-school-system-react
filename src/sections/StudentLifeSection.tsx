import { motion } from 'framer-motion';
import { Heart, Users, Trophy, Music } from 'lucide-react';

const lifeCategories = [
  {
    title: 'Morning Assembly',
    description: 'Daily gatherings for announcements, prayers, and national anthem',
    image: '/images/assembly.jpg',
    icon: Users,
    size: 'large',
  },
  {
    title: 'Sports & Athletics',
    description: 'Physical education and competitive sports programs',
    image: '/images/sports.jpg',
    icon: Trophy,
    size: 'medium',
  },
  {
    title: 'Classroom Learning',
    description: 'Interactive and engaging educational experiences',
    image: '/images/classroom.jpg',
    icon: Heart,
    size: 'medium',
  },
  {
    title: 'School Events',
    description: 'Cultural celebrations and annual day festivities',
    image: '/images/events.jpg',
    icon: Music,
    size: 'large',
  },
];

export default function StudentLifeSection() {
  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-secondary/10 rounded-full px-4 py-2 mb-4">
            <Heart className="w-4 h-4 text-secondary" />
            <span className="text-secondary text-sm font-medium">Student Life</span>
          </div>
          <h2 className="font-poppins text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Life at
            <span className="text-primary"> Eden School</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Beyond academics, we offer a vibrant student life with diverse activities 
            that foster personal growth, teamwork, and cultural appreciation.
          </p>
        </motion.div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {lifeCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl ${
                category.size === 'large' ? 'md:row-span-1' : ''
              }`}
            >
              <div className="relative h-64 lg:h-80 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent transition-opacity duration-300" />
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-primary/90 backdrop-blur-sm rounded-lg flex items-center justify-center">
                        <category.icon className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="font-poppins text-xl font-bold text-white">
                        {category.title}
                      </h3>
                    </div>
                    <p className="text-slate-300 text-sm leading-relaxed max-w-md">
                      {category.description}
                    </p>
                  </motion.div>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary/50 rounded-2xl transition-colors duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
