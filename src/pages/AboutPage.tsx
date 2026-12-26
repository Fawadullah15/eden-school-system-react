import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Target, 
  Eye, 
  Heart,
  Award, 
  Users, 
  ArrowRight,
  Quote,
  GraduationCap
} from 'lucide-react';

const values = [
  {
    title: 'Excellence',
    description: 'Striving for the highest standards in education and character',
    icon: Award,
  },
  {
    title: 'Integrity',
    description: 'Building honest and ethical individuals',
    icon: Heart,
  },
  {
    title: 'Innovation',
    description: 'Embracing modern teaching methods and technology',
    icon: Target,
  },
  {
    title: 'Inclusivity',
    description: 'Providing equal opportunities for all students',
    icon: Users,
  },
];

const stats = [
  { value: '15+', label: 'Years of Excellence' },
  { value: '200+', label: 'Students Enrolled' },
  { value: '30+', label: 'Expert Teachers' },
  { value: '100%', label: 'Board Exam Success' },
];

export default function AboutPage() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="pt-24"
    >
      {/* Page Header */}
      <section className="bg-slate-50 py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
              <GraduationCap className="w-4 h-4 text-primary" />
              <span className="text-primary text-sm font-medium">About Us</span>
            </div>
            <h1 className="font-poppins text-4xl lg:text-5xl font-bold text-foreground mb-4">
              About Eden School
              <span className="text-primary"> System</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Learn about our journey, mission, and commitment to providing 
              quality education in Hathian, Mardan.
            </p>
          </motion.div>
        </div>
      </section>

      {/* School History */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                <img
                  src="/images/school-building.jpg"
                  alt="Eden School Building"
                  className="rounded-2xl shadow-card w-full h-[400px] object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-primary text-white rounded-xl p-6">
                  <p className="text-3xl font-bold">Since</p>
                  <p className="text-4xl font-bold">2010</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-poppins text-3xl font-bold text-foreground mb-4">
                Our History &
                <span className="text-primary"> Journey</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Eden School System was established in 2010 with a vision to provide 
                quality education to the children of Hathian and surrounding areas in 
                Mardan, Khyber Pakhtunkhwa. What started as a small institution with 
                just 50 students has now grown into one of the most respected schools 
                in the region.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Over the past 15 years, we have consistently focused on academic excellence 
                while also emphasizing character building and moral values. Our commitment 
                to developing balanced personalities has helped thousands of students achieve 
                their dreams and become successful individuals.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, Eden School System stands as a beacon of educational excellence, 
                with modern facilities, experienced faculty, and a comprehensive curriculum 
                that prepares students for the challenges of the modern world.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="h-full border-0 shadow-card">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                    <Target className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="font-poppins text-2xl font-bold text-foreground mb-4">
                    Our Mission
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To provide strong educational foundations and character building 
                    that empowers students to become responsible, ethical, and successful 
                    members of society. We are committed to nurturing each child's unique 
                    potential through quality education, moral guidance, and a supportive 
                    learning environment.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="h-full border-0 shadow-card">
                <CardContent className="p-8">
                  <div className="w-14 h-14 bg-secondary/10 rounded-xl flex items-center justify-center mb-6">
                    <Eye className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="font-poppins text-2xl font-bold text-foreground mb-4">
                    Our Vision
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To be the leading educational institution in the region, recognized 
                    for producing well-rounded individuals who excel academically, uphold 
                    strong moral values, and contribute positively to their communities. 
                    We envision a future where every Eden School graduate is a confident, 
                    compassionate, and capable leader.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="font-poppins text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Our Core
              <span className="text-primary"> Values</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              These principles guide everything we do at Eden School System
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-0 shadow-card hover-lift text-center">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <value.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-poppins text-lg font-semibold text-foreground mb-2">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <p className="text-4xl lg:text-5xl font-bold text-white mb-2">
                  {stat.value}
                </p>
                <p className="text-primary-foreground/80 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Principal Message */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-2 lg:order-1"
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
                <Quote className="w-4 h-4 text-primary" />
                <span className="text-primary text-sm font-medium">Principal Message</span>
              </div>

              <h2 className="font-poppins text-3xl font-bold text-foreground mb-4">
                Message from the
                <span className="text-primary"> Principal</span>
              </h2>

              <blockquote className="text-muted-foreground leading-relaxed mb-6 text-lg italic">
                "Welcome to Eden School System, where we believe that every child has the 
                potential to achieve greatness. Our dedicated team of educators works 
                tirelessly to create a nurturing environment that fosters academic excellence, 
                character development, and personal growth."
              </blockquote>

              <p className="text-muted-foreground leading-relaxed mb-6">
                At Eden School, we are committed to providing a holistic education that 
                prepares our students not just for exams, but for life. We emphasize the 
                importance of discipline, respect, and integrity alongside academic achievement.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-8">
                I invite you to visit our campus and experience the warm, welcoming atmosphere 
                that makes Eden School System a special place for learning and growth.
              </p>

              <div>
                <p className="font-poppins font-semibold text-foreground">Prof. Ahmad Khan</p>
                <p className="text-muted-foreground text-sm">Principal, Eden School System</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="order-1 lg:order-2"
            >
              <div className="relative">
                <img
                  src="/images/principal.jpg"
                  alt="Principal"
                  className="rounded-2xl shadow-card w-full h-[500px] object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent rounded-2xl" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-primary rounded-3xl p-8 lg:p-12 text-center"
          >
            <h2 className="font-poppins text-3xl lg:text-4xl font-bold text-white mb-4">
              Join the Eden School Family
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
              Give your child the gift of quality education. Admissions are now open 
              for the academic year 2025-26.
            </p>
            <Button
              size="lg"
              className="bg-white text-primary hover:bg-white/90"
              asChild
            >
              <Link to="/admissions">
                Apply for Admission
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </motion.main>
  );
}
