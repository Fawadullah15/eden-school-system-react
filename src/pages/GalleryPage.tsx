import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { 
  Camera, 
  Building2, 
  BookOpen, 
  PartyPopper, 
  Trophy, 
  Users,
  X,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const categories = [
  { id: 'all', name: 'All', icon: Camera },
  { id: 'campus', name: 'Campus', icon: Building2 },
  { id: 'classrooms', name: 'Classrooms', icon: BookOpen },
  { id: 'events', name: 'Events', icon: PartyPopper },
  { id: 'sports', name: 'Sports', icon: Trophy },
  { id: 'students', name: 'Students', icon: Users },
];

const galleryImages = [
  { id: 1, src: '/images/school-building.jpg', title: 'School Building', category: 'campus' },
  { id: 2, src: '/images/classroom.jpg', title: 'Modern Classroom', category: 'classrooms' },
  { id: 3, src: '/images/computer-lab.jpg', title: 'Computer Lab', category: 'campus' },
  { id: 4, src: '/images/library.jpg', title: 'School Library', category: 'campus' },
  { id: 5, src: '/images/playground.jpg', title: 'Sports Ground', category: 'sports' },
  { id: 6, src: '/images/assembly.jpg', title: 'Morning Assembly', category: 'students' },
  { id: 7, src: '/images/sports.jpg', title: 'Sports Day', category: 'sports' },
  { id: 8, src: '/images/events.jpg', title: 'Annual Day Celebration', category: 'events' },
  { id: 9, src: '/images/science-lab.jpg', title: 'Science Laboratory', category: 'campus' },
  { id: 10, src: '/images/smart-classroom.jpg', title: 'Smart Classroom', category: 'classrooms' },
  { id: 11, src: '/images/activity-hall.jpg', title: 'Activity Hall', category: 'campus' },
  { id: 12, src: '/images/principal.jpg', title: 'Principal Office', category: 'campus' },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (image: typeof galleryImages[0], index: number) => {
    setSelectedImage(image);
    setCurrentIndex(index);
  };

  const nextImage = () => {
    const newIndex = (currentIndex + 1) % filteredImages.length;
    setCurrentIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
  };

  const prevImage = () => {
    const newIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    setCurrentIndex(newIndex);
    setSelectedImage(filteredImages[newIndex]);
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
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
              <Camera className="w-4 h-4 text-primary" />
              <span className="text-primary text-sm font-medium">Gallery</span>
            </div>
            <h1 className="font-poppins text-4xl lg:text-5xl font-bold text-foreground mb-4">
              School
              <span className="text-primary"> Gallery</span>
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Explore our campus, facilities, events, and student life through our photo gallery
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full ${
                  activeCategory === category.id 
                    ? 'bg-primary hover:bg-primary/90' 
                    : 'border-slate-200 hover:border-primary hover:text-primary'
                }`}
              >
                <category.icon className="w-4 h-4 mr-2" />
                {category.name}
              </Button>
            ))}
          </motion.div>

          {/* Masonry Grid */}
          <motion.div 
            layout
            className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          >
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="break-inside-avoid group cursor-pointer"
                  onClick={() => openLightbox(image, index)}
                >
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      src={image.src}
                      alt={image.title}
                      className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-white font-medium">{image.title}</p>
                      <p className="text-slate-300 text-sm capitalize">{image.category}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-5xl w-full p-0 bg-slate-900 border-0 overflow-hidden">
          <div className="relative">
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10 text-white hover:bg-white/20"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </Button>

            {/* Image */}
            {selectedImage && (
              <div className="relative">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="w-full max-h-[70vh] object-contain"
                />
                
                {/* Navigation */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                  onClick={(e) => {
                    e.stopPropagation();
                    prevImage();
                  }}
                >
                  <ChevronLeft className="w-8 h-8" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:bg-white/20"
                  onClick={(e) => {
                    e.stopPropagation();
                    nextImage();
                  }}
                >
                  <ChevronRight className="w-8 h-8" />
                </Button>
              </div>
            )}

            {/* Caption */}
            <div className="p-4 bg-slate-900 text-white">
              <p className="font-medium">{selectedImage?.title}</p>
              <p className="text-slate-400 text-sm capitalize">{selectedImage?.category}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </motion.main>
  );
}
