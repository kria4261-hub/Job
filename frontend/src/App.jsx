import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Login from './Components/Login'
import Register from './Components/Register'
import Dashboard from './Components/Dashboard'

function ProtectedRoute({children}){
  return localStorage.getItem("access")? children: <Navigate to='/login' replace />;
}

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />}  />
          <Route path='/*' element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
