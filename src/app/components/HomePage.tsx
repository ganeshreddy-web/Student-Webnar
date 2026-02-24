import { Link } from 'react-router';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar, Clock, Users, Video, ArrowRight, Play, Star, TrendingUp } from 'lucide-react';
import { mockWebinars } from '../data/mockData';
import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export function HomePage() {
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'live' | 'completed'>('all');
  const { isAuthenticated } = useAuth();

  const filteredWebinars = filter === 'all' 
    ? mockWebinars 
    : mockWebinars.filter(w => w.status === filter);

  const upcomingCount = mockWebinars.filter(w => w.status === 'upcoming').length;
  const liveCount = mockWebinars.filter(w => w.status === 'live').length;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[size:20px_20px]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Star className="w-4 h-4 text-yellow-300" />
              <span className="text-sm">Trusted by 10,000+ learners worldwide</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Transform Your Career with
              <span className="block bg-gradient-to-r from-blue-200 to-cyan-200 bg-clip-text text-transparent">
                Expert-Led Webinars
              </span>
            </h1>
            
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Join live interactive sessions with industry experts. Access recordings, materials, 
              and build skills that matter in today's world.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {isAuthenticated ? (
                <Link to="/dashboard">
                  <Button size="lg" variant="secondary" className="text-lg px-8 h-14">
                    Go to Dashboard
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              ) : (
                <Link to="/login">
                  <Button size="lg" variant="secondary" className="text-lg px-8 h-14">
                    Get Started Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
              )}
              
              {liveCount > 0 && (
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 h-14">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                    {liveCount} Live Now
                  </div>
                </Button>
              )}
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-blue-100">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                <span>4.8 Average Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span>10,000+ Active Learners</span>
              </div>
              <div className="flex items-center gap-2">
                <Video className="w-5 h-5" />
                <span>200+ Webinars</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="text-center border-none shadow-lg">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-1">50+</div>
                <div className="text-sm text-slate-600">Expert Instructors</div>
              </CardContent>
            </Card>
            
            <Card className="text-center border-none shadow-lg">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Video className="w-6 h-6 text-green-600" />
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-1">200+</div>
                <div className="text-sm text-slate-600">Webinars Hosted</div>
              </CardContent>
            </Card>
            
            <Card className="text-center border-none shadow-lg">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-1">10k+</div>
                <div className="text-sm text-slate-600">Active Learners</div>
              </CardContent>
            </Card>
            
            <Card className="text-center border-none shadow-lg">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Star className="w-6 h-6 text-yellow-600" />
                </div>
                <div className="text-3xl font-bold text-slate-900 mb-1">4.8★</div>
                <div className="text-sm text-slate-600">Average Rating</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Webinars Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">Featured Webinars</h2>
              <p className="text-slate-600">Discover upcoming sessions and recorded content</p>
            </div>
            
            <div className="flex gap-2 flex-wrap">
              <Button 
                variant={filter === 'all' ? 'default' : 'outline'}
                onClick={() => setFilter('all')}
                size="sm"
              >
                All
              </Button>
              <Button 
                variant={filter === 'upcoming' ? 'default' : 'outline'}
                onClick={() => setFilter('upcoming')}
                size="sm"
              >
                Upcoming ({upcomingCount})
              </Button>
              {liveCount > 0 && (
                <Button 
                  variant={filter === 'live' ? 'default' : 'outline'}
                  onClick={() => setFilter('live')}
                  size="sm"
                  className={filter === 'live' ? 'animate-pulse' : ''}
                >
                  <span className="relative flex h-2 w-2 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                  </span>
                  Live ({liveCount})
                </Button>
              )}
              <Button 
                variant={filter === 'completed' ? 'default' : 'outline'}
                onClick={() => setFilter('completed')}
                size="sm"
              >
                Recorded
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredWebinars.map(webinar => (
              <Card key={webinar.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 border-slate-200 group">
                <div className="relative overflow-hidden">
                  <img 
                    src={webinar.thumbnail} 
                    alt={webinar.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute top-3 right-3">
                    <Badge 
                      variant={
                        webinar.status === 'live' ? 'destructive' : 
                        webinar.status === 'upcoming' ? 'default' : 
                        'secondary'
                      }
                      className={`${webinar.status === 'live' ? 'animate-pulse' : ''} shadow-lg`}
                    >
                      {webinar.status === 'live' && <Video className="w-3 h-3 mr-1" />}
                      {webinar.status.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="shadow-lg">{webinar.category}</Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {webinar.title}
                  </CardTitle>
                  <CardDescription className="line-clamp-2">{webinar.description}</CardDescription>
                </CardHeader>
                
                <CardContent>
                  <div className="flex items-center gap-3 mb-4 pb-4 border-b">
                    <img 
                      src={webinar.instructorAvatar} 
                      alt={webinar.instructor}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-blue-100"
                    />
                    <div>
                      <div className="font-medium text-sm">{webinar.instructor}</div>
                      <div className="text-xs text-slate-500">{webinar.instructorTitle}</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      {new Date(webinar.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-blue-600" />
                      {webinar.time} • {webinar.duration} min
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-blue-600" />
                      <div className="flex-1">
                        <div className="w-full bg-slate-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full transition-all" 
                            style={{ width: `${(webinar.registeredCount / webinar.maxAttendees) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                      <span className="text-xs">{webinar.registeredCount}/{webinar.maxAttendees}</span>
                    </div>
                  </div>
                </CardContent>
                
                <CardFooter>
                  <Link to={`/webinar/${webinar.id}`} className="w-full">
                    <Button className="w-full group-hover:bg-blue-700 transition-colors">
                      {webinar.status === 'live' ? (
                        <>
                          <Play className="w-4 h-4 mr-2" />
                          Join Now
                        </>
                      ) : webinar.status === 'upcoming' ? (
                        'Register Now'
                      ) : (
                        <>
                          <Play className="w-4 h-4 mr-2" />
                          View Recording
                        </>
                      )}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Join thousands of learners and access world-class educational content
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {isAuthenticated ? (
              <Link to="/dashboard">
                <Button size="lg" className="text-lg px-8 h-14">
                  Go to Dashboard
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/login">
                  <Button size="lg" className="text-lg px-8 h-14">
                    Get Started Free
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </Link>
                <Link to="/admin">
                  <Button size="lg" variant="outline" className="text-lg px-8 h-14 border-white text-white hover:bg-white hover:text-slate-900">
                    Admin Portal
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}