import { useState } from "react";
import {
  Upload,
  Activity,
  FileText,
  Settings,
  CheckCircle,
  Clock,
  AlertCircle,
  Download,
  Trash2,
  Eye,
  Filter,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";

interface AdminPagesProps {
  activeTab: string;
}

export function AdminPages({ activeTab }: AdminPagesProps) {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const datasets = [
    {
      id: 1,
      name: "Brand Assets Q4 2024",
      description: "Company logos, product images, and brand guidelines",
      size: "2.4 GB",
      files: 142,
      uploaded: "2 days ago",
      status: "active",
    },
    {
      id: 2,
      name: "Product Catalog",
      description: "High-resolution product photography and descriptions",
      size: "5.8 GB",
      files: 287,
      uploaded: "1 week ago",
      status: "active",
    },
    {
      id: 3,
      name: "Marketing Materials",
      description: "Previous campaign assets and creative elements",
      size: "1.2 GB",
      files: 89,
      uploaded: "2 weeks ago",
      status: "archived",
    },
  ];

  const trainingJobs = [
    {
      id: 1,
      name: "Brand Style Training",
      dataset: "Brand Assets Q4 2024",
      status: "completed",
      progress: 100,
      started: "3 hours ago",
      duration: "2h 15m",
      accuracy: "94.2%",
    },
    {
      id: 2,
      name: "Product Recognition",
      dataset: "Product Catalog",
      status: "running",
      progress: 67,
      started: "45 minutes ago",
      duration: "~1h 20m remaining",
      accuracy: "91.8%",
    },
    {
      id: 3,
      name: "Color Palette Extraction",
      dataset: "Marketing Materials",
      status: "pending",
      progress: 0,
      started: "-",
      duration: "Estimated 1h 30m",
      accuracy: "-",
    },
    {
      id: 4,
      name: "Logo Detection",
      dataset: "Brand Assets Q4 2024",
      status: "failed",
      progress: 0,
      started: "1 day ago",
      duration: "Failed after 15m",
      accuracy: "-",
    },
  ];

  const usageLogs = [
    {
      id: "req-001",
      user: "john.doe@company.com",
      action: "Video Generated",
      template: "Instagram Story",
      duration: "2m 34s",
      timestamp: "2024-01-15 14:23:45",
      status: "success",
    },
    {
      id: "req-002",
      user: "sarah.smith@company.com",
      action: "Training Started",
      template: "Brand Training",
      duration: "1h 45m",
      timestamp: "2024-01-15 13:45:12",
      status: "success",
    },
    {
      id: "req-003",
      user: "mike.johnson@company.com",
      action: "Video Generated",
      template: "LinkedIn Video",
      duration: "3m 12s",
      timestamp: "2024-01-15 13:12:33",
      status: "success",
    },
    {
      id: "req-004",
      user: "emma.wilson@company.com",
      action: "Asset Upload",
      template: "Brand Assets",
      duration: "45s",
      timestamp: "2024-01-15 12:55:21",
      status: "success",
    },
    {
      id: "req-005",
      user: "alex.brown@company.com",
      action: "Video Generated",
      template: "YouTube Short",
      duration: "4m 18s",
      timestamp: "2024-01-15 12:34:17",
      status: "failed",
    },
  ];

  const handleFileUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  if (activeTab === "datasets") {
    return (
      <div className="p-8 space-y-8">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Dataset Management</h1>
          <p className="text-muted-foreground">
            Upload and manage training datasets for AI model fine-tuning
          </p>
        </div>

        {/* Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Upload New Dataset
            </CardTitle>
            <CardDescription>
              Upload brand assets, images, and training materials
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="dataset-name">Dataset Name</Label>
                <Input
                  id="dataset-name"
                  placeholder="Enter dataset name"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="dataset-type">Dataset Type</Label>
                <Select>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="brand-assets">Brand Assets</SelectItem>
                    <SelectItem value="product-images">Product Images</SelectItem>
                    <SelectItem value="marketing-materials">Marketing Materials</SelectItem>
                    <SelectItem value="custom">Custom Training Data</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe the contents and purpose of this dataset"
                className="mt-1"
              />
            </div>

            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
              {!isUploading ? (
                <div>
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-medium mb-2">Drop files here or click to browse</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Supports ZIP, images (JPG, PNG), videos (MP4), and documents (PDF)
                  </p>
                  <Button onClick={handleFileUpload}>
                    Choose Files
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                    <Upload className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium mb-2">Uploading dataset...</p>
                    <Progress value={uploadProgress} className="w-full max-w-xs mx-auto" />
                    <p className="text-sm text-muted-foreground mt-2">
                      {uploadProgress}% complete
                    </p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Existing Datasets */}
        <Card>
          <CardHeader>
            <CardTitle>Existing Datasets</CardTitle>
            <CardDescription>Manage your uploaded training datasets</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {datasets.map((dataset) => (
                <div
                  key={dataset.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium">{dataset.name}</h4>
                      <Badge variant={dataset.status === "active" ? "default" : "secondary"}>
                        {dataset.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-1">
                      {dataset.description}
                    </p>
                    <div className="flex gap-4 text-xs text-muted-foreground">
                      <span>{dataset.size}</span>
                      <span>{dataset.files} files</span>
                      <span>Uploaded {dataset.uploaded}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (activeTab === "training") {
    return (
      <div className="p-8 space-y-8">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Training Jobs</h1>
          <p className="text-muted-foreground">
            Monitor AI model training progress and results
          </p>
        </div>

        {/* Active Training Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">3</p>
                  <p className="text-sm text-muted-foreground">Completed</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">1</p>
                  <p className="text-sm text-muted-foreground">Running</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <p className="text-2xl font-semibold">1</p>
                  <p className="text-sm text-muted-foreground">Failed</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Training Jobs List */}
        <Card>
          <CardHeader>
            <CardTitle>Training Jobs</CardTitle>
            <CardDescription>View all training job statuses and details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {trainingJobs.map((job) => (
                <div
                  key={job.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium">{job.name}</h4>
                      <Badge
                        variant={
                          job.status === "completed"
                            ? "default"
                            : job.status === "running"
                            ? "secondary"
                            : job.status === "failed"
                            ? "destructive"
                            : "outline"
                        }
                      >
                        {job.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      Dataset: {job.dataset}
                    </p>
                    {job.status === "running" && (
                      <div className="flex items-center gap-4">
                        <Progress value={job.progress} className="w-32" />
                        <span className="text-sm text-muted-foreground">
                          {job.progress}% complete
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-sm font-medium">
                      {job.accuracy !== "-" && `Accuracy: ${job.accuracy}`}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Started: {job.started}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Duration: {job.duration}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (activeTab === "logs") {
    return (
      <div className="p-8 space-y-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-semibold mb-2">Usage Logs</h1>
            <p className="text-muted-foreground">
              Monitor system usage and user activity
            </p>
          </div>
          <div className="flex gap-3">
            <Select defaultValue="all">
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                <SelectItem value="video">Video Generated</SelectItem>
                <SelectItem value="training">Training</SelectItem>
                <SelectItem value="upload">Uploads</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            <Button variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Request ID</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Template</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Timestamp</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {usageLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-mono text-sm">{log.id}</TableCell>
                    <TableCell>{log.user}</TableCell>
                    <TableCell>{log.action}</TableCell>
                    <TableCell>{log.template}</TableCell>
                    <TableCell>{log.duration}</TableCell>
                    <TableCell className="font-mono text-sm">{log.timestamp}</TableCell>
                    <TableCell>
                      <Badge
                        variant={log.status === "success" ? "default" : "destructive"}
                      >
                        {log.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (activeTab === "settings") {
    return (
      <div className="p-8 space-y-8">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Settings</h1>
          <p className="text-muted-foreground">
            Configure system preferences and API settings
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* API Configuration */}
          <Card>
            <CardHeader>
              <CardTitle>API Configuration</CardTitle>
              <CardDescription>Configure external API integrations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="gemini-api">Gemini Veo API Key</Label>
                <Input
                  id="gemini-api"
                  type="password"
                  placeholder="Enter API key"
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="model-endpoint">Model Endpoint</Label>
                <Input
                  id="model-endpoint"
                  placeholder="https://api.gemini.google.com/v1"
                  className="mt-1"
                />
              </div>
              <div className="flex items-center justify-between">
                <Label>Enable Rate Limiting</Label>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label>Auto-retry Failed Requests</Label>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          {/* System Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>System Preferences</CardTitle>
              <CardDescription>General system configuration</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Default Video Quality</Label>
                <Select defaultValue="hd">
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sd">SD (480p)</SelectItem>
                    <SelectItem value="hd">HD (720p)</SelectItem>
                    <SelectItem value="fhd">Full HD (1080p)</SelectItem>
                    <SelectItem value="4k">4K (2160p)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>Max Concurrent Jobs</Label>
                <Input type="number" defaultValue="5" className="mt-1" />
              </div>
              <div className="flex items-center justify-between">
                <Label>Enable Notifications</Label>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <Label>Auto-cleanup Old Files</Label>
                <Switch />
              </div>
            </CardContent>
          </Card>

          {/* Storage Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Storage Settings</CardTitle>
              <CardDescription>Manage storage and file retention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Storage Location</Label>
                <Select defaultValue="cloud">
                  <SelectTrigger className="mt-1">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="local">Local Storage</SelectItem>
                    <SelectItem value="cloud">Cloud Storage</SelectItem>
                    <SelectItem value="hybrid">Hybrid</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label>File Retention (days)</Label>
                <Input type="number" defaultValue="30" className="mt-1" />
              </div>
              <div className="space-y-2">
                <Label>Current Usage</Label>
                <Progress value={68} />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>6.8 GB used</span>
                  <span>10 GB total</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Configure security and access controls</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label>Require 2FA</Label>
                <Switch />
              </div>
              <div className="flex items-center justify-between">
                <Label>Session Timeout (hours)</Label>
                <Input type="number" defaultValue="8" className="w-20" />
              </div>
              <div className="flex items-center justify-between">
                <Label>Enable Audit Logging</Label>
                <Switch defaultChecked />
              </div>
              <Separator />
              <Button variant="outline" className="w-full">
                Download Security Report
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end gap-3">
          <Button variant="outline">Reset to Defaults</Button>
          <Button>Save Changes</Button>
        </div>
      </div>
    );
  }

  return null;
}