import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Profilepage from "./Profilepage.jsx"
import NavBar from "./NavBar";
import { useAuth } from "./AuthContext.jsx";
import { ThemeProvider } from "react-bootstrap";
import LoginPage from "./LoginPage"; // <-- FIX
import Home from "./Home.jsx";
import Details from "./Details.jsx";
import Submission from "./Submission.jsx";
import "bootstrap/dist/css/bootstrap.min.css";
import SignupPage from "./signup.jsx"
function ProtectedRoute({ children, requiredRole }) {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (requiredRole && user.role !== requiredRole) {
        return <h2>Not Authorized</h2>;
    }

    return children;
}

export default function App() {
    return (
        <BrowserRouter>
            <NavBar />
            <div className="container">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/details" element={<Details />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignupPage />} />
                    <Route
                        path="/submission"
                        element={
                            <ProtectedRoute requiredRole="user">
                                <Submission />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute requiredRole="admin">
                                <Profilepage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/user"
                        element={
                            <ProtectedRoute requiredRole="user">
                                <Profilepage />
                            </ProtectedRoute>
                        }
                    />
                    {/* fallback */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}
