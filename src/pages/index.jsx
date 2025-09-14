import Layout from "./Layout.jsx";

import App from "./App";

import Settings from "./Settings";

import Dashboard from "./Dashboard";

import Practice from "./Practice";

import Review from "./Review";

import Skills from "./Skills";

import Achievements from "./Achievements";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    App: App,
    
    Settings: Settings,
    
    Dashboard: Dashboard,
    
    Practice: Practice,
    
    Review: Review,
    
    Skills: Skills,
    
    Achievements: Achievements,
    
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
                
                    <Route path="/" element={<App />} />
                
                
                <Route path="/App" element={<App />} />
                
                <Route path="/Settings" element={<Settings />} />
                
                <Route path="/Dashboard" element={<Dashboard />} />
                
                <Route path="/Practice" element={<Practice />} />
                
                <Route path="/Review" element={<Review />} />
                
                <Route path="/Skills" element={<Skills />} />
                
                <Route path="/Achievements" element={<Achievements />} />
                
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