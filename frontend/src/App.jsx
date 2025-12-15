import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./LoginPage";
import ProfilePage from "./ProfilePage";
// import AdminDashboard from "./AdminDashboard";
import NavBar from "./NavBar";
import { useAuth } from "./AuthContext.jsx"
import SignupPage from "./signup.jsx"
import DetailPage from "./Details.jsx"

function ProtectedRoute({ children, requiredRole }) {
    const { user } = useAuth();

    if (!user) return <Navigate to="/login" />;
    if (requiredRole && user.role !== requiredRole) return <h2>Not Authorized</h2>;

    return children;
}

export default function App() {
    return (
        <BrowserRouter>
            <NavBar />
            <Routes>
                <Route path="/login" element={<LoginPage/> } />
                <Route path="/signup" element = {<SignupPage/> } />
                <Route path = "/details" element = {<DetailPage/> } />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <ProfilePage />
                        </ProtectedRoute>
                    }
                />
                {/*<Route*/}
                {/*    path="/admin"*/}
                {/*    element={*/}
                {/*        <ProtectedRoute requiredRole="admin">*/}
                {/*            <AdminDashboard />*/}
                {/*        </ProtectedRoute>*/}
                {/*    }*/}
                {/*/>*/}
                <Route path="*" element={<Navigate to="/login" />} />

            </Routes>
        </BrowserRouter>
    );
}
