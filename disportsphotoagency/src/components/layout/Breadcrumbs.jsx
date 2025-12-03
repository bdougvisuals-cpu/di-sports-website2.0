import React from "react";
import { ChevronRight, Home } from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function Breadcrumbs({ items }) {
  return (
    <nav className="flex items-center gap-2 text-sm mb-4" style={{color: '#808185'}}>
      <Link 
        to={createPageUrl("Home")} 
        className="flex items-center gap-1 hover:underline"
        style={{color: '#b4d6e0'}}
      >
        <Home className="w-4 h-4" />
        <span>Home</span>
      </Link>
      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight className="w-4 h-4" />
          {item.url ? (
            <Link to={item.url} className="hover:underline" style={{color: '#b4d6e0'}}>
              {item.label}
            </Link>
          ) : (
            <span className="text-white">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}