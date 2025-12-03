
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Home, Newspaper, Users, Menu, Plus, Upload, Images, Trophy } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import NewsletterSignup from "./components/layout/NewsletterSignup";
import { base44 } from "@/api/base44Client";

const baseNavigationItems = [
  {
    title: "Home",
    url: createPageUrl("Home"),
    icon: Home,
  },
  {
    title: "All Articles",
    url: createPageUrl("AllArticles"),
    icon: Newspaper,
  },
  {
    title: "Game Scores",
    url: createPageUrl("GameScores"),
    icon: Trophy,
  },
  {
    title: "About Our Team",
    url: createPageUrl("AboutTeam"),
    icon: Users,
  },
];

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const authenticated = await base44.auth.isAuthenticated();
        setIsAuthenticated(authenticated);
        if (authenticated) {
          const currentUser = await base44.auth.me();
          setUser(currentUser);
          setIsAdmin(currentUser?.role === 'admin');
          setUserType(currentUser?.user_type);
        }
      } catch (error) {
        setIsAuthenticated(false);
        setIsAdmin(false);
        setUserType(null);
      }
    };
    fetchUser();
  }, []);

  // Build navigation based on user type
  const navigationItems = [...baseNavigationItems];
  
  if (isAuthenticated) {
    // Photographers (or default users without a specific userType) see Photo Upload
    if (userType === 'photographer' || !userType) {
      navigationItems.push({
        title: "Photo Upload",
        url: createPageUrl("PhotoUpload"),
        icon: Upload,
      });
    }
    
    // Writers see Create Article
    if (userType === 'writer') {
      navigationItems.push({
        title: "Create Article",
        url: createPageUrl("ArticleEditor"),
        icon: Plus,
      });
    }

    // Editors see Photo Upload, Create Article, and Photo Management
    if (userType === 'editor') {
      navigationItems.push({
        title: "Photo Upload",
        url: createPageUrl("PhotoUpload"),
        icon: Upload,
      });
      navigationItems.push({
        title: "Create Article",
        url: createPageUrl("ArticleEditor"),
        icon: Plus,
      });
      navigationItems.push({
        title: "Photo Management",
        url: createPageUrl("PhotoManagement"),
        icon: Images,
      });
    }
  }
  
  // Admins see everything relevant to content creation
  if (isAdmin) {
    // Ensure Photo Upload is added if not already
    const photoUploadExists = navigationItems.some(item => item.title === "Photo Upload");
    if (!photoUploadExists) {
      navigationItems.push({
        title: "Photo Upload",
        url: createPageUrl("PhotoUpload"),
        icon: Upload,
      });
    }
    // Ensure Create Article is added if not already
    const createArticleExists = navigationItems.some(item => item.title === "Create Article");
    if (!createArticleExists) {
      navigationItems.push({
        title: "Create Article",
        url: createPageUrl("ArticleEditor"),
        icon: Plus,
      });
    }
    // Ensure Photo Management is added if not already
    const photoManagementExists = navigationItems.some(item => item.title === "Photo Management");
    if (!photoManagementExists) {
      navigationItems.push({
        title: "Photo Management",
        url: createPageUrl("PhotoManagement"),
        icon: Images,
      });
    }
  }

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full overflow-x-hidden" style={{backgroundColor: '#1a1a1a'}}>
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9615279284869789" crossOrigin="anonymous"></script>
        <style>{`
          :root {
            --primary: 210 64% 16%;
            --primary-foreground: 0 0% 100%;
            --accent: 196 39% 79%;
            --accent-foreground: 210 64% 16%;
            --light-blue: #b4d6e0;
            --grey: #808185;
            --dark-blue: #0f1f40;
          }
          
          @media (max-width: 768px) {
            body {
              overflow-x: hidden;
            }
          }
        `}</style>
        
        <Sidebar className="border-r" style={{borderColor: '#2a2a2a', backgroundColor: '#1a1a1a'}}>
          <SidebarHeader className="border-b p-4" style={{borderColor: '#2a2a2a', backgroundColor: '#1a1a1a'}}>
            <div className="flex items-center justify-center w-full">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6903cfc2b93ea184f4bfdb8b/322748fd4_DiSportslogo2.png"
                alt="DI Sports Agency Logo"
                className="w-full h-auto object-contain px-2"
              />
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-3" style={{backgroundColor: '#1a1a1a'}}>
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navigationItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        asChild 
                        className={`mb-1 rounded-lg transition-all duration-200 ${
                          location.pathname === item.url 
                            ? 'font-semibold' 
                            : ''
                        }`}
                        style={location.pathname === item.url ? {
                          backgroundColor: '#b4d6e0',
                          color: '#0f1f40'
                        } : {
                          color: '#b4d6e0',
                          backgroundColor: 'transparent'
                        }}
                      >
                        <Link to={item.url} className="flex items-center gap-3 px-3 py-3 hover:bg-gray-800/50 rounded-lg">
                          <item.icon className="w-5 h-5" />
                          <span>{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <div className="px-3 py-6 mt-auto">
              <NewsletterSignup />
            </div>
          </SidebarContent>
        </Sidebar>

        <main className="flex-1 flex flex-col min-w-0">
          <header className="border-b px-4 py-3 lg:hidden sticky top-0 z-10" style={{backgroundColor: '#1a1a1a', borderColor: '#2a2a2a'}}>
            <div className="flex items-center gap-3">
              <SidebarTrigger asChild>
                <button className="p-2 rounded-lg transition-colors duration-200 hover:bg-gray-800">
                  <Menu className="w-5 h-5" style={{color: '#ffffff'}} />
                </button>
              </SidebarTrigger>
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6903cfc2b93ea184f4bfdb8b/322748fd4_DiSportslogo2.png"
                alt="DI Sports Agency Logo"
                className="h-8 w-auto object-contain"
              />
            </div>
          </header>

          <div className="flex-1 overflow-x-hidden">
            {children}
          </div>

          <footer className="border-t mt-12 py-8" style={{backgroundColor: '#0f1f40', borderColor: '#1a2f5a'}}>
            <div className="max-w-7xl mx-auto px-4 md:px-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div>
                  <img 
                    src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6903cfc2b93ea184f4bfdb8b/322748fd4_DiSportslogo2.png"
                    alt="DI Sports Agency"
                    className="h-12 mb-4"
                  />
                  <p className="text-sm" style={{color: '#b4d6e0'}}>
                    Your premier source for sports photography and breaking news
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-3 text-white">Quick Links</h4>
                  <ul className="space-y-2 text-sm" style={{color: '#b4d6e0'}}>
                    {navigationItems.map((item) => (
                      <li key={item.title}>
                        <Link to={item.url} className="hover:underline">
                          {item.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:hidden">
                  <NewsletterSignup />
                </div>
              </div>
              <div className="border-t pt-6 text-center text-sm" style={{borderColor: '#1a2f5a', color: '#808185'}}>
                <p>© {new Date().getFullYear()} DI Sports Agency. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </SidebarProvider>
  );
}
