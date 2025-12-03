import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Upload, Loader2, X, Plus, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function PhotoUpload() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isUploading, setIsUploading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    photographer_name: "",
    game_name: "",
    event_date: new Date().toISOString().split('T')[0],
    sport_category: "Other",
    notes: "",
    photos: [
      { url: "", caption: "", player_name: "" },
      { url: "", caption: "", player_name: "" },
      { url: "", caption: "", player_name: "" }
    ]
  });

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.PhotoSubmission.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['photoSubmissions'] });
      setSubmitted(true);
      setTimeout(() => {
        navigate(createPageUrl("Home"));
      }, 2000);
    },
  });

  const handlePhotoUpload = async (e, index) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const result = await base44.integrations.Core.UploadFile({ file });
      const newPhotos = [...formData.photos];
      newPhotos[index].url = result.file_url;
      setFormData({...formData, photos: newPhotos});
    } catch (error) {
      console.error("Error uploading file:", error);
      alert("Failed to upload image. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const updatePhoto = (index, field, value) => {
    const newPhotos = [...formData.photos];
    newPhotos[index][field] = value;
    setFormData({...formData, photos: newPhotos});
  };

  const addPhoto = () => {
    if (formData.photos.length < 5) {
      setFormData({
        ...formData,
        photos: [...formData.photos, { url: "", caption: "", player_name: "" }]
      });
    }
  };

  const removePhoto = (index) => {
    if (formData.photos.length > 3) {
      const newPhotos = formData.photos.filter((_, i) => i !== index);
      setFormData({...formData, photos: newPhotos});
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate at least 3 photos have URLs
    const validPhotos = formData.photos.filter(p => p.url);
    if (validPhotos.length < 3) {
      alert("Please upload at least 3 photos");
      return;
    }

    // Submit only photos with URLs
    const submissionData = {
      ...formData,
      photos: validPhotos
    };

    createMutation.mutate(submissionData);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{backgroundColor: '#1a1a1a'}}>
        <Card className="max-w-md border-none" style={{backgroundColor: '#2a2a2a'}}>
          <CardContent className="pt-6 text-center">
            <CheckCircle className="w-16 h-16 mx-auto mb-4" style={{color: '#b4d6e0'}} />
            <h2 className="text-2xl font-bold text-white mb-2">Submission Successful!</h2>
            <p style={{color: '#808185'}}>Your photos have been submitted for review.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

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
          <h1 className="text-lg md:text-xl font-bold text-white">Submit Your Photos</h1>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6 md:py-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Photographer Info */}
          <Card className="border-none" style={{backgroundColor: '#2a2a2a'}}>
            <CardHeader>
              <CardTitle className="text-white">Photographer Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-white mb-2 block">Your Name *</Label>
                <Input
                  value={formData.photographer_name}
                  onChange={(e) => setFormData({...formData, photographer_name: e.target.value})}
                  required
                  className="text-white"
                  style={{backgroundColor: '#1a1a1a', borderColor: '#3a3a3a'}}
                />
              </div>
            </CardContent>
          </Card>

          {/* Event Info */}
          <Card className="border-none" style={{backgroundColor: '#2a2a2a'}}>
            <CardHeader>
              <CardTitle className="text-white">Event Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label className="text-white mb-2 block">Game/Event Name *</Label>
                <Input
                  value={formData.game_name}
                  onChange={(e) => setFormData({...formData, game_name: e.target.value})}
                  placeholder="e.g., Lakers vs Warriors"
                  required
                  className="text-white"
                  style={{backgroundColor: '#1a1a1a', borderColor: '#3a3a3a'}}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-white mb-2 block">Event Date</Label>
                  <Input
                    type="date"
                    value={formData.event_date}
                    onChange={(e) => setFormData({...formData, event_date: e.target.value})}
                    className="text-white"
                    style={{backgroundColor: '#1a1a1a', borderColor: '#3a3a3a'}}
                  />
                </div>

                <div>
                  <Label className="text-white mb-2 block">Sport Category</Label>
                  <Select value={formData.sport_category} onValueChange={(value) => setFormData({...formData, sport_category: value})}>
                    <SelectTrigger className="text-white" style={{backgroundColor: '#1a1a1a', borderColor: '#3a3a3a'}}>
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
              </div>

              <div>
                <Label className="text-white mb-2 block">Additional Notes</Label>
                <Textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  placeholder="Any additional context about the event..."
                  className="text-white"
                  style={{backgroundColor: '#1a1a1a', borderColor: '#3a3a3a'}}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>

          {/* Photos */}
          <Card className="border-none" style={{backgroundColor: '#2a2a2a'}}>
            <CardHeader>
              <CardTitle className="text-white">Upload Photos (3-5 required)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {formData.photos.map((photo, index) => (
                <div key={index} className="p-4 rounded-lg border" style={{backgroundColor: '#1a1a1a', borderColor: '#3a3a3a'}}>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-white">Photo {index + 1}</h4>
                    {formData.photos.length > 3 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removePhoto(index)}
                        className="text-red-400 hover:text-red-300"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label className="text-white mb-2 block">Upload Image *</Label>
                      <div className="flex items-center gap-3">
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handlePhotoUpload(e, index)}
                          disabled={isUploading}
                          className="text-white"
                          style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
                        />
                        {isUploading && (
                          <Loader2 className="w-5 h-5 animate-spin" style={{color: '#b4d6e0'}} />
                        )}
                      </div>
                      {photo.url && (
                        <img src={photo.url} alt={`Photo ${index + 1}`} className="mt-3 h-32 rounded-lg object-cover" />
                      )}
                    </div>

                    <div>
                      <Label className="text-white mb-2 block">Player/Subject Name</Label>
                      <Input
                        value={photo.player_name}
                        onChange={(e) => updatePhoto(index, 'player_name', e.target.value)}
                        placeholder="e.g., LeBron James"
                        className="text-white"
                        style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
                      />
                    </div>

                    <div>
                      <Label className="text-white mb-2 block">Caption/Description</Label>
                      <Textarea
                        value={photo.caption}
                        onChange={(e) => updatePhoto(index, 'caption', e.target.value)}
                        placeholder="Describe this photo..."
                        className="text-white"
                        style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
                        rows={2}
                      />
                    </div>
                  </div>
                </div>
              ))}

              {formData.photos.length < 5 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={addPhoto}
                  className="w-full"
                  style={{borderColor: '#3a3a3a', color: '#b4d6e0'}}
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Another Photo
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Submit */}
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
              disabled={createMutation.isPending}
              className="gap-2"
              style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}
            >
              {createMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4" />
                  Submit Photos
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}