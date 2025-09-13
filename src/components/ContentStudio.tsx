import { useState } from "react";
import { Sparkles, Upload, Play, Palette, Music, Download, Copy, RefreshCw } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Separator } from "./ui/separator";
import { Switch } from "./ui/switch";

export function ContentStudio() {
  const [prompt, setPrompt] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);

  const templates = [
    { id: "instagram-story", name: "Instagram Story", size: "9:16", duration: "15s" },
    { id: "instagram-feed", name: "Instagram Feed", size: "1:1", duration: "30s" },
    { id: "linkedin-video", name: "LinkedIn Video", size: "16:9", duration: "60s" },
    { id: "youtube-short", name: "YouTube Short", size: "9:16", duration: "60s" },
    { id: "facebook-ad", name: "Facebook Ad", size: "16:9", duration: "30s" },
    { id: "tiktok-video", name: "TikTok Video", size: "9:16", duration: "30s" },
  ];

  const examplePrompts = [
    "Create a modern product showcase for wireless headphones with dynamic text overlays",
    "Generate a summer sale announcement with bright colors and energetic transitions",
    "Design a professional service introduction with clean typography and smooth animations",
    "Create a food delivery app promotion with appetizing visuals and call-to-action",
  ];

  const uploadedAssets = [
    { id: 1, name: "company-logo.png", type: "logo", size: "2.1 MB" },
    { id: 2, name: "product-image.jpg", type: "image", size: "5.4 MB" },
    { id: 3, name: "brand-colors.json", type: "colors", size: "0.3 MB" },
    { id: 4, name: "background-music.mp3", type: "audio", size: "8.7 MB" },
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    
    // Simulate generation progress
    const interval = setInterval(() => {
      setGenerationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsGenerating(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold mb-2">Content Studio</h1>
        <p className="text-muted-foreground">
          Create professional video ads with AI-powered generation
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Editor */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5" />
                AI Prompt Editor
              </CardTitle>
              <CardDescription>
                Describe your video ad concept and let AI bring it to life
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="prompt">Video Description</Label>
                <Textarea
                  id="prompt"
                  placeholder="Describe your video ad concept, style, and key elements..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="min-h-[120px] mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Template Format</Label>
                  <Select value={selectedTemplate} onValueChange={setSelectedTemplate}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Choose format" />
                    </SelectTrigger>
                    <SelectContent>
                      {templates.map((template) => (
                        <SelectItem key={template.id} value={template.id}>
                          <div className="flex items-center justify-between w-full">
                            <span>{template.name}</span>
                            <div className="flex gap-2 text-xs text-muted-foreground ml-4">
                              <Badge variant="outline">{template.size}</Badge>
                              <Badge variant="outline">{template.duration}</Badge>
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="duration">Duration (seconds)</Label>
                  <Input id="duration" type="number" placeholder="30" className="mt-1" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Style Options */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5" />
                Style & Customization
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="visual" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="visual">Visual</TabsTrigger>
                  <TabsTrigger value="audio">Audio</TabsTrigger>
                  <TabsTrigger value="text">Text</TabsTrigger>
                </TabsList>

                <TabsContent value="visual" className="space-y-4 mt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Color Scheme</Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Brand colors" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="brand">Use Brand Colors</SelectItem>
                          <SelectItem value="vibrant">Vibrant & Energetic</SelectItem>
                          <SelectItem value="minimal">Minimal & Clean</SelectItem>
                          <SelectItem value="dark">Dark & Modern</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label>Animation Style</Label>
                      <Select>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select style" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="smooth">Smooth Transitions</SelectItem>
                          <SelectItem value="dynamic">Dynamic & Fast</SelectItem>
                          <SelectItem value="elegant">Elegant & Subtle</SelectItem>
                          <SelectItem value="bold">Bold & Impactful</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Include Brand Logo</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Auto-fit Text</Label>
                    <Switch defaultChecked />
                  </div>
                </TabsContent>

                <TabsContent value="audio" className="space-y-4 mt-4">
                  <div>
                    <Label>Background Music</Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Choose music theme" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="upbeat">Upbeat & Energetic</SelectItem>
                        <SelectItem value="corporate">Corporate & Professional</SelectItem>
                        <SelectItem value="ambient">Ambient & Subtle</SelectItem>
                        <SelectItem value="none">No Music</SelectItem>
                        <SelectItem value="custom">Use Uploaded Audio</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Include Voiceover</Label>
                    <Switch />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Sound Effects</Label>
                    <Switch defaultChecked />
                  </div>
                </TabsContent>

                <TabsContent value="text" className="space-y-4 mt-4">
                  <div>
                    <Label>Font Style</Label>
                    <Select>
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select font" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="modern">Modern Sans-serif</SelectItem>
                        <SelectItem value="classic">Classic Serif</SelectItem>
                        <SelectItem value="bold">Bold Display</SelectItem>
                        <SelectItem value="minimal">Minimal Clean</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="cta">Call-to-Action Text</Label>
                    <Input id="cta" placeholder="Shop Now, Learn More, Get Started..." className="mt-1" />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Animated Text Effects</Label>
                    <Switch defaultChecked />
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Generate Button & Progress */}
          <Card>
            <CardContent className="p-6">
              {!isGenerating ? (
                <Button
                  size="lg"
                  className="w-full"
                  onClick={handleGenerate}
                  disabled={!prompt || !selectedTemplate}
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Generate Video Ad
                </Button>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Generating your video...</span>
                    <span className="text-sm text-muted-foreground">{generationProgress}%</span>
                  </div>
                  <Progress value={generationProgress} />
                  <p className="text-sm text-muted-foreground">
                    AI is creating your video with the specified parameters. This may take a few minutes.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Play className="w-5 h-5" />
                Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              {generationProgress === 100 ? (
                <div className="space-y-4">
                  <div className="aspect-video bg-gradient-to-br from-purple-400 to-blue-500 rounded-lg flex items-center justify-center">
                    <Button size="lg" variant="secondary">
                      <Play className="w-6 h-6" />
                    </Button>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </Button>
                    <Button size="sm" variant="outline">
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Play className="w-12 h-12 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Preview will appear here
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Brand Assets */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="w-5 h-5" />
                Brand Assets
              </CardTitle>
              <CardDescription>
                Upload logos, images, and brand materials
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full">
                <Upload className="w-4 h-4 mr-2" />
                Upload New Assets
              </Button>

              <Separator />

              <div className="space-y-2">
                {uploadedAssets.map((asset) => (
                  <div key={asset.id} className="flex items-center justify-between p-2 bg-muted rounded-lg">
                    <div className="flex-1">
                      <p className="text-sm font-medium">{asset.name}</p>
                      <p className="text-xs text-muted-foreground">{asset.size}</p>
                    </div>
                    <Badge variant="outline">{asset.type}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Example Prompts */}
          <Card>
            <CardHeader>
              <CardTitle>Example Prompts</CardTitle>
              <CardDescription>
                Get inspired with these prompt examples
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {examplePrompts.map((example, index) => (
                <div
                  key={index}
                  className="p-3 bg-muted rounded-lg cursor-pointer hover:bg-muted/80 transition-colors"
                  onClick={() => setPrompt(example)}
                >
                  <p className="text-sm">{example}</p>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="mt-2 p-0 h-auto font-normal text-xs"
                  >
                    <Copy className="w-3 h-3 mr-1" />
                    Use this prompt
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}