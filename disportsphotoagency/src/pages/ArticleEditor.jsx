import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Save, Loader2, Upload, Link as LinkIcon, Image as ImageIcon, Check, Clock, FileText, Send } from "lucide-react";
import PhotoGalleryPicker from "../components/editor/PhotoGalleryPicker";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

export default function ArticleEditor() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [articleId, setArticleId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [imageUploadMethod, setImageUploadMethod] = useState("url");
  const [selectedUploadedPhoto, setSelectedUploadedPhoto] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    content: "",
    image_url: "",
    photo_credit: "",
    photo_caption: "",
    category: "Other",
    author_name: "",
    featured: false,
    trending: false,
    published_date: new Date().toISOString(),
    scheduled_date: "",
    status: "draft",
    reading_time: 5,
    tags: [],
    pull_quote: "",
    stat_highlight: "",
    premium: false,
  });

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const id = urlParams.get('id');
    if (id) {
      setArticleId(id);
    }
  }, []);

  const { data: articles } = useQuery({
    queryKey: ['articles'],
    queryFn: () => base44.entities.NewsArticle.list("-published_date"),
    initialData: [],
  });

  const { data: authors } = useQuery({
    queryKey: ['authors'],
    queryFn: () => base44.entities.Author.list(),
    initialData: [],
  });

  const { data: photoSubmissions } = useQuery({
    queryKey: ['photoSubmissions'],
    queryFn: () => base44.entities.PhotoSubmission.list("-created_date"),
    initialData: [],
  });

  // Flatten all photos from approved submissions
  const uploadedPhotos = photoSubmissions
    .filter(submission => submission.status === 'approved')
    .flatMap(submission => 
      submission.photos.map(photo => ({
        ...photo,
        photographer: submission.photographer_name,
        game: submission.game_name,
        submissionId: submission.id
      }))
    );

  useEffect(() => {
    if (articleId && articles.length > 0) {
      const article = articles.find(a => a.id === articleId);
      if (article) {
        setFormData({
          title: article.title || "",
          subtitle: article.subtitle || "",
          content: article.content || "",
          image_url: article.image_url || "",
          photo_credit: article.photo_credit || "",
          photo_caption: article.photo_caption || "",
          category: article.category || "Other",
          author_name: article.author_name || "",
          author_id: article.author_id || "",
          featured: article.featured || false,
          trending: article.trending || false,
          published_date: article.published_date || new Date().toISOString(),
          scheduled_date: article.scheduled_date || "",
          status: article.status || "draft",
          reading_time: article.reading_time || 5,
          tags: article.tags || [],
          pull_quote: article.pull_quote || "",
          stat_highlight: article.stat_highlight || "",
          premium: article.premium || false,
        });
        // Restore existing logic for image upload method selection based on article image_url
        if (article.image_url) {
          const matchingPhoto = uploadedPhotos.find(p => p.url === article.image_url);
          if (matchingPhoto) {
            setImageUploadMethod("uploaded");
            setSelectedUploadedPhoto(article.image_url);
          } else if (article.image_url.startsWith("http")) {
            setImageUploadMethod("url");
          } else {
            setImageUploadMethod("upload");
          }
        }
      }
    }
  }, [articleId, articles]);

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.NewsArticle.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
      navigate(createPageUrl("Home"));
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => base44.entities.NewsArticle.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['articles'] });
      navigate(createPageUrl("ArticleDetail") + `?id=${articleId}`);
    },
  });

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const result = await base44.integrations.Core.UploadFile({ file });
      setFormData({...formData, image_url: result.file_url, photo_credit: "", photo_caption: ""});
      setSelectedUploadedPhoto(null);
    } catch (error) {
      console.error("Error uploading file:", error);
      alert("Failed to upload image. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const handleSelectUploadedPhoto = (photo) => {
    setSelectedUploadedPhoto(photo.url);
    setFormData({
      ...formData, 
      image_url: photo.url,
      photo_credit: photo.photographer,
      photo_caption: photo.caption || ""
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      if (articleId) {
        await updateMutation.mutateAsync({ id: articleId, data: formData });
      } else {
        await createMutation.mutateAsync(formData);
      }
    } finally {
      setIsSaving(false);
    }
  };

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'indent': '-1'}, { 'indent': '+1' }],
      ['link'],
      [{ 'align': [] }],
      ['clean']
    ],
  };

  const formatDateForInput = (isoDate) => {
    if (!isoDate) return '';
    const date = new Date(isoDate);
    const offset = date.getTimezoneOffset();
    const localDate = new Date(date.getTime() - (offset * 60 * 1000));
    return localDate.toISOString().slice(0, 16);
  };

  return (
    <div className="min-h-screen" style={{backgroundColor: '#1a1a1a'}}>
      {/* Header */}
      <div className="border-b sticky top-0 z-10" style={{backgroundColor: '#222222', borderColor: '#2a2a2a'}}>
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-3 md:py-4 flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => navigate(createPageUrl("Home"))}
            className="gap-2 hover:bg-gray-800 text-sm md:text-base"
            style={{color: '#b4d6e0'}}
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <h1 className="text-lg md:text-xl font-bold text-white">
            {articleId ? 'Edit Article' : 'Create New Article'}
          </h1>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <Label className="text-white mb-2 block">Title *</Label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              required
              className="text-white"
              style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
            />
          </div>

          {/* Subtitle */}
          <div>
            <Label className="text-white mb-2 block">Subtitle</Label>
            <Textarea
              value={formData.subtitle}
              onChange={(e) => setFormData({...formData, subtitle: e.target.value})}
              className="text-white"
              style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
              rows={2}
            />
          </div>

          {/* Content - Rich Text Editor */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-white">Content *</Label>
              <PhotoGalleryPicker 
                onSelectPhoto={(photo) => {
                  const imgHtml = `<p><img src="${photo.url}" alt="${photo.caption || ''}" style="max-width: 100%; height: auto; border-radius: 8px;" /></p><p style="font-size: 12px; color: #808185;">📸 ${photo.photographer}${photo.caption ? ` - ${photo.caption}` : ''}</p>`;
                  setFormData({...formData, content: formData.content + imgHtml});
                }}
              />
            </div>
            <div className="bg-white rounded-lg">
              <ReactQuill
                theme="snow"
                value={formData.content}
                onChange={(value) => setFormData({...formData, content: value})}
                modules={modules}
                className="h-64 mb-12"
              />
            </div>
          </div>

          {/* Image Upload/URL/Uploaded Photos */}
          <div>
            <Label className="text-white mb-2 block">Article Image *</Label>
            <Tabs value={imageUploadMethod} onValueChange={setImageUploadMethod} className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-4" style={{backgroundColor: '#2a2a2a'}}>
                <TabsTrigger 
                  value="url"
                  style={imageUploadMethod === "url" ? {backgroundColor: '#b4d6e0', color: '#0f1f40'} : {color: '#b4d6e0'}}
                >
                  <LinkIcon className="w-4 h-4 mr-2" />
                  Image URL
                </TabsTrigger>
                <TabsTrigger 
                  value="upload"
                  style={imageUploadMethod === "upload" ? {backgroundColor: '#b4d6e0', color: '#0f1f40'} : {color: '#b4d6e0'}}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload File
                </TabsTrigger>
                <TabsTrigger 
                  value="uploaded"
                  style={imageUploadMethod === "uploaded" ? {backgroundColor: '#b4d6e0', color: '#0f1f40'} : {color: '#b4d6e0'}}
                >
                  <ImageIcon className="w-4 h-4 mr-2" />
                  Uploaded Photos
                </TabsTrigger>
              </TabsList>

              <TabsContent value="url">
                <Input
                  value={formData.image_url}
                  onChange={(e) => setFormData({...formData, image_url: e.target.value, photo_credit: "", photo_caption: ""})}
                  placeholder="https://example.com/image.jpg"
                  required
                  className="text-white"
                  style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
                />
              </TabsContent>

              <TabsContent value="upload">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      disabled={isUploading}
                      className="text-white"
                      style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
                    />
                    {isUploading && (
                      <Loader2 className="w-5 h-5 animate-spin" style={{color: '#b4d6e0'}} />
                    )}
                  </div>
                  {formData.image_url && imageUploadMethod === "upload" && (
                    <p className="text-sm" style={{color: '#808185'}}>
                      ✓ Image uploaded successfully
                    </p>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="uploaded">
                {uploadedPhotos.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-h-96 overflow-y-auto p-2">
                    {uploadedPhotos.map((photo, index) => (
                      <div
                        key={index}
                        onClick={() => handleSelectUploadedPhoto(photo)}
                        className="relative cursor-pointer rounded-lg overflow-hidden border-2 transition-all hover:scale-105"
                        style={{
                          borderColor: selectedUploadedPhoto === photo.url ? '#b4d6e0' : '#3a3a3a',
                          backgroundColor: '#2a2a2a'
                        }}
                      >
                        <img
                          src={photo.url}
                          alt={photo.caption || photo.game}
                          className="w-full h-32 object-cover"
                        />
                        {selectedUploadedPhoto === photo.url && (
                          <div className="absolute top-2 right-2 rounded-full p-1" style={{backgroundColor: '#b4d6e0'}}>
                            <Check className="w-4 h-4" style={{color: '#0f1f40'}} />
                          </div>
                        )}
                        <div className="p-2">
                          <p className="text-xs font-semibold text-white truncate">{photo.game}</p>
                          <p className="text-xs" style={{color: '#808185'}}>By {photo.photographer}</p>
                          {photo.player_name && (
                            <p className="text-xs" style={{color: '#b4d6e0'}}>{photo.player_name}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-sm" style={{color: '#808185'}}>
                      No approved photos available. Photos must be submitted and approved first.
                    </p>
                  </div>
                )}
              </TabsContent>
            </Tabs>

            {formData.image_url && (
              <div className="mt-4 space-y-3">
                <img src={formData.image_url} alt="Preview" className="h-48 rounded-lg object-cover" />
                {formData.photo_credit && (
                  <div className="p-3 rounded-lg" style={{backgroundColor: '#2a2a2a'}}>
                    <p className="text-sm" style={{color: '#b4d6e0'}}>
                      📸 Photo by: <span className="font-semibold text-white">{formData.photo_credit}</span>
                    </p>
                    {formData.photo_caption && (
                      <p className="text-xs mt-1" style={{color: '#808185'}}>
                        {formData.photo_caption}
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Category */}
          <div>
            <Label className="text-white mb-2 block">Category *</Label>
            <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
              <SelectTrigger className="text-white" style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="NFL">NFL</SelectItem>
                <SelectItem value="NBA">NBA</SelectItem>
                <SelectItem value="College Basketball">College Basketball</SelectItem>
                <SelectItem value="College Football">College Football</SelectItem>
                <SelectItem value="MLB">MLB</SelectItem>
                <SelectItem value="Soccer">Soccer</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Author */}
          <div>
            <Label className="text-white mb-2 block">Author Name</Label>
            <Input
              value={formData.author_name}
              onChange={(e) => setFormData({...formData, author_name: e.target.value})}
              placeholder="Your name"
              className="text-white"
              style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
            />
          </div>

            {/* Status Selection */}
          <div>
            <Label className="text-white mb-2 block">Article Status</Label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setFormData({...formData, status: "draft", scheduled_date: ""})}
                className="p-4 rounded-lg border-2 flex flex-col items-center gap-2 transition-all"
                style={{
                  backgroundColor: formData.status === "draft" ? '#b4d6e0' : '#2a2a2a',
                  borderColor: formData.status === "draft" ? '#b4d6e0' : '#3a3a3a',
                  color: formData.status === "draft" ? '#0f1f40' : '#b4d6e0'
                }}
              >
                <FileText className="w-5 h-5" />
                <span className="text-sm font-medium">Draft</span>
              </button>
              <button
                type="button"
                onClick={() => setFormData({...formData, status: "scheduled"})}
                className="p-4 rounded-lg border-2 flex flex-col items-center gap-2 transition-all"
                style={{
                  backgroundColor: formData.status === "scheduled" ? '#b4d6e0' : '#2a2a2a',
                  borderColor: formData.status === "scheduled" ? '#b4d6e0' : '#3a3a3a',
                  color: formData.status === "scheduled" ? '#0f1f40' : '#b4d6e0'
                }}
              >
                <Clock className="w-5 h-5" />
                <span className="text-sm font-medium">Schedule</span>
              </button>
              <button
                type="button"
                onClick={() => setFormData({...formData, status: "published", published_date: new Date().toISOString(), scheduled_date: ""})}
                className="p-4 rounded-lg border-2 flex flex-col items-center gap-2 transition-all"
                style={{
                  backgroundColor: formData.status === "published" ? '#b4d6e0' : '#2a2a2a',
                  borderColor: formData.status === "published" ? '#b4d6e0' : '#3a3a3a',
                  color: formData.status === "published" ? '#0f1f40' : '#b4d6e0'
                }}
              >
                <Send className="w-5 h-5" />
                <span className="text-sm font-medium">Publish Now</span>
              </button>
            </div>
          </div>

          {/* Scheduled Date (only shown when scheduled) */}
          {formData.status === "scheduled" && (
            <div>
              <Label className="text-white mb-2 block">Schedule Publish Date & Time *</Label>
              <Input
                type="datetime-local"
                value={formatDateForInput(formData.scheduled_date)}
                onChange={(e) => setFormData({...formData, scheduled_date: new Date(e.target.value).toISOString()})}
                required
                className="text-white"
                style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
              />
            </div>
          )}

          {/* Published Date (only shown when published) */}
          {formData.status === "published" && (
            <div>
              <Label className="text-white mb-2 block">Published Date & Time</Label>
              <Input
                type="datetime-local"
                value={formatDateForInput(formData.published_date)}
                onChange={(e) => setFormData({...formData, published_date: new Date(e.target.value).toISOString()})}
                className="text-white"
                style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
              />
            </div>
          )}

          <div>
            <Label className="text-white mb-2 block">Reading Time (minutes)</Label>
            <Input
              type="number"
              value={formData.reading_time}
              onChange={(e) => setFormData({...formData, reading_time: parseInt(e.target.value)})}
              className="text-white"
              style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
            />
          </div>

          <div>
            <Label className="text-white mb-2 block">Pull Quote (Optional)</Label>
            <Textarea
              value={formData.pull_quote}
              onChange={(e) => setFormData({...formData, pull_quote: e.target.value})}
              className="text-white"
              style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
              rows={2}
            />
          </div>

          <div>
            <Label className="text-white mb-2 block">Stat Highlight (Optional)</Label>
            <Input
              value={formData.stat_highlight}
              onChange={(e) => setFormData({...formData, stat_highlight: e.target.value})}
              placeholder="e.g., 45.6: Points per game average"
              className="text-white"
              style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
            />
          </div>

          <div>
            <Label className="text-white mb-2 block">Tags (comma-separated)</Label>
            <Input
              value={formData.tags.join(', ')}
              onChange={(e) => setFormData({...formData, tags: e.target.value.split(',').map(t => t.trim()).filter(t => t)})}
              placeholder="e.g., playoffs, championship, breaking"
              className="text-white"
              style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center justify-between p-4 rounded-lg" style={{backgroundColor: '#2a2a2a'}}>
              <Label className="text-white">Featured</Label>
              <Switch
                checked={formData.featured}
                onCheckedChange={(checked) => setFormData({...formData, featured: checked})}
              />
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg" style={{backgroundColor: '#2a2a2a'}}>
              <Label className="text-white">Trending</Label>
              <Switch
                checked={formData.trending}
                onCheckedChange={(checked) => setFormData({...formData, trending: checked})}
              />
            </div>
            <div className="flex items-center justify-between p-4 rounded-lg" style={{backgroundColor: '#2a2a2a'}}>
              <Label className="text-white">Premium</Label>
              <Switch
                checked={formData.premium}
                onCheckedChange={(checked) => setFormData({...formData, premium: checked})}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(createPageUrl("Home"))}
              className="text-white"
              style={{borderColor: '#3a3a3a'}}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSaving}
              className="gap-2"
              style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}
            >
              {isSaving ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  {formData.status === "draft" ? "Save Draft" : 
                   formData.status === "scheduled" ? "Schedule Article" : 
                   articleId ? "Update Article" : "Publish Article"}
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}