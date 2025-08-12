import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Users from './common/Users/Users.jsx';
import Courses from './common/courses/Courses.jsx';
import AddCourse from './common/AddCourse/AddCourse.jsx';

const router = createBrowserRouter([
  {
    path:"/",
    element:<Courses/>
  },
  {
    path:"/users",
    element:<Users/>
  },
  {
    path:"/addCourse",
    element:<AddCourse/>
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <RouterProvider router={router} />,
  </StrictMode>,
)
