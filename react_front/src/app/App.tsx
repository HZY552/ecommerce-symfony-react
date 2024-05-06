import React, {useState} from 'react';
import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from "../components/Header";
import Footer from "../components/Footer";
import HomeComponent from "../pages/HomeComponent";
import LoginComponent from "../pages/LoginComponent";
import UserProfileComponent from "../pages/UserProfileComponent";
import ProtectedRoute from "../ProtectedRoute";
import RegisterComponent from "../pages/RegisterComponent";
import CategoryComponent from "../components/CategoryComponents";

const App: React.FC = () => {

    return (
        <Router>
            <Header />
            <Routes>
                <Route path="/" element={<HomeComponent />} />
                <Route path="/login" element={<LoginComponent />} />
                <Route path="/register" element={<RegisterComponent />} />
                <Route path="/user/profile" element={
                        <ProtectedRoute>
                            <UserProfileComponent/>
                        </ProtectedRoute>
                    } />
                <Route path="/category/:category/:subcategory" element={<CategoryComponent />}></Route>
            </Routes>
            <Footer />
        </Router>
    );
};

export default App;
