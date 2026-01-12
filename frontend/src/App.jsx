import { BrowserRouter, Routes, Route } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";

import Home from "./pages/Home";
import Login from "./pages/Login";
import CloudSetup from "./pages/CloudSetup";
import Dashboard from "./pages/Dashboard";
import ViewPatient from "./pages/ViewPatient";

function App() {
  return (
    <GoogleOAuthProvider clientId="1027444956476-n8t2s90kn9k8vc27o7d08oh6509l93tf.apps.googleusercontent.com">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cloud-setup" element={<CloudSetup />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/patient/:id" element={<ViewPatient/>} />
        </Routes>
      </BrowserRouter>
    </GoogleOAuthProvider>
  );
}

export default App;
