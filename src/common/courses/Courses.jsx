import axios from 'axios';
import React, { useState } from 'react';
import NavBar from '../NavBar/NavBar';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

const Courses = () => {
    const [courses, setCourses] = useState([])
    axios("http://localhost:5000/courses")
        .then(data => setCourses(data.data))

    const handleDelete = title =>{
             axios.delete(`http://localhost:5000/courses/${encodeURIComponent(title)}`)
             .then(res=>
              Swal.fire({
                title: "Drag me!",
                icon: "success",
                draggable: true
              })
             )
             .catch(error=>console.error(error))
    }    

    return (
<>
<NavBar/>
<Link to="/addCourse" className='btn btn-neutral m-4'>Add New Course</Link>
<div className='grid grid-cols-3'>
{
  courses.map(course=>
    <div className="card bg-base-100 w-96 shadow-sm mx-auto mt-8">
    <figure>
    <img
      src={course.image}
      alt="course image" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">{course.title}</h2>
    <p>{course.description}</p>
    <p className='font-bold'>{course.price}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-neutral" onClick={()=>handleDelete(course.title)}>DELETE</button>
    </div>
  </div>
</div>
  )
}
</div>
</>
    );
};

export default Courses;