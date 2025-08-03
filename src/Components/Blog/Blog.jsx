import React from 'react';
import { FaBookmark } from "react-icons/fa";

const Blog = ({blog,handleBook}) => {

  
  // console.log(blog)
    return (
        <div>
        
          <div className="card bg-base-100 w-96 shadow-sm">
  <figure className="px-10 pt-10">
    <img
      src={blog.cover}
      alt="Shoes"
      className="rounded-xl" />
  </figure>
  <div className="card-body items-center text-center">
    <div className="author flex justify-around items-center">
        <h3>{blog.authorName}</h3>
  <button onClick={()=>handleBook(blog)}>     <FaBookmark  size={25}/></button>
     
    </div>
    <h2 className="card-title">{blog.name}</h2>
   <p>{blog.description}</p>
    <div className="card-actions">
      <button className="btn btn-primary">mark as read</button>
    </div>
  </div>
</div>
        </div>
    );
};

export default Blog;