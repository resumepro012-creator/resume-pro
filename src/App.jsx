import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Components/Layout.jsx";
import HomePage from "./Components/HomePage.jsx";
import SignupPage from "./Components/SignupPage.jsx";
import SimpleLoginCard from "./Components/SimpleLoginCard.jsx";
import About from "./Components/About.jsx";
import Contact from "./Components/Contact.jsx";

// ✅ Define all routes
const router = createBrowserRouter([
  {
    path: "/",              // Root route
    element: <Layout />,     // Common Header + Footer
    children: [
      {
        index: true,         // Default route ("/")
        element: <HomePage />,
      },
      {
        path: "Signup",    // "/HomePage"
        element: <SignupPage/>,
      },
      {
        path: "login",       // "/login"
        element: <SimpleLoginCard />,
      },
      {
    path: "/about",
    element: <About />, 
  },
  
{
  path: "/contact",
  element: 
      <Contact />
},
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
