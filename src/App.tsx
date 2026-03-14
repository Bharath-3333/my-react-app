import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Settings from "./pages/Settings";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

function AdminLayout() {

  return (
    <div style={{display:"flex"}}>
      <Sidebar />

      <div style={{flex:1}}>
        <Navbar />

        <div style={{padding:"20px"}}>
          <Routes>
            <Route path="/" element={<Dashboard/>}/>
            <Route path="/users" element={<Users/>}/>
            <Route path="/settings" element={<Settings/>}/>
          </Routes>
        </div>
      </div>
    </div>
  )
}

function ProtectedRoute({ children }: { children: React.ReactNode }){

  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if(!isLoggedIn){
    return <Navigate to="/login"/>
  }

  return children
}

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/login" element={<Login/>} />

        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <AdminLayout/>
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  )
}

export default App