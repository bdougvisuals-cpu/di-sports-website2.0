import Layout from "./Layout.jsx";

import Home from "./Home";

import ArticleDetail from "./ArticleDetail";

import AllArticles from "./AllArticles";

import AboutTeam from "./AboutTeam";

import PhotoGalleries from "./PhotoGalleries";

import GalleryDetail from "./GalleryDetail";

import AuthorProfile from "./AuthorProfile";

import ArticleEditor from "./ArticleEditor";

import LiveScores from "./LiveScores";

import PhotoUpload from "./PhotoUpload";

import PhotoManagement from "./PhotoManagement";

import GameScores from "./GameScores";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Home: Home,
    
    ArticleDetail: ArticleDetail,
    
    AllArticles: AllArticles,
    
    AboutTeam: AboutTeam,
    
    PhotoGalleries: PhotoGalleries,
    
    GalleryDetail: GalleryDetail,
    
    AuthorProfile: AuthorProfile,
    
    ArticleEditor: ArticleEditor,
    
    LiveScores: LiveScores,
    
    PhotoUpload: PhotoUpload,
    
    PhotoManagement: PhotoManagement,
    
    GameScores: GameScores,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Home />} />
                
                
                <Route path="/Home" element={<Home />} />
                
                <Route path="/ArticleDetail" element={<ArticleDetail />} />
                
                <Route path="/AllArticles" element={<AllArticles />} />
                
                <Route path="/AboutTeam" element={<AboutTeam />} />
                
                <Route path="/PhotoGalleries" element={<PhotoGalleries />} />
                
                <Route path="/GalleryDetail" element={<GalleryDetail />} />
                
                <Route path="/AuthorProfile" element={<AuthorProfile />} />
                
                <Route path="/ArticleEditor" element={<ArticleEditor />} />
                
                <Route path="/LiveScores" element={<LiveScores />} />
                
                <Route path="/PhotoUpload" element={<PhotoUpload />} />
                
                <Route path="/PhotoManagement" element={<PhotoManagement />} />
                
                <Route path="/GameScores" element={<GameScores />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}