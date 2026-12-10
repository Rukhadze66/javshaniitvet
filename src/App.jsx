import { BrowserRouter, Route, Routes } from "react-router";
import { LanguageProvider } from "./context/LanguageContext";
import BusinessLandingPage from "./pages/BusinessLandingPage";
import VenueDetailsPage from "./pages/VenueDetailsPage";

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Routes>
          <Route path="/venues/:id" element={<VenueDetailsPage />} />
          <Route path="*" element={<BusinessLandingPage />} />
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  );
}
