import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from '/Login'
import Dashboard from '/Dashboard';
import ProtectedRoute from './'

function App() {
    const[isAuth, setAuth] =useState(false)
    return(
        <div>
            <Router>
                <Routes>
                      <Route path="/about" element={
                        <ProtectedRoute isAuth=
                      }
                </Routes>
            </Router>
        </div>
    )
}