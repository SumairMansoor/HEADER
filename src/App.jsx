import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import PersonDetails from "./pages/PersonDetails";
import Navbar from "./components/Navbar";

import Blog from "./pages/Blog";
import Resources from "./pages/Resources";
import FreeTools from "./pages/FreeTools";
import Solutions from "./pages/Solutions";
import AboutUs from "./pages/AboutUs";
import NotFoundPage from "./pages/NotFoundPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/person/:id" element={<PersonDetails />} />
        <Route path="/blog" element={<Blog />} />
        <Route
          path="/resources"
          element={
            <ProtectedRoute>
              <Resources />
            </ProtectedRoute>
          }
        />
        <Route path="/free-tools" element={<FreeTools />} />
        <Route path="/solutions" element={<Solutions />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/loginpage" element={<LoginPage />} />
        <Route path="/signuppage" element={<SignupPage />} />
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  );
}

export default App;
