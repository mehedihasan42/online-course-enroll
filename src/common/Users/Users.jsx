import axios from 'axios';
import React, { useState } from 'react';
import NavBar from '../NavBar/NavBar';

const Users = () => {
    const [users, setUsers] = useState([])
    axios("http://localhost:5000/users")
        .then(data => setUsers(data.data))
    return (
        <div className='bg-base 500'>
            <NavBar />
            <div className='grid grid-cols-3 w-8/12 mx-auto space-y-6 mt-8'>
                {
                    users?.map(course =>
                        <div className="card w-96 bg-base-100 card-md shadow-xl">
                            <div className="card-body">
                                <h2 className="card-title">{course.name}</h2>
                                <p><span className="font-bold">email:</span> {course.email}</p>
                                <p><span className="font-bold">Phone:</span> {course.number}</p>
                            </div>
                        </div>
                    )
                }
            </div>
        </div>
    );
};

export default Users;