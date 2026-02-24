import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  Video, 
  Mic, 
  MicOff, 
  VideoOff, 
  MessageSquare,
  Users,
  Share2,
  Settings,
  ArrowLeft,
  Send
} from 'lucide-react';
import { mockWebinars } from '../data/mockData';
import { Input } from './ui/input';

interface ChatMessage {
  id: string;
  user: string;
  message: string;
  time: string;
}

export function LiveSession() {
  const { id } = useParams();
  const webinar = mockWebinars.find(w => w.id === id);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [duration, setDuration] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '1', user: 'Sarah K.', message: 'Great presentation so far!', time: '10:23' },
    { id: '2', user: 'Mike R.', message: 'Could you elaborate on the last point?', time: '10:25' },
    { id: '3', user: 'Lisa M.', message: 'This is very helpful, thank you!', time: '10:27' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setDuration(d => d + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!webinar) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold mb-4">Session not found</h2>
        <Link to="/">
          <Button>Back to Home</Button>
        </Link>
      </div>
    );
  }

  const formatDuration = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSendMessage = () => {
    if (chatMessage.trim()) {
      const newMessage: ChatMessage = {
        id: Date.now().toString(),
        user: 'You',
        message: chatMessage,
        time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages([...messages, newMessage]);
      setChatMessage('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Header */}
      <div className="bg-slate-800 border-b border-slate-700 px-4 py-3">
        <div className="max-w-screen-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to={`/webinar/${webinar.id}`}>
              <Button variant="ghost" size="sm" className="text-white hover:bg-slate-700">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Exit
              </Button>
            </Link>
            <Separator orientation="vertical" className="h-6 bg-slate-600" />
            <div className="flex items-center gap-3">
              <Badge variant="destructive" className="animate-pulse">
                <Video className="w-3 h-3 mr-1" />
                LIVE
              </Badge>
              <span className="text-white font-medium">{webinar.title}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-slate-300">
              <Users className="w-4 h-4" />
              <span className="text-sm">{webinar.registeredCount} viewers</span>
            </div>
            <div className="text-slate-300 text-sm font-mono">
              {formatDuration(duration)}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-screen-2xl mx-auto p-4 grid grid-cols-1 lg:grid-cols-4 gap-4 h-[calc(100vh-64px)]">
        {/* Video Area */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          {/* Main Video */}
          <Card className="flex-1 bg-slate-950 border-slate-800 overflow-hidden">
            <CardContent className="p-0 h-full relative">
              {/* Simulated Video Stream */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                <div className="text-center">
                  <Avatar className="w-32 h-32 mx-auto mb-4">
                    <AvatarImage src={webinar.instructorAvatar} alt={webinar.instructor} />
                    <AvatarFallback>{webinar.instructor.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-2xl font-semibold text-white mb-2">{webinar.instructor}</h3>
                  <p className="text-slate-400">{webinar.instructorTitle}</p>
                </div>
              </div>

              {/* Video Overlay Info */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div className="bg-slate-900/90 backdrop-blur-sm rounded-lg px-4 py-3 max-w-md">
                  <h4 className="text-white font-medium mb-1">Current Topic</h4>
                  <p className="text-slate-300 text-sm">Introduction to Key Concepts</p>
                </div>

                {/* Controls */}
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="icon"
                    className={`rounded-full ${isMuted ? 'bg-red-600 hover:bg-red-700' : ''}`}
                    onClick={() => setIsMuted(!isMuted)}
                  >
                    {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                  </Button>
                  <Button
                    variant="secondary"
                    size="icon"
                    className={`rounded-full ${isVideoOff ? 'bg-red-600 hover:bg-red-700' : ''}`}
                    onClick={() => setIsVideoOff(!isVideoOff)}
                  >
                    {isVideoOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
                  </Button>
                  <Button variant="secondary" size="icon" className="rounded-full">
                    <Share2 className="w-5 h-5" />
                  </Button>
                  <Button variant="secondary" size="icon" className="rounded-full">
                    <Settings className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Instructor Info Banner */}
          <Card className="bg-slate-800 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={webinar.instructorAvatar} alt={webinar.instructor} />
                  <AvatarFallback>{webinar.instructor.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <h4 className="text-white font-semibold">{webinar.instructor}</h4>
                  <p className="text-slate-400 text-sm">{webinar.instructorTitle}</p>
                </div>
                <Badge variant="secondary">{webinar.category}</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Chat Sidebar */}
        <div className="lg:col-span-1 flex flex-col">
          <Card className="flex-1 bg-slate-800 border-slate-700 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-slate-700">
              <div className="flex items-center justify-between">
                <h3 className="text-white font-semibold flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Live Chat
                </h3>
                <Badge variant="secondary">{messages.length}</Badge>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map(msg => (
                <div key={msg.id} className="space-y-1">
                  <div className="flex items-baseline gap-2">
                    <span className="text-blue-400 text-sm font-medium">{msg.user}</span>
                    <span className="text-slate-500 text-xs">{msg.time}</span>
                  </div>
                  <p className="text-slate-300 text-sm">{msg.message}</p>
                </div>
              ))}
            </div>

            {/* Chat Input */}
            <div className="p-4 border-t border-slate-700">
              <div className="flex gap-2">
                <Input
                  value={chatMessage}
                  onChange={(e) => setChatMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a message..."
                  className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500"
                />
                <Button 
                  size="icon"
                  onClick={handleSendMessage}
                  disabled={!chatMessage.trim()}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
