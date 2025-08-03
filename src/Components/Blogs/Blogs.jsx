import React, { useEffect, useState } from 'react';
import Blog from '../Blog/Blog';

const Blogs = ({handleBook}) => {
    const[Blogs,setBlogs]=useState([])
    useEffect(()=>{
fetch("Blogs.json")
.then(res=>res.json())
.then(data=>setBlogs(data))

    },[])
    // console.log(Blogs)
    return (
        <div>
            <h1 className='text-3xl'>total :{Blogs.length}</h1>
            <div className="all-blogs grid grid-cols-2">
                {
                    Blogs.map((blog)=><Blog key={blog.id} blog={blog} handleBook={handleBook}></Blog>)
                }
            </div>
        </div>
    );
};

export default Blogs;