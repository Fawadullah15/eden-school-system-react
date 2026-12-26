import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle, Target, Lightbulb } from 'lucide-react';

const features = [
  'Quality Education',
  'Character Building',
  'Modern Facilities',
  'Expert Faculty',
];

export default function AboutPreviewSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="rounded-2xl overflow-hidden shadow-card">
                <img
                  src="/images/classroom.jpg"
                  alt="Eden School Classroom"
                  className="w-full h-[400px] lg:h-[500px] object-cover"
                />
              </div>
              
              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-card p-4 lg:p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Target className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">15+</p>
                    <p className="text-sm text-muted-foreground">Years of Excellence</p>
                  </div>
                </div>
              </motion.div>

              {/* Decorative Element */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-secondary/10 rounded-full -z-10" />
              <div className="absolute -bottom-8 left-1/4 w-16 h-16 bg-primary/10 rounded-full -z-10" />
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Section Label */}
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
              <Lightbulb className="w-4 h-4 text-primary" />
              <span className="text-primary text-sm font-medium">About Our School</span>
            </div>

            <h2 className="font-poppins text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Building a Foundation for
              <span className="text-primary"> Lifelong Learning</span>
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Eden School System, Main Campus Hathian, has been a beacon of quality education 
              in the region for over 15 years. Located in Hathian, Mardan, Khyber Pakhtunkhwa, 
              we are committed to nurturing young minds and developing balanced personalities 
              through a holistic approach to education.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-8">
              Our institution combines academic excellence with character building, ensuring 
              that every student receives the knowledge, skills, and values needed to become 
              responsible citizens and future leaders of Pakistan.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
              <Link to="/about">
                Read More About Us
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
