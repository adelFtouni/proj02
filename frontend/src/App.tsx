import { Navigate, Route, Routes } from "react-router-dom";

import SignUpPage from "./pages/SignUpPage";
import SignInPage from "./pages/SignInPage";
import DashboardPage from "./pages/DashboardPage";

function App() {
    return (
        <Routes>
            <Route
                path="/"
                element={<Navigate to="/signin" replace />}
            />

            <Route
                path="/signup"
                element={<SignUpPage />}
            />

            <Route
                path="/signin"
                element={<SignInPage />}
            />

            <Route
                path="/dashboard"
                element={<DashboardPage />}
            />
        </Routes>
    );
}

export default App;