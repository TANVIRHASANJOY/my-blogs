import React, { useState } from 'react';
import Navbar from './components/navbar/navbar';
import Blogs from './Components/Blogs/Blogs';


function App() {
  const [bookmarked,setbookmarked]=useState([]);
  const handleBook=(blog)=>{
setbookmarked([...bookmarked,blog])
  }
  console.log(bookmarked)
  return (
    <>
      <Navbar />
    



      <div className="main-container flex text-center">
        <div className="left-container w-[70%]">
       
            <Blogs handleBook={handleBook}></Blogs>

        </div>
        <div className="right-container w-[30%]">
          <h1>reading time:0</h1>
          <h1>bookmarked count: {bookmarked.length}</h1>
          {
            bookmarked.map((marked) => <p>{marked.name}</p>)
          }
        </div>
      </div>
    </>
  );
}

export default App;