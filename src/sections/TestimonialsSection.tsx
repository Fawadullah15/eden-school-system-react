import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Quote, ChevronLeft, ChevronRight, Star, MessageCircle } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Muhammad Ahmad',
    role: 'Parent of Grade 5 Student',
    content: 'Our child has grown academically and morally since joining Eden School. The teachers are dedicated and truly care about each student\'s progress. We couldn\'t be happier with our choice.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Fatima Khan',
    role: 'Parent of Grade 8 Student',
    content: 'The school provides an excellent balance of academic rigor and character development. My daughter has become more confident and responsible. Highly recommended!',
    rating: 5,
  },
  {
    id: 3,
    name: 'Imran Hussain',
    role: 'Parent of Grade 10 Student',
    content: 'Eden School has prepared my son exceptionally well for his board exams. The faculty\'s dedication and the modern facilities make it the best choice in the region.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Ayesha Malik',
    role: 'Parent of Grade 3 Student',
    content: 'The nurturing environment at Eden School has helped my child develop a love for learning. The teachers are patient and the facilities are excellent.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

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
            <MessageCircle className="w-4 h-4 text-primary" />
            <span className="text-primary text-sm font-medium">Testimonials</span>
          </div>
          <h2 className="font-poppins text-3xl lg:text-4xl font-bold text-foreground mb-4">
            What Parents
            <span className="text-primary"> Say About Us</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Hear from the parents of our students about their experiences 
            with Eden School System and the positive impact on their children.
          </p>
        </motion.div>

        {/* Testimonials Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Main Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="border-0 shadow-card">
                  <CardContent className="p-8 lg:p-12">
                    <div className="flex flex-col items-center text-center">
                      {/* Quote Icon */}
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                        <Quote className="w-8 h-8 text-primary" />
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-1 mb-6">
                        {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                        ))}
                      </div>

                      {/* Content */}
                      <p className="text-lg lg:text-xl text-foreground leading-relaxed mb-8 max-w-2xl">
                        "{testimonials[currentIndex].content}"
                      </p>

                      {/* Author */}
                      <div>
                        <h4 className="font-poppins font-semibold text-foreground">
                          {testimonials[currentIndex].name}
                        </h4>
                        <p className="text-muted-foreground text-sm">
                          {testimonials[currentIndex].role}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevTestimonial}
                className="rounded-full hover:bg-primary hover:text-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </Button>

              {/* Dots */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-primary w-8'
                        : 'bg-slate-300 hover:bg-slate-400'
                    }`}
                    aria-label={`Go to testimonial ${index + 1}`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextTestimonial}
                className="rounded-full hover:bg-primary hover:text-white transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
