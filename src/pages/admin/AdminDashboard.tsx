import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Users,
  MessageSquare,
  Image,
  Bell,
  LogOut,
  LayoutDashboard,
  Trash2,
  Eye,
  GraduationCap
} from 'lucide-react';
import { toast } from 'sonner';

// Mock data for demonstration
const mockAdmissions = [
  { id: 1, name: 'Ahmad Khan', fatherName: 'Muhammad Khan', class: '5', phone: '+92 300 1234567', date: '2025-03-01' },
  { id: 2, name: 'Fatima Ali', fatherName: 'Ali Hussain', class: '3', phone: '+92 310 7654321', date: '2025-03-02' },
  { id: 3, name: 'Imran Shah', fatherName: 'Shahid Afridi', class: '8', phone: '+92 333 9876543', date: '2025-03-03' },
];

const mockMessages = [
  { id: 1, name: 'Sarah Ahmed', email: 'sarah@email.com', message: 'I would like to know more about the admission process.', date: '2025-03-01' },
  { id: 2, name: 'Kamran Ali', email: 'kamran@email.com', message: 'When does the new academic year start?', date: '2025-03-02' },
];

const mockAnnouncements = [
  { id: 1, title: 'Admissions Open for 2025-26', category: 'Admission', date: '2025-03-01', isNew: true },
  { id: 2, title: 'Annual Sports Day 2025', category: 'Event', date: '2025-03-15', isNew: true },
  { id: 3, title: 'Parent-Teacher Meeting', category: 'Meeting', date: '2025-03-20', isNew: false },
];

const mockGallery = [
  { id: 1, title: 'School Building', category: 'campus', src: '/images/school-building.jpg' },
  { id: 2, title: 'Classroom', category: 'classrooms', src: '/images/classroom.jpg' },
  { id: 3, title: 'Sports Day', category: 'sports', src: '/images/sports.jpg' },
];

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    // Check if admin is logged in
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    toast.success('Logged out successfully');
    navigate('/admin/login');
  };

  const handleDelete = (type: string, _id: number) => {
    toast.success(`${type} deleted successfully`);
  };

  const stats = [
    { title: 'Total Admissions', value: mockAdmissions.length, icon: Users, color: 'bg-blue-500' },
    { title: 'New Messages', value: mockMessages.length, icon: MessageSquare, color: 'bg-green-500' },
    { title: 'Gallery Images', value: mockGallery.length, icon: Image, color: 'bg-purple-500' },
    { title: 'Announcements', value: mockAnnouncements.length, icon: Bell, color: 'bg-orange-500' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-poppins font-bold text-lg">Eden School</h1>
                <p className="text-xs text-muted-foreground">Admin Dashboard</p>
              </div>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout} className="text-red-500 hover:text-red-600 hover:bg-red-50">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid grid-cols-5 mb-8">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="admissions" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Admissions</span>
            </TabsTrigger>
            <TabsTrigger value="messages" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              <span className="hidden sm:inline">Messages</span>
            </TabsTrigger>
            <TabsTrigger value="gallery" className="flex items-center gap-2">
              <Image className="w-4 h-4" />
              <span className="hidden sm:inline">Gallery</span>
            </TabsTrigger>
            <TabsTrigger value="announcements" className="flex items-center gap-2">
              <Bell className="w-4 h-4" />
              <span className="hidden sm:inline">Announcements</span>
            </TabsTrigger>
          </TabsList>

          {/* Dashboard Tab */}
          <TabsContent value="dashboard">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-poppins text-2xl font-bold mb-6">Dashboard Overview</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <Card className="border-0 shadow-card">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-muted-foreground text-sm">{stat.title}</p>
                            <p className="text-3xl font-bold mt-1">{stat.value}</p>
                          </div>
                          <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                            <stat.icon className="w-6 h-6 text-white" />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Recent Activity */}
              <div className="mt-8">
                <h3 className="font-poppins text-lg font-semibold mb-4">Recent Activity</h3>
                <Card className="border-0 shadow-card">
                  <CardContent className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          <Users className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">New Admission Application</p>
                          <p className="text-sm text-muted-foreground">Ahmad Khan applied for Grade 5</p>
                        </div>
                        <span className="text-sm text-muted-foreground">2 hours ago</span>
                      </div>
                      <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <MessageSquare className="w-5 h-5 text-green-600" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">New Message</p>
                          <p className="text-sm text-muted-foreground">Sarah Ahmed sent a contact message</p>
                        </div>
                        <span className="text-sm text-muted-foreground">5 hours ago</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </TabsContent>

          {/* Admissions Tab */}
          <TabsContent value="admissions">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-poppins text-2xl font-bold">Admission Applications</h2>
                <Button variant="outline" size="sm">Export CSV</Button>
              </div>
              <Card className="border-0 shadow-card">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-slate-50">
                        <tr>
                          <th className="px-6 py-4 text-left text-sm font-semibold">Student Name</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold">Father Name</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold">Class</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold">Phone</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold">Date</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockAdmissions.map((admission) => (
                          <tr key={admission.id} className="border-t">
                            <td className="px-6 py-4">{admission.name}</td>
                            <td className="px-6 py-4">{admission.fatherName}</td>
                            <td className="px-6 py-4">Grade {admission.class}</td>
                            <td className="px-6 py-4">{admission.phone}</td>
                            <td className="px-6 py-4">{admission.date}</td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-8 w-8 text-red-500"
                                  onClick={() => handleDelete('Admission', admission.id)}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Messages Tab */}
          <TabsContent value="messages">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-poppins text-2xl font-bold mb-6">Contact Messages</h2>
              <div className="space-y-4">
                {mockMessages.map((message) => (
                  <Card key={message.id} className="border-0 shadow-card">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold">{message.name}</h3>
                            <span className="text-sm text-muted-foreground">{message.email}</span>
                          </div>
                          <p className="text-muted-foreground">{message.message}</p>
                          <span className="text-sm text-muted-foreground mt-2 block">{message.date}</span>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-red-500"
                          onClick={() => handleDelete('Message', message.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </TabsContent>

          {/* Gallery Tab */}
          <TabsContent value="gallery">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-poppins text-2xl font-bold">Gallery Management</h2>
                <Button>Upload New Image</Button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockGallery.map((image) => (
                  <Card key={image.id} className="border-0 shadow-card overflow-hidden">
                    <div className="relative h-48">
                      <img src={image.src} alt={image.title} className="w-full h-full object-cover" />
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">{image.title}</h3>
                          <span className="text-sm text-muted-foreground capitalize">{image.category}</span>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          className="text-red-500"
                          onClick={() => handleDelete('Image', image.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </TabsContent>

          {/* Announcements Tab */}
          <TabsContent value="announcements">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-poppins text-2xl font-bold">Announcements</h2>
                <Button>Add New Announcement</Button>
              </div>
              <div className="space-y-4">
                {mockAnnouncements.map((announcement) => (
                  <Card key={announcement.id} className="border-0 shadow-card">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold">{announcement.title}</h3>
                            {announcement.isNew && (
                              <Badge className="bg-secondary">New</Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="capitalize">{announcement.category}</span>
                            <span>|</span>
                            <span>{announcement.date}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="icon">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="text-red-500"
                            onClick={() => handleDelete('Announcement', announcement.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
