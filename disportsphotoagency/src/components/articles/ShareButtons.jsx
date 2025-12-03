import React from "react";
import { Facebook, Twitter, Linkedin, Link as LinkIcon, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ShareButtons({ url, title, description }) {
  const shareUrl = url || window.location.href;
  const shareTitle = encodeURIComponent(title || "");
  const shareDesc = encodeURIComponent(description || "");

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    alert("Link copied to clipboard!");
  };

  const shareLinks = [
    {
      name: "Twitter",
      icon: Twitter,
      url: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`,
      color: "#1DA1F2"
    },
    {
      name: "Facebook",
      icon: Facebook,
      url: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
      color: "#4267B2"
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
      color: "#0077B5"
    },
    {
      name: "Email",
      icon: Mail,
      url: `mailto:?subject=${shareTitle}&body=${shareDesc}%20${shareUrl}`,
      color: "#808185"
    }
  ];

  return (
    <div className="flex items-center gap-3 py-6 border-y my-6" style={{borderColor: '#2a2a2a'}}>
      <span className="text-sm font-semibold" style={{color: '#808185'}}>Share:</span>
      <div className="flex items-center gap-2">
        {shareLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
            title={`Share on ${link.name}`}
          >
            <link.icon className="w-5 h-5" style={{color: link.color}} />
          </a>
        ))}
        <button
          onClick={handleCopyLink}
          className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
          title="Copy link"
        >
          <LinkIcon className="w-5 h-5" style={{color: '#b4d6e0'}} />
        </button>
      </div>
    </div>
  );
}