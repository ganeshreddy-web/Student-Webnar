import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Plus,
  Calendar,
  Users,
  Video,
  FileText,
  TrendingUp,
  BarChart3
} from 'lucide-react';
import { WebinarList } from './WebinarList';
import { CreateWebinarDialog } from './CreateWebinarDialog';
import { RegistrationList } from './RegistrationList';
import { ResourceManager } from './ResourceManager';
import { mockWebinars, mockRegistrations } from '../../data/mockData';

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  const totalWebinars = mockWebinars.length;
  const totalRegistrations = mockRegistrations.length;
  const liveWebinars = mockWebinars.filter(w => w.status === 'live').length;
  const upcomingWebinars = mockWebinars.filter(w => w.status === 'upcoming').length;
  const avgAttendance = Math.round(
    (mockRegistrations.filter(r => r.attended).length / mockRegistrations.length) * 100
  );

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Admin Dashboard</h1>
            <p className="text-slate-600">Manage webinars, registrations, and resources</p>
          </div>
          <Button onClick={() => setIsCreateDialogOpen(true)} size="lg">
            <Plus className="w-4 h-4 mr-2" />
            Schedule Webinar
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Total Webinars</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-slate-900">{totalWebinars}</div>
                <Calendar className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Total Registrations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-slate-900">{totalRegistrations}</div>
                <Users className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Live Now</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-slate-900">{liveWebinars}</div>
                <Video className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Upcoming</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-slate-900">{upcomingWebinars}</div>
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Avg Attendance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-slate-900">{avgAttendance}%</div>
                <BarChart3 className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="webinars">Webinars</TabsTrigger>
            <TabsTrigger value="registrations">Registrations</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Latest registrations and webinar updates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockRegistrations.slice(0, 5).map(reg => {
                      const webinar = mockWebinars.find(w => w.id === reg.webinarId);
                      return (
                        <div key={reg.id} className="flex items-center justify-between py-3 border-b last:border-0">
                          <div>
                            <div className="font-medium">{reg.userName}</div>
                            <div className="text-sm text-slate-600">
                              Registered for {webinar?.title}
                            </div>
                          </div>
                          <div className="text-xs text-slate-500">
                            {new Date(reg.registeredAt).toLocaleDateString()}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Upcoming Schedule</CardTitle>
                  <CardDescription>Next webinars in the calendar</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {mockWebinars
                      .filter(w => w.status === 'upcoming')
                      .slice(0, 5)
                      .map(webinar => (
                        <div key={webinar.id} className="flex items-center gap-3 py-3 border-b last:border-0">
                          <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                            <img 
                              src={webinar.thumbnail} 
                              alt={webinar.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium truncate">{webinar.title}</div>
                            <div className="text-sm text-slate-600">
                              {new Date(webinar.date).toLocaleDateString()} • {webinar.time}
                            </div>
                          </div>
                          <div className="text-sm text-slate-600">
                            {webinar.registeredCount}/{webinar.maxAttendees}
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
                <CardDescription>Webinar engagement and attendance statistics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {Math.round(mockWebinars.reduce((acc, w) => acc + w.registeredCount, 0) / mockWebinars.length)}
                    </div>
                    <div className="text-sm text-slate-600">Avg Registrations per Webinar</div>
                  </div>
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      {avgAttendance}%
                    </div>
                    <div className="text-sm text-slate-600">Attendance Rate</div>
                  </div>
                  <div className="text-center p-4 bg-slate-50 rounded-lg">
                    <div className="text-3xl font-bold text-purple-600 mb-2">
                      {mockWebinars.filter(w => w.status === 'completed').length}
                    </div>
                    <div className="text-sm text-slate-600">Completed Webinars</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Webinars Tab */}
          <TabsContent value="webinars">
            <WebinarList />
          </TabsContent>

          {/* Registrations Tab */}
          <TabsContent value="registrations">
            <RegistrationList />
          </TabsContent>

          {/* Resources Tab */}
          <TabsContent value="resources">
            <ResourceManager />
          </TabsContent>
        </Tabs>
      </div>

      <CreateWebinarDialog 
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
      />
    </div>
  );
}
