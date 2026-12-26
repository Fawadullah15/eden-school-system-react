import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Bell, ArrowRight, Megaphone } from 'lucide-react';

const announcements = [
  {
    id: 1,
    title: 'Admissions Open for 2025-26',
    date: 'March 1, 2025',
    description: 'Applications are now being accepted for all grades. Limited seats available. Apply early to secure your child\'s admission.',
    category: 'Admission',
    isNew: true,
  },
  {
    id: 2,
    title: 'Annual Sports Day 2025',
    date: 'March 15, 2025',
    description: 'Join us for our annual sports day featuring athletic competitions, team sports, and award ceremonies.',
    category: 'Event',
    isNew: true,
  },
  {
    id: 3,
    title: 'Parent-Teacher Meeting',
    date: 'March 20, 2025',
    description: 'Scheduled meeting to discuss student progress and academic performance. All parents are encouraged to attend.',
    category: 'Meeting',
    isNew: false,
  },
];

export default function AnnouncementsSection() {
  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-4 py-2 mb-4">
              <Bell className="w-4 h-4 text-primary" />
              <span className="text-primary text-sm font-medium">Latest Updates</span>
            </div>
            <h2 className="font-poppins text-3xl lg:text-4xl font-bold text-foreground">
              Announcements &
              <span className="text-primary"> News</span>
            </h2>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white w-fit" asChild>
            <Link to="/announcements">
              View All
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </Button>
        </motion.div>

        {/* Announcements Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {announcements.map((announcement, index) => (
            <motion.div
              key={announcement.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover-lift border-0 shadow-card group">
                <CardContent className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <Badge 
                      variant={announcement.isNew ? 'default' : 'secondary'}
                      className={announcement.isNew ? 'bg-secondary' : ''}
                    >
                      {announcement.isNew && <Megaphone className="w-3 h-3 mr-1" />}
                      {announcement.category}
                    </Badge>
                    {announcement.isNew && (
                      <span className="text-xs text-secondary font-medium">NEW</span>
                    )}
                  </div>

                  {/* Date */}
                  <div className="flex items-center gap-2 text-muted-foreground text-sm mb-3">
                    <Calendar className="w-4 h-4" />
                    <span>{announcement.date}</span>
                  </div>

                  {/* Content */}
                  <h3 className="font-poppins text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {announcement.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {announcement.description}
                  </p>

                  {/* Read More */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-primary hover:bg-primary/5 p-0 h-auto"
                  >
                    Read More
                    <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
