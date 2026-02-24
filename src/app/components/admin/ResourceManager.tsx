import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../ui/dialog';
import { 
  Upload, 
  File, 
  FileText, 
  Presentation, 
  Video,
  Download,
  Trash2,
  Plus
} from 'lucide-react';
import { mockWebinars } from '../../data/mockData';
import { toast } from 'sonner';

interface Resource {
  id: string;
  webinarId: string;
  title: string;
  type: 'pdf' | 'video' | 'slides' | 'document';
  size: string;
  uploadDate: string;
}

export function ResourceManager() {
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [resources, setResources] = useState<Resource[]>([
    {
      id: 'res1',
      webinarId: '4',
      title: 'Workshop Slides',
      type: 'slides',
      size: '12 MB',
      uploadDate: '2026-02-20',
    },
    {
      id: 'res2',
      webinarId: '4',
      title: 'Case Study Document',
      type: 'pdf',
      size: '3.5 MB',
      uploadDate: '2026-02-20',
    },
    {
      id: 'res3',
      webinarId: '5',
      title: 'PM Templates',
      type: 'document',
      size: '5 MB',
      uploadDate: '2026-02-18',
    },
  ]);

  const [uploadForm, setUploadForm] = useState({
    webinarId: '',
    title: '',
    type: 'pdf' as const,
  });

  const getIcon = (type: string) => {
    switch (type) {
      case 'pdf':
      case 'document':
        return <FileText className="w-5 h-5" />;
      case 'slides':
        return <Presentation className="w-5 h-5" />;
      case 'video':
        return <Video className="w-5 h-5" />;
      default:
        return <File className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'pdf':
        return 'bg-red-100 text-red-700';
      case 'slides':
        return 'bg-orange-100 text-orange-700';
      case 'video':
        return 'bg-purple-100 text-purple-700';
      case 'document':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  const handleUpload = () => {
    if (!uploadForm.webinarId || !uploadForm.title) {
      toast.error('Please fill in all fields');
      return;
    }

    const newResource: Resource = {
      id: `res${Date.now()}`,
      webinarId: uploadForm.webinarId,
      title: uploadForm.title,
      type: uploadForm.type,
      size: '0 MB',
      uploadDate: new Date().toISOString().split('T')[0],
    };

    setResources([...resources, newResource]);
    toast.success('Resource uploaded successfully!');
    setIsUploadDialogOpen(false);
    setUploadForm({ webinarId: '', title: '', type: 'pdf' });
  };

  const handleDelete = (id: string) => {
    setResources(resources.filter(r => r.id !== id));
    toast.success('Resource deleted');
  };

  // Group resources by webinar
  const resourcesByWebinar = resources.reduce((acc, resource) => {
    if (!acc[resource.webinarId]) {
      acc[resource.webinarId] = [];
    }
    acc[resource.webinarId].push(resource);
    return acc;
  }, {} as Record<string, Resource[]>);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Resource Management</CardTitle>
              <CardDescription>
                Upload and manage post-event resources for webinars
              </CardDescription>
            </div>
            <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Upload Resource
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Upload New Resource</DialogTitle>
                  <DialogDescription>
                    Upload materials for participants to access after the webinar
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-4 py-4">
                  <div>
                    <Label htmlFor="webinar">Webinar *</Label>
                    <Select 
                      value={uploadForm.webinarId}
                      onValueChange={(value) => setUploadForm({ ...uploadForm, webinarId: value })}
                    >
                      <SelectTrigger id="webinar">
                        <SelectValue placeholder="Select webinar" />
                      </SelectTrigger>
                      <SelectContent>
                        {mockWebinars.map(webinar => (
                          <SelectItem key={webinar.id} value={webinar.id}>
                            {webinar.title}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="resource-title">Resource Title *</Label>
                    <Input
                      id="resource-title"
                      placeholder="e.g., Workshop Slides"
                      value={uploadForm.title}
                      onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="resource-type">Resource Type *</Label>
                    <Select 
                      value={uploadForm.type}
                      onValueChange={(value: any) => setUploadForm({ ...uploadForm, type: value })}
                    >
                      <SelectTrigger id="resource-type">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pdf">PDF Document</SelectItem>
                        <SelectItem value="slides">Presentation Slides</SelectItem>
                        <SelectItem value="video">Video Recording</SelectItem>
                        <SelectItem value="document">Document</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="file-upload">File *</Label>
                    <div className="mt-2 flex items-center justify-center border-2 border-dashed border-slate-300 rounded-lg p-8 hover:border-blue-400 transition-colors cursor-pointer">
                      <div className="text-center">
                        <Upload className="w-10 h-10 text-slate-400 mx-auto mb-2" />
                        <p className="text-sm text-slate-600">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          PDF, PPT, DOC or MP4 (max 100MB)
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsUploadDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleUpload}>
                    Upload Resource
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {Object.entries(resourcesByWebinar).map(([webinarId, webinarResources]) => {
              const webinar = mockWebinars.find(w => w.id === webinarId);
              return (
                <div key={webinarId} className="border rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-4">
                    <img 
                      src={webinar?.thumbnail}
                      alt={webinar?.title}
                      className="w-16 h-12 rounded object-cover"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold">{webinar?.title}</h3>
                      <p className="text-sm text-slate-500">
                        {webinarResources.length} resource{webinarResources.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {webinarResources.map(resource => (
                      <div
                        key={resource.id}
                        className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors"
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getTypeColor(resource.type)}`}>
                            {getIcon(resource.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="font-medium truncate">{resource.title}</div>
                            <div className="text-sm text-slate-500">
                              {resource.size} • Uploaded {new Date(resource.uploadDate).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="icon">
                            <Download className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => handleDelete(resource.id)}
                          >
                            <Trash2 className="w-4 h-4 text-red-600" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {Object.keys(resourcesByWebinar).length === 0 && (
              <div className="text-center py-12 text-slate-500">
                <Upload className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="text-lg font-medium mb-2">No resources uploaded yet</p>
                <p className="text-sm mb-4">Upload materials for your webinars</p>
                <Button onClick={() => setIsUploadDialogOpen(true)}>
                  Upload First Resource
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Storage Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Storage Usage</CardTitle>
          <CardDescription>Track your resource storage</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-600">Storage Used</span>
                <span className="font-medium">20.5 MB / 10 GB</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '0.2%' }}></div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-slate-900">{resources.length}</div>
                <div className="text-sm text-slate-600">Total Files</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">
                  {resources.filter(r => r.type === 'pdf').length}
                </div>
                <div className="text-sm text-slate-600">PDFs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {resources.filter(r => r.type === 'video').length}
                </div>
                <div className="text-sm text-slate-600">Videos</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {resources.filter(r => r.type === 'slides').length}
                </div>
                <div className="text-sm text-slate-600">Slides</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
