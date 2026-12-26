import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BookOpen, GraduationCap, School, ArrowRight, Star } from 'lucide-react';

const programs = [
  {
    title: 'Primary School',
    grades: 'Grades 1-5',
    description: 'Building strong foundations in literacy, numeracy, and character development through interactive learning experiences.',
    icon: BookOpen,
    color: 'bg-blue-500',
    features: ['Basic Education', 'Character Building', 'Interactive Learning'],
  },
  {
    title: 'Middle School',
    grades: 'Grades 6-8',
    description: 'Fostering critical thinking and skill growth with a comprehensive curriculum and disciplined approach.',
    icon: School,
    color: 'bg-secondary',
    features: ['Skill Development', 'Discipline', 'Practical Learning'],
  },
  {
    title: 'Secondary School',
    grades: 'Grades 9-10',
    description: 'Preparing students for board exams with advanced subjects and comprehensive preparation strategies.',
    icon: GraduationCap,
    color: 'bg-primary',
    features: ['Exam Preparation', 'Advanced Subjects', 'Career Guidance'],
  },
];

export default function AcademicExcellenceSection() {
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
            <Star className="w-4 h-4 text-secondary" />
            <span className="text-secondary text-sm font-medium">Academic Programs</span>
          </div>
          <h2 className="font-poppins text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Academic Excellence at
            <span className="text-primary"> Every Level</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            We offer comprehensive educational programs designed to nurture students 
            at every stage of their academic journey, from primary to secondary education.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover-lift border-0 shadow-card overflow-hidden group">
                <CardContent className="p-0">
                  {/* Header */}
                  <div className={`${program.color} p-6 text-white`}>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                        <program.icon className="w-7 h-7 text-white" />
                      </div>
                      <span className="text-sm font-medium bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                        {program.grades}
                      </span>
                    </div>
                    <h3 className="font-poppins text-xl font-bold">{program.title}</h3>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {program.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2 mb-6">
                      {program.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-sm">
                          <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                          <span className="text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <Button
                      variant="ghost"
                      className="w-full justify-between text-primary hover:bg-primary/5 group/btn"
                      asChild
                    >
                      <Link to="/academics">
                        Learn More
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
            <Link to="/academics">
              View All Academic Programs
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
