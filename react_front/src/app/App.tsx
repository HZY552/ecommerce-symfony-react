import React from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from "../components/Header";
import Footer from "../components/Footer";
import HomeComponent from "../pages/HomeComponent";
import LoginComponent from "../pages/LoginComponent";

const App: React.FC = () => {

    return (
        <Router>
            <Header />
            <Routes>
                <Route path="/" element={<HomeComponent />} />
                <Route path="/login" element={<LoginComponent />} />
            </Routes>
            <Footer />
        </Router>
    );
};

export default App;
