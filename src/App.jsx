import { BrowserRouter, Route, Routes } from "react-router-dom";
import LoginSection from "./components/LoginSection";
import LogoutSection from "./components/LogoutSection";
import DashboardSection from "./components/Dashboard/DashboardSection";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/Login" element={<LoginSection />} />
        <Route path="" element={<DashboardSection />} />
      </Routes>
    </BrowserRouter>
   
  );
}

export default App;
