import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CategoryForm from "./Component/CategoryForm";
import View from "./Component/View";
import TaskForm from "./Component/TaskForm";
import ViewTask from "./Component/ViewTask";
import Login from "./Component/Login";
import SignUp from "./Component/SignUp";
import HomePage from "./Component/HomePage";
import ProtectedRoute from "./route/ProtectedRoute";
import Profile from "./Component/Profile";
import { AuthProvider } from "./Context/AuthContext";

function App() {
  return (
    <>

     <AuthProvider>
       <BrowserRouter>
        <Routes>
          {/* <Route path="/" element={<CategoryForm />} />
          <Route path="/view" element={<View />} /> */}
                   {/* <Route path="/" element={<TaskForm />} />
                   <Route path="/view" element={<ViewTask />} /> */}
                     {/* <Route path="/" element={<SignUp />} /> */}
                     <Route path="/login" element={<Login />} />
                    <Route path="/homepage" element={
                      <ProtectedRoute>
                        <HomePage/>
                      </ProtectedRoute>
                    }/>
                    <Route path="/profile" element={
                      <ProtectedRoute>
                        <Profile/>
                      </ProtectedRoute>
                    }/>
                     <Route path="/signup" element={<SignUp/>}/>
                 
        </Routes>
      </BrowserRouter>
     </AuthProvider>
    </>
  );
}

export default App;
