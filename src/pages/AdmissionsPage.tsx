import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  CheckCircle, 
  FileText, 
  Calendar, 
  DollarSign, 
  Send,
  GraduationCap,
  User,
  Phone,
  Mail,
  MapPin
} from 'lucide-react';
import { toast } from 'sonner';

const requirements = [
  'Birth Certificate (Original & Copy)',
  'Previous School Leaving Certificate',
  'Academic Records/Report Cards',
  'CNIC copies of Parents/Guardians',
  'Passport size photographs (4)',
  'Immunization Record',
];

const processSteps = [
  {
    step: '01',
    title: 'Submit Application',
    description: 'Fill out the online admission form or visit our campus',
  },
  {
    step: '02',
    title: 'Document Verification',
    description: 'Submit required documents for verification',
  },
  {
    step: '03',
    title: 'Entrance Test',
    description: 'Student appears for placement assessment',
  },
  {
    step: '04',
    title: 'Interview',
    description: 'Parent and student interview with administration',
  },
  {
    step: '05',
    title: 'Admission Confirmation',
    description: 'Fee payment and enrollment completion',
  },
];

const feeStructure = [
  { grade: 'Grade 1-5', admission: '5,000', monthly: '3,500', annual: '38,500' },
  { grade: 'Grade 6-8', admission: '6,000', monthly: '4,000', annual: '44,000' },
  { grade: 'Grade 9-10', admission: '7,000', monthly: '4,500', annual: '49,500' },
];

export default function AdmissionsPage() {
  const [formData, setFormData] = useState({
    studentName: '',
    fatherName: '',
    classApplying: '',
    phone: '',
    email: '',
    address: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    toast.success('Application submitted successfully! We will contact you soon.');
    setFormData({
      studentName: '',
      fatherName: '',
      classApplying: '',
      phone: '',
      email: '',
      address: '',
    });
    setIsSubmitting(false);
  };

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
            <div className="inline-flex items-center gap-2 bg-secondary/10 rounded-full px-4 py-2 mb-4">
              <GraduationCap className="w-4 h-4 text-secondary" />
              <span className="text-secondary text-sm font-medium">Admissions Open</span>
            </div>
            <h1 className="font-poppins text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Apply for
              <span className="text-primary"> Admission</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Join Eden School System and give your child the gift of quality education. 
              Admissions are now open for the academic year 2025-26.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Requirements */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
                <FileText className="w-4 h-4 text-primary" />
                <span className="text-primary text-sm font-medium">Requirements</span>
              </div>
              <h2 className="font-poppins text-3xl font-bold text-foreground mb-4">
                Admission
                <span className="text-primary"> Requirements</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Please ensure you have the following documents ready before 
                submitting your application:
              </p>

              <ul className="space-y-3">
                {requirements.map((req, index) => (
                  <motion.li
                    key={req}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg"
                  >
                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span className="text-foreground">{req}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Process */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 bg-secondary/10 rounded-full px-4 py-2 mb-4">
                <Calendar className="w-4 h-4 text-secondary" />
                <span className="text-secondary text-sm font-medium">Process</span>
              </div>
              <h2 className="font-poppins text-3xl font-bold text-foreground mb-4">
                Admission
                <span className="text-primary"> Process</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Follow these simple steps to complete your child's admission:
              </p>

              <div className="space-y-4">
                {processSteps.map((step, index) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center flex-shrink-0 font-bold">
                      {step.step}
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{step.title}</h4>
                      <p className="text-muted-foreground text-sm">{step.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fee Structure */}
      <section className="py-20 lg:py-28 bg-slate-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
              <DollarSign className="w-4 h-4 text-primary" />
              <span className="text-primary text-sm font-medium">Fees</span>
            </div>
            <h2 className="font-poppins text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Fee
              <span className="text-primary"> Structure</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Transparent and affordable fee structure for quality education
            </p>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <Card className="border-0 shadow-card overflow-hidden">
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-primary text-white">
                      <tr>
                        <th className="px-6 py-4 text-left font-semibold">Grade</th>
                        <th className="px-6 py-4 text-center font-semibold">Admission Fee</th>
                        <th className="px-6 py-4 text-center font-semibold">Monthly Fee</th>
                        <th className="px-6 py-4 text-center font-semibold">Annual Fee</th>
                      </tr>
                    </thead>
                    <tbody>
                      {feeStructure.map((fee, index) => (
                        <tr key={fee.grade} className={index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                          <td className="px-6 py-4 font-medium">{fee.grade}</td>
                          <td className="px-6 py-4 text-center">PKR {fee.admission}</td>
                          <td className="px-6 py-4 text-center">PKR {fee.monthly}</td>
                          <td className="px-6 py-4 text-center">PKR {fee.annual}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
            <p className="text-center text-muted-foreground text-sm mt-4">
              * Additional charges may apply for books, uniforms, and extracurricular activities
            </p>
          </div>
        </div>
      </section>

      {/* Admission Form */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-12"
            >
              <h2 className="font-poppins text-3xl font-bold text-foreground mb-4">
                Online Application
                <span className="text-primary"> Form</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Fill out the form below to start your child's admission process
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-0 shadow-card">
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="studentName" className="flex items-center gap-2">
                          <User className="w-4 h-4 text-primary" />
                          Student Name *
                        </Label>
                        <Input
                          id="studentName"
                          placeholder="Enter student's full name"
                          value={formData.studentName}
                          onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                          required
                          className="h-12"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="fatherName" className="flex items-center gap-2">
                          <User className="w-4 h-4 text-primary" />
                          Father's Name *
                        </Label>
                        <Input
                          id="fatherName"
                          placeholder="Enter father's name"
                          value={formData.fatherName}
                          onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                          required
                          className="h-12"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="classApplying" className="flex items-center gap-2">
                          <GraduationCap className="w-4 h-4 text-primary" />
                          Class Applying For *
                        </Label>
                        <Select
                          value={formData.classApplying}
                          onValueChange={(value) => setFormData({ ...formData, classApplying: value })}
                          required
                        >
                          <SelectTrigger className="h-12">
                            <SelectValue placeholder="Select class" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1">Grade 1</SelectItem>
                            <SelectItem value="2">Grade 2</SelectItem>
                            <SelectItem value="3">Grade 3</SelectItem>
                            <SelectItem value="4">Grade 4</SelectItem>
                            <SelectItem value="5">Grade 5</SelectItem>
                            <SelectItem value="6">Grade 6</SelectItem>
                            <SelectItem value="7">Grade 7</SelectItem>
                            <SelectItem value="8">Grade 8</SelectItem>
                            <SelectItem value="9">Grade 9</SelectItem>
                            <SelectItem value="10">Grade 10</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="phone" className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-primary" />
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="Enter phone number"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                          className="h-12"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email" className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-primary" />
                        Email Address
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter email address"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="h-12"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address" className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-primary" />
                        Address *
                      </Label>
                      <Textarea
                        id="address"
                        placeholder="Enter your complete address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        required
                        rows={3}
                        className="resize-none"
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full h-12 bg-primary hover:bg-primary/90"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5 mr-2" />
                          Submit Application
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.main>
  );
}
