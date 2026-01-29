import React from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import LogoutSection from "../LogoutSection";
import SeeAll from "./SeeAll";
import CreateUser from "./CreateUser";
import UsersList from "./UsersList";

function App() {
  const navigate = useNavigate();
  useEffect(() => {
    if (!localStorage.getItem("token")) {
      navigate("");
    }
  });
}
export default function DashboardSection() {
  return (
    <>
      <nav className="flex justify-between items-center p-6 bg-slate-900 text-white shadow-lg">
        <div className="text-2xl font-bold text-blue-400">Dash</div>
        <LogoutSection />
      </nav>

      <nav className="btn btn-primary">
        <SeeAll />
      </nav>

      <nav>
        <CreateUser />
      </nav>
      
    </>
  );
}
