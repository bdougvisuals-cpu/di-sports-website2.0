import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Download, Search, Calendar, User, Image as ImageIcon, CheckCircle, XCircle, Clock } from "lucide-react";
import { format } from "date-fns";
import { Skeleton } from "@/components/ui/skeleton";

export default function PhotoManagement() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const { data: photoSubmissions, isLoading } = useQuery({
    queryKey: ['photoSubmissions'],
    queryFn: () => base44.entities.PhotoSubmission.list("-created_date"),
    initialData: [],
  });

  const filteredSubmissions = photoSubmissions.filter(submission => {
    const matchesSearch = !searchQuery || 
      submission.photographer_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      submission.game_name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || submission.status === statusFilter;
    const matchesCategory = categoryFilter === "all" || submission.sport_category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleDownloadPhoto = (photoUrl, fileName) => {
    const link = document.createElement('a');
    link.href = photoUrl;
    link.download = fileName;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadAll = (submission) => {
    submission.photos.forEach((photo, index) => {
      setTimeout(() => {
        const fileName = `${submission.game_name.replace(/\s+/g, '_')}_${index + 1}.jpg`;
        handleDownloadPhoto(photo.url, fileName);
      }, index * 500);
    });
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { icon: Clock, color: '#f59e0b', label: 'Pending' },
      approved: { icon: CheckCircle, color: '#10b981', label: 'Approved' },
      rejected: { icon: XCircle, color: '#ef4444', label: 'Rejected' }
    };
    const config = statusConfig[status] || statusConfig.pending;
    const Icon = config.icon;
    
    return (
      <Badge style={{ backgroundColor: config.color, color: 'white' }}>
        <Icon className="w-3 h-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="min-h-screen p-4 md:p-6" style={{backgroundColor: '#1a1a1a'}}>
        <div className="max-w-7xl mx-auto">
          <Skeleton className="h-12 w-64 mb-6" style={{backgroundColor: '#2a2a2a'}} />
          <div className="grid gap-6">
            {Array(3).fill(0).map((_, i) => (
              <Skeleton key={i} className="h-64" style={{backgroundColor: '#2a2a2a'}} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-6" style={{backgroundColor: '#1a1a1a'}}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 md:mb-8">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-2 text-white">
            Photo Management
          </h1>
          <p className="text-sm md:text-base" style={{color: '#b4d6e0'}}>
            View and download photos submitted by photographers
          </p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4" style={{color: '#808185'}} />
            <Input
              type="text"
              placeholder="Search by photographer or game..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 text-white"
              style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}
            />
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="text-white" style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}>
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="rejected">Rejected</SelectItem>
            </SelectContent>
          </Select>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="text-white" style={{backgroundColor: '#2a2a2a', borderColor: '#3a3a3a'}}>
              <SelectValue placeholder="Filter by sport" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Sports</SelectItem>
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

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm" style={{color: '#808185'}}>
            {filteredSubmissions.length} submission{filteredSubmissions.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Submissions */}
        {filteredSubmissions.length > 0 ? (
          <div className="space-y-6">
            {filteredSubmissions.map((submission) => (
              <Card key={submission.id} className="border-none" style={{backgroundColor: '#2a2a2a'}}>
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <CardTitle className="text-white text-lg md:text-xl">
                          {submission.game_name}
                        </CardTitle>
                        {getStatusBadge(submission.status)}
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm" style={{color: '#808185'}}>
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>{submission.photographer_name}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{format(new Date(submission.event_date), "MMM d, yyyy")}</span>
                        </div>
                        <Badge style={{backgroundColor: '#1a1a1a', color: '#b4d6e0'}}>
                          {submission.sport_category}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <ImageIcon className="w-4 h-4" />
                          <span>{submission.photos.length} photos</span>
                        </div>
                      </div>
                      {submission.notes && (
                        <p className="mt-2 text-sm" style={{color: '#b4d6e0'}}>
                          <strong>Notes:</strong> {submission.notes}
                        </p>
                      )}
                    </div>
                    <Button
                      onClick={() => handleDownloadAll(submission)}
                      className="gap-2 whitespace-nowrap"
                      style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}
                    >
                      <Download className="w-4 h-4" />
                      Download All
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {submission.photos.map((photo, index) => (
                      <div
                        key={index}
                        className="group relative rounded-lg overflow-hidden"
                        style={{backgroundColor: '#1a1a1a'}}
                      >
                        <div className="relative h-48">
                          <img
                            src={photo.url}
                            alt={photo.caption || `Photo ${index + 1}`}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <Button
                              onClick={() => handleDownloadPhoto(photo.url, `${submission.game_name.replace(/\s+/g, '_')}_${index + 1}.jpg`)}
                              size="sm"
                              className="gap-2"
                              style={{backgroundColor: '#b4d6e0', color: '#0f1f40'}}
                            >
                              <Download className="w-4 h-4" />
                              Download
                            </Button>
                          </div>
                        </div>
                        <div className="p-3">
                          {photo.player_name && (
                            <p className="text-sm font-semibold text-white mb-1">
                              {photo.player_name}
                            </p>
                          )}
                          {photo.caption && (
                            <p className="text-xs line-clamp-2" style={{color: '#808185'}}>
                              {photo.caption}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg" style={{color: '#808185'}}>
              No photo submissions found matching your filters.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}