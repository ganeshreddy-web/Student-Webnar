import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Calendar, 
  Clock, 
  Users, 
  Video, 
  Download, 
  FileText,
  Presentation,
  PlayCircle,
  ArrowLeft,
  CheckCircle
} from 'lucide-react';
import { mockWebinars, mockRegistrations, currentUser } from '../data/mockData';
import { toast } from 'sonner';

export function WebinarDetails() {
  const { id } = useParams();
  const webinar = mockWebinars.find(w => w.id === id);
  const [registrations, setRegistrations] = useState(mockRegistrations);
  
  if (!webinar) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Webinar not found</h2>
        <Link to="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    );
  }

  const isRegistered = registrations.some(
    r => r.webinarId === webinar.id && r.userId === currentUser.id
  );

  const handleRegister = () => {
    const newRegistration = {
      id: `r${Date.now()}`,
      webinarId: webinar.id,
      userId: currentUser.id,
      userName: currentUser.name,
      userEmail: currentUser.email,
      registeredAt: new Date().toISOString(),
      attended: false,
    };
    
    setRegistrations([...registrations, newRegistration]);
    toast.success('Successfully registered for the webinar!');
  };

  const handleUnregister = () => {
    setRegistrations(registrations.filter(
      r => !(r.webinarId === webinar.id && r.userId === currentUser.id)
    ));
    toast.success('Registration cancelled');
  };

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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/">
          <Button variant="ghost" className="mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Webinars
          </Button>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <div className="relative">
                <img 
                  src={webinar.thumbnail} 
                  alt={webinar.title}
                  className="w-full h-80 object-cover rounded-t-lg"
                />
                <div className="absolute top-4 right-4">
                  <Badge 
                    variant={
                      webinar.status === 'live' ? 'destructive' : 
                      webinar.status === 'upcoming' ? 'default' : 
                      'secondary'
                    }
                    className={`text-base py-1 px-3 ${webinar.status === 'live' ? 'animate-pulse' : ''}`}
                  >
                    {webinar.status === 'live' && <Video className="w-4 h-4 mr-1" />}
                    {webinar.status.toUpperCase()}
                  </Badge>
                </div>
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="text-base py-1 px-3">
                    {webinar.category}
                  </Badge>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-3xl">{webinar.title}</CardTitle>
                <CardDescription className="text-base mt-4">
                  {webinar.description}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <Separator className="my-6" />
                
                <div className="flex items-center gap-4 mb-6">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={webinar.instructorAvatar} alt={webinar.instructor} />
                    <AvatarFallback>{webinar.instructor.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-semibold text-lg">{webinar.instructor}</div>
                    <div className="text-slate-600">{webinar.instructorTitle}</div>
                  </div>
                </div>

                <Separator className="my-6" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 text-slate-700">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <div>
                      <div className="text-sm text-slate-500">Date</div>
                      <div className="font-medium">
                        {new Date(webinar.date).toLocaleDateString('en-US', { 
                          month: 'long', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-slate-700">
                    <Clock className="w-5 h-5 text-blue-600" />
                    <div>
                      <div className="text-sm text-slate-500">Time & Duration</div>
                      <div className="font-medium">{webinar.time} • {webinar.duration} min</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-slate-700">
                    <Users className="w-5 h-5 text-blue-600" />
                    <div>
                      <div className="text-sm text-slate-500">Attendees</div>
                      <div className="font-medium">
                        {webinar.registeredCount} / {webinar.maxAttendees}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-slate-700">
                    <Video className="w-5 h-5 text-blue-600" />
                    <div>
                      <div className="text-sm text-slate-500">Format</div>
                      <div className="font-medium">Online Live Session</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Materials Section */}
            {webinar.materials && webinar.materials.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Course Materials</CardTitle>
                  <CardDescription>
                    Download resources and recordings from this webinar
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {webinar.materials.map(material => (
                      <div 
                        key={material.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                            {getIcon(material.type)}
                          </div>
                          <div>
                            <div className="font-medium">{material.title}</div>
                            <div className="text-sm text-slate-500">{material.size}</div>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Registration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isRegistered ? (
                  <>
                    <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
                      <CheckCircle className="w-5 h-5" />
                      <span className="font-medium">You're registered!</span>
                    </div>
                    
                    {webinar.status === 'live' && (
                      <Link to={`/live/${webinar.id}`} className="block">
                        <Button className="w-full" size="lg">
                          <Video className="w-4 h-4 mr-2" />
                          Join Live Session
                        </Button>
                      </Link>
                    )}
                    
                    {webinar.status === 'upcoming' && (
                      <Button className="w-full" variant="outline" onClick={handleUnregister}>
                        Cancel Registration
                      </Button>
                    )}
                  </>
                ) : (
                  <>
                    {webinar.status === 'upcoming' && (
                      <Button 
                        className="w-full" 
                        size="lg"
                        onClick={handleRegister}
                        disabled={webinar.registeredCount >= webinar.maxAttendees}
                      >
                        {webinar.registeredCount >= webinar.maxAttendees 
                          ? 'Fully Booked' 
                          : 'Register Now'}
                      </Button>
                    )}
                    
                    {webinar.status === 'completed' && webinar.recordingUrl && (
                      <Button className="w-full" size="lg">
                        <PlayCircle className="w-4 h-4 mr-2" />
                        Watch Recording
                      </Button>
                    )}
                  </>
                )}

                <Separator />

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Seats Available</span>
                    <span className="font-medium">
                      {webinar.maxAttendees - webinar.registeredCount}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Duration</span>
                    <span className="font-medium">{webinar.duration} minutes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Certificate</span>
                    <span className="font-medium">Available</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>What You'll Learn</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Core concepts and fundamentals</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Practical hands-on exercises</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Best practices and techniques</span>
                  </li>
                  <li className="flex gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm">Q&A with expert instructor</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
