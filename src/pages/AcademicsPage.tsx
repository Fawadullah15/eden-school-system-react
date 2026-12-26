import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { 
  BookOpen, 
  School, 
  GraduationCap, 
  Lightbulb, 
  Users, 
  ClipboardCheck,
  FileText,
  Calendar,
  TrendingUp,
  Award
} from 'lucide-react';

const programs = [
  {
    title: 'Primary Section',
    grades: 'Grades 1-5',
    description: 'Our primary program focuses on building strong foundations in core subjects while nurturing creativity and curiosity. We emphasize basic education, character building, and interactive learning experiences.',
    icon: BookOpen,
    color: 'bg-blue-500',
    subjects: ['English', 'Urdu', 'Mathematics', 'Science', 'Islamiat', 'Social Studies', 'Computer'],
    features: ['Interactive Learning', 'Character Education', 'Creative Activities', 'Physical Education'],
  },
  {
    title: 'Middle Section',
    grades: 'Grades 6-8',
    description: 'The middle school program is designed to foster critical thinking and independent learning. Students develop essential skills through practical work and increased academic rigor.',
    icon: School,
    color: 'bg-secondary',
    subjects: ['English', 'Urdu', 'Mathematics', 'Science', 'Islamiat', 'Pakistan Studies', 'Computer Science'],
    features: ['Skill Development', 'Practical Labs', 'Project-Based Learning', 'Discipline Training'],
  },
  {
    title: 'Secondary Section',
    grades: 'Grades 9-10',
    description: 'Our secondary program prepares students for board examinations with comprehensive subject coverage and exam-focused preparation strategies.',
    icon: GraduationCap,
    color: 'bg-primary',
    subjects: ['English', 'Urdu', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science'],
    features: ['Board Exam Preparation', 'Advanced Subjects', 'Career Guidance', 'Mock Exams'],
  },
];

const teachingMethods = [
  {
    title: 'Interactive Learning',
    description: 'Engaging students through discussions, group activities, and hands-on experiences',
    icon: Users,
  },
  {
    title: 'Practical Work',
    description: 'Laboratory experiments and real-world applications of theoretical concepts',
    icon: Lightbulb,
  },
  {
    title: 'Student Participation',
    description: 'Encouraging active involvement through presentations and projects',
    icon: TrendingUp,
  },
];

const evaluationMethods = [
  {
    title: 'Quizzes',
    description: 'Regular assessments to monitor understanding',
    icon: ClipboardCheck,
  },
  {
    title: 'Assignments',
    description: 'Homework and projects to reinforce learning',
    icon: FileText,
  },
  {
    title: 'Examinations',
    description: 'Periodic tests and final term exams',
    icon: Calendar,
  },
  {
    title: 'Performance Reports',
    description: 'Detailed progress reports for parents',
    icon: TrendingUp,
  },
];

export default function AcademicsPage() {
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
              <BookOpen className="w-4 h-4 text-primary" />
              <span className="text-primary text-sm font-medium">Academics</span>
            </div>
            <h1 className="font-poppins text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Academic
              <span className="text-primary"> Programs</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Discover our comprehensive educational programs designed to nurture 
              students at every stage of their academic journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {programs.map((program) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <Card className="border-0 shadow-card overflow-hidden">
                  <CardContent className="p-0">
                    <div className="grid grid-cols-1 lg:grid-cols-3">
                      {/* Header */}
                      <div className={`${program.color} p-8 text-white lg:col-span-1`}>
                        <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                          <program.icon className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="font-poppins text-2xl font-bold mb-2">{program.title}</h3>
                        <span className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm">
                          {program.grades}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-8 lg:col-span-2">
                        <p className="text-muted-foreground leading-relaxed mb-6">
                          {program.description}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Subjects */}
                          <div>
                            <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                              <BookOpen className="w-4 h-4 text-primary" />
                              Core Subjects
                            </h4>
                            <div className="flex flex-wrap gap-2">
                              {program.subjects.map((subject) => (
                                <span
                                  key={subject}
                                  className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full"
                                >
                                  {subject}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Features */}
                          <div>
                            <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                              <Award className="w-4 h-4 text-secondary" />
                              Key Features
                            </h4>
                            <ul className="space-y-1">
                              {program.features.map((feature) => (
                                <li key={feature} className="text-sm text-muted-foreground flex items-center gap-2">
                                  <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Approach */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="font-poppins text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Our Teaching
              <span className="text-primary"> Approach</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              We employ modern teaching methodologies to ensure effective learning
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teachingMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-0 shadow-card text-center">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <method.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-poppins text-lg font-semibold text-foreground mb-2">
                      {method.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {method.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Evaluation */}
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
              Student
              <span className="text-primary"> Evaluation</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Comprehensive assessment methods to track and support student progress
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {evaluationMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full border-0 shadow-card hover-lift">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                      <method.icon className="w-6 h-6 text-secondary" />
                    </div>
                    <h3 className="font-poppins text-lg font-semibold text-foreground mb-2">
                      {method.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {method.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Calendar Note */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center text-white"
          >
            <Calendar className="w-12 h-12 mx-auto mb-4 opacity-80" />
            <h2 className="font-poppins text-2xl lg:text-3xl font-bold mb-4">
              Academic Year 2025-26
            </h2>
            <p className="text-primary-foreground/80 max-w-2xl mx-auto">
              Our academic year runs from April to March, with two terms and 
              regular assessments throughout the year. Admissions are now open 
              for all grades.
            </p>
          </motion.div>
        </div>
      </section>
    </motion.main>
  );
}
