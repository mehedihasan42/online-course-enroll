import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import NavBar from '../NavBar/NavBar';
import axios from 'axios';
import Swal from 'sweetalert2';

const AddCourse = () => {

  const { register, handleSubmit} = useForm();
  const onSubmit = data => {
    axios.post("http://localhost:5000/courses",{
      title:data.title,
      description:data.description,
      price:data.price,
      image:data.image
    })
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
    <div className='bg-base-200 dark:bg-gray-900 text-black dark:text-white  h-screen'>
    <NavBar/>
      <div >
        <form className='bg-white dark:bg-gray-800 grid grid-cols-3 mx-auto mt-4 w-8/12 gap-2 p-6 rounded-xl shadow-2xl pt-12' onSubmit={handleSubmit(onSubmit)}>
          <input type="text" className="input input-lg w-full" placeholder="Title"  {...register("title")} />
          <input type="text" className="input input-lg w-full" placeholder="Description" {...register("description")} />
          <input type="text" className="input input-lg w-full" placeholder="Price"  {...register("price")} />
          <input type="text" className="input input-lg w-full" placeholder="Image Link"  {...register("image")} />

          <input type="submit" value="Save" className="btn btn-neutral col-span-3 mt-4" />
        </form>
      </div>
    </div>
  );
};

export default AddCourse;