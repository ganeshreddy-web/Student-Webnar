import { useState } from 'react';
import { Link } from 'react-router';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Calendar, 
  Clock, 
  Video,
  PlayCircle,
  Download,
  FileText,
  Presentation,
  TrendingUp,
  Award,
  BookOpen,
  Sparkles
} from 'lucide-react';
import { mockWebinars, mockRegistrations, currentUser } from '../../data/mockData';
import { useAuth } from '../../contexts/AuthContext';

export function UserDashboard() {
  const [activeTab, setActiveTab] = useState('upcoming');
  const { user } = useAuth();
  
  const myRegistrations = mockRegistrations.filter(r => r.userId === currentUser.id);
  const myWebinars = mockWebinars.filter(w => 
    myRegistrations.some(r => r.webinarId === w.id)
  );

  const upcomingWebinars = myWebinars.filter(w => w.status === 'upcoming');
  const liveWebinars = myWebinars.filter(w => w.status === 'live');
  const completedWebinars = myWebinars.filter(w => w.status === 'completed');
  const availableWebinars = mockWebinars.filter(w => 
    !myRegistrations.some(r => r.webinarId === w.id) && w.status === 'upcoming'
  );

  const getIcon = (type: string) => {
    switch (type) {
      case 'pdf':
      case 'document':
        return <FileText className="w-4 h-4" />;
      case 'slides':
        return <Presentation className="w-4 h-4" />;
      case 'video':
        return <PlayCircle className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Banner */}
        <div className="relative bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 mb-8 overflow-hidden">
          <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-yellow-300" />
              <span className="text-blue-100 text-sm">Welcome back!</span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Hello, {user?.name || currentUser.name}! 👋
            </h1>
            <p className="text-blue-100 mb-6 max-w-2xl">
              Continue your learning journey. You have {upcomingWebinars.length} upcoming webinar{upcomingWebinars.length !== 1 ? 's' : ''} and {completedWebinars.length} completed session{completedWebinars.length !== 1 ? 's' : ''}.
            </p>
            <div className="flex gap-3">
              <Button 
                variant="secondary" 
                onClick={() => setActiveTab('available')}
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                Browse New Webinars
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-none shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Registered</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-slate-900">{myRegistrations.length}</div>
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Completed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-slate-900">
                  {myRegistrations.filter(r => r.attended).length}
                </div>
                <Award className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Live Now</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-slate-900">{liveWebinars.length}</div>
                <Video className="w-8 h-8 text-red-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-lg">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-slate-600">Hours Learned</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="text-3xl font-bold text-slate-900">
                  {Math.round(completedWebinars.reduce((acc, w) => acc + w.duration, 0) / 60)}
                </div>
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Live Sessions Alert */}
        {liveWebinars.length > 0 && (
          <Card className="mb-8 border-red-200 bg-gradient-to-r from-red-50 to-orange-50 shadow-lg">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center relative">
                    <Video className="w-8 h-8 text-white" />
                    <span className="absolute -top-1 -right-1 flex h-4 w-4">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1 text-lg">
                      {liveWebinars.length} Session{liveWebinars.length > 1 ? 's' : ''} Live Now! 🔴
                    </h3>
                    <p className="text-sm text-slate-600">
                      {liveWebinars[0].title} is currently in progress
                    </p>
                  </div>
                </div>
                <Link to={`/live/${liveWebinars[0].id}`}>
                  <Button size="lg" className="bg-red-600 hover:bg-red-700">
                    <PlayCircle className="w-5 h-5 mr-2" />
                    Join Now
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
            <TabsTrigger value="upcoming">
              Upcoming ({upcomingWebinars.length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed ({completedWebinars.length})
            </TabsTrigger>
            <TabsTrigger value="available">
              Browse ({availableWebinars.length})
            </TabsTrigger>
          </TabsList>

          {/* Upcoming Webinars */}
          <TabsContent value="upcoming" className="space-y-6">
            {upcomingWebinars.length === 0 ? (
              <Card>
                <CardContent className="py-16 text-center">
                  <Calendar className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    No upcoming webinars
                  </h3>
                  <p className="text-slate-600 mb-4">
                    Browse available webinars and register for sessions
                  </p>
                  <Button onClick={() => setActiveTab('available')}>
                    Browse Webinars
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {upcomingWebinars.map(webinar => (
                  <Card key={webinar.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative">
                      <img 
                        src={webinar.thumbnail} 
                        alt={webinar.title}
                        className="w-full h-48 object-cover"
                      />
                      <Badge className="absolute top-3 right-3" variant="default">
                        Registered
                      </Badge>
                      <Badge className="absolute top-3 left-3" variant="secondary">
                        {webinar.category}
                      </Badge>
                    </div>
                    
                    <CardHeader>
                      <CardTitle className="line-clamp-1">{webinar.title}</CardTitle>
                      <CardDescription className="line-clamp-2">
                        {webinar.description}
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Calendar className="w-4 h-4" />
                        {new Date(webinar.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Clock className="w-4 h-4" />
                        {webinar.time} • {webinar.duration} min
                      </div>
                    </CardContent>
                    
                    <CardFooter>
                      <Link to={`/webinar/${webinar.id}`} className="w-full">
                        <Button className="w-full" variant="outline">
                          View Details
                        </Button>
                      </Link>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Completed Webinars */}
          <TabsContent value="completed" className="space-y-6">
            {completedWebinars.length === 0 ? (
              <Card>
                <CardContent className="py-16 text-center">
                  <Award className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    No completed webinars yet
                  </h3>
                  <p className="text-slate-600">
                    Attend webinars to access recordings and materials
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {completedWebinars.map(webinar => (
                  <Card key={webinar.id}>
                    <div className="md:flex">
                      <img 
                        src={webinar.thumbnail} 
                        alt={webinar.title}
                        className="w-full md:w-64 h-48 object-cover"
                      />
                      <div className="flex-1">
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div>
                              <CardTitle>{webinar.title}</CardTitle>
                              <CardDescription className="mt-2">
                                Completed on {new Date(webinar.date).toLocaleDateString('en-US', { 
                                  month: 'long', 
                                  day: 'numeric', 
                                  year: 'numeric' 
                                })}
                              </CardDescription>
                            </div>
                            <Badge variant="secondary">Completed</Badge>
                          </div>
                        </CardHeader>
                        
                        <CardContent>
                          <div className="flex items-center gap-2 mb-4">
                            <img 
                              src={webinar.instructorAvatar} 
                              alt={webinar.instructor}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                            <div className="text-sm">
                              <div className="font-medium">{webinar.instructor}</div>
                              <div className="text-slate-500">{webinar.instructorTitle}</div>
                            </div>
                          </div>

                          {webinar.materials && webinar.materials.length > 0 && (
                            <div className="space-y-2">
                              <div className="text-sm font-medium text-slate-700 mb-3">
                                Available Materials:
                              </div>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {webinar.materials.map(material => (
                                  <Button
                                    key={material.id}
                                    variant="outline"
                                    size="sm"
                                    className="justify-start"
                                  >
                                    {getIcon(material.type)}
                                    <span className="ml-2 truncate">{material.title}</span>
                                    <Download className="w-3 h-3 ml-auto" />
                                  </Button>
                                ))}
                              </div>
                            </div>
                          )}
                        </CardContent>
                        
                        <CardFooter className="gap-2">
                          {webinar.recordingUrl && (
                            <Button>
                              <PlayCircle className="w-4 h-4 mr-2" />
                              Watch Recording
                            </Button>
                          )}
                          <Link to={`/webinar/${webinar.id}`}>
                            <Button variant="outline">View Details</Button>
                          </Link>
                        </CardFooter>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Available Webinars */}
          <TabsContent value="available" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {availableWebinars.map(webinar => (
                <Card key={webinar.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="relative">
                    <img 
                      src={webinar.thumbnail} 
                      alt={webinar.title}
                      className="w-full h-48 object-cover"
                    />
                    <Badge className="absolute top-3 left-3" variant="secondary">
                      {webinar.category}
                    </Badge>
                  </div>
                  
                  <CardHeader>
                    <CardTitle className="line-clamp-2">{webinar.title}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {webinar.description}
                    </CardDescription>
                  </CardHeader>
                  
                  <CardContent className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Calendar className="w-4 h-4" />
                      {new Date(webinar.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Clock className="w-4 h-4" />
                      {webinar.time} • {webinar.duration} min
                    </div>
                  </CardContent>
                  
                  <CardFooter>
                    <Link to={`/webinar/${webinar.id}`} className="w-full">
                      <Button className="w-full">
                        View & Register
                      </Button>
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}