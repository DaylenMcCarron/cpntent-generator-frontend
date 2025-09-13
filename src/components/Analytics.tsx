import { TrendingUp, Video, Eye, Download, Share2, Calendar } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export function Analytics() {
  const weeklyData = [
    { name: "Mon", videos: 12, views: 1200, downloads: 8 },
    { name: "Tue", videos: 19, views: 1890, downloads: 15 },
    { name: "Wed", videos: 15, views: 1650, downloads: 12 },
    { name: "Thu", videos: 22, views: 2400, downloads: 18 },
    { name: "Fri", videos: 28, views: 3100, downloads: 25 },
    { name: "Sat", videos: 18, views: 1800, downloads: 14 },
    { name: "Sun", videos: 16, views: 1600, downloads: 11 },
  ];

  const templateData = [
    { name: "Instagram Story", value: 35, color: "#8b5cf6" },
    { name: "LinkedIn Video", value: 25, color: "#06b6d4" },
    { name: "YouTube Short", value: 20, color: "#f59e0b" },
    { name: "Facebook Ad", value: 15, color: "#ef4444" },
    { name: "TikTok Video", value: 5, color: "#10b981" },
  ];

  const performanceData = [
    {
      id: 1,
      title: "Summer Sale Campaign",
      template: "Instagram Story",
      created: "2 days ago",
      views: 2847,
      downloads: 45,
      shares: 23,
      ctr: "3.2%",
    },
    {
      id: 2,
      title: "Product Launch Video",
      template: "LinkedIn Video",
      created: "4 days ago",
      views: 5234,
      downloads: 78,
      shares: 56,
      ctr: "4.8%",
    },
    {
      id: 3,
      title: "Brand Introduction",
      template: "YouTube Short",
      created: "1 week ago",
      views: 8921,
      downloads: 124,
      shares: 89,
      ctr: "5.6%",
    },
    {
      id: 4,
      title: "Holiday Promotion",
      template: "Facebook Ad",
      created: "1 week ago",
      views: 3456,
      downloads: 67,
      shares: 34,
      ctr: "4.1%",
    },
  ];

  const stats = [
    {
      title: "Total Videos",
      value: "247",
      change: "+12%",
      changeType: "positive",
      icon: Video,
    },
    {
      title: "Total Views",
      value: "54.2K",
      change: "+24%",
      changeType: "positive",
      icon: Eye,
    },
    {
      title: "Downloads",
      value: "1,284",
      change: "+8%",
      changeType: "positive",
      icon: Download,
    },
    {
      title: "Avg. CTR",
      value: "4.2%",
      change: "+0.8%",
      changeType: "positive",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="p-8 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-semibold mb-2">Analytics Dashboard</h1>
          <p className="text-muted-foreground">
            Track performance and insights for your video ad campaigns
          </p>
        </div>
        <div className="flex gap-3">
          <Select defaultValue="7days">
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7days">Last 7 days</SelectItem>
              <SelectItem value="30days">Last 30 days</SelectItem>
              <SelectItem value="90days">Last 90 days</SelectItem>
              <SelectItem value="custom">Custom range</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Calendar className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-semibold mt-1">{stat.value}</p>
                    <p className={`text-sm mt-1 ${
                      stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change} from last period
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Video Generation Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Video Generation Trends</CardTitle>
            <CardDescription>Daily video creation and engagement metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="videos" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Views & Downloads */}
        <Card>
          <CardHeader>
            <CardTitle>Views & Downloads</CardTitle>
            <CardDescription>Performance tracking over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="views"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))" }}
                />
                <Line
                  type="monotone"
                  dataKey="downloads"
                  stroke="hsl(var(--chart-2))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--chart-2))" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Template Usage */}
        <Card>
          <CardHeader>
            <CardTitle>Template Usage</CardTitle>
            <CardDescription>Most popular video formats</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={templateData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {templateData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {templateData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium">{item.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Performers */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Top Performing Videos</CardTitle>
            <CardDescription>Your most successful video campaigns</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {performanceData.map((video) => (
                <div key={video.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium">{video.title}</h4>
                      <Badge variant="outline">{video.template}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{video.created}</p>
                  </div>
                  <div className="grid grid-cols-4 gap-6 text-center">
                    <div>
                      <div className="flex items-center gap-1 justify-center">
                        <Eye className="w-4 h-4" />
                        <span className="font-medium">{video.views.toLocaleString()}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Views</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 justify-center">
                        <Download className="w-4 h-4" />
                        <span className="font-medium">{video.downloads}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Downloads</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1 justify-center">
                        <Share2 className="w-4 h-4" />
                        <span className="font-medium">{video.shares}</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Shares</p>
                    </div>
                    <div>
                      <div className="font-medium text-green-600">{video.ctr}</div>
                      <p className="text-xs text-muted-foreground">CTR</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Usage Insights */}
      <Card>
        <CardHeader>
          <CardTitle>Usage Insights</CardTitle>
          <CardDescription>Key metrics and recommendations</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-3">
              <h4 className="font-medium">Peak Usage Times</h4>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm">Tuesday - Thursday</span>
                  <Progress value={85} className="w-20" />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">10 AM - 2 PM</span>
                  <Progress value={72} className="w-20" />
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm">3 PM - 5 PM</span>
                  <Progress value={68} className="w-20" />
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium">Best Performing Formats</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Instagram Story</span>
                  <Badge variant="default">5.6% CTR</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">LinkedIn Video</span>
                  <Badge variant="secondary">4.8% CTR</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">YouTube Short</span>
                  <Badge variant="secondary">4.2% CTR</Badge>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium">Recommendations</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>• Focus on Instagram Stories for higher engagement</p>
                <p>• Create more content during peak hours</p>
                <p>• Consider A/B testing different CTAs</p>
                <p>• Leverage trending audio for TikTok videos</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}