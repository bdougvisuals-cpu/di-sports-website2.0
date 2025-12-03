import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Search, Image as ImageIcon, X } from "lucide-react";

export default function PhotoGalleryPicker({ onSelectPhoto }) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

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

  const filteredPhotos = uploadedPhotos.filter(photo => {
    if (!searchQuery) return true;
    const query = searchQuery.toLowerCase();
    return (
      photo.game?.toLowerCase().includes(query) ||
      photo.photographer?.toLowerCase().includes(query) ||
      photo.player_name?.toLowerCase().includes(query) ||
      photo.caption?.toLowerCase().includes(query)
    );
  });

  const handleSelect = (photo) => {
    onSelectPhoto(photo);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          className="gap-2"
          style={{ borderColor: '#3a3a3a', color: '#b4d6e0' }}
        >
          <ImageIcon className="w-4 h-4" />
          Insert Photo
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[80vh]" style={{ backgroundColor: '#1a1a1a', borderColor: '#2a2a2a' }}>
        <DialogHeader>
          <DialogTitle className="text-white">Insert Photo from Gallery</DialogTitle>
        </DialogHeader>
        
        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{ color: '#808185' }} />
          <Input
            placeholder="Search by game, photographer, player..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 text-white"
            style={{ backgroundColor: '#2a2a2a', borderColor: '#3a3a3a' }}
          />
        </div>

        {/* Photo Grid */}
        <div className="overflow-y-auto max-h-[50vh]">
          {filteredPhotos.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-2">
              {filteredPhotos.map((photo, index) => (
                <div
                  key={index}
                  onClick={() => handleSelect(photo)}
                  className="relative cursor-pointer rounded-lg overflow-hidden border-2 transition-all hover:scale-105 hover:border-[#b4d6e0]"
                  style={{ borderColor: '#3a3a3a', backgroundColor: '#2a2a2a' }}
                >
                  <img
                    src={photo.url}
                    alt={photo.caption || photo.game}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-2">
                    <p className="text-xs font-semibold text-white truncate">{photo.game}</p>
                    <p className="text-xs" style={{ color: '#808185' }}>By {photo.photographer}</p>
                    {photo.player_name && (
                      <p className="text-xs" style={{ color: '#b4d6e0' }}>{photo.player_name}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p style={{ color: '#808185' }}>No photos found.</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}