import React, { useEffect, useState } from 'react'
import { Button } from 'react-bootstrap';

function Posts() {
    const [post,setPost]=useState([]);
          
          useEffect( ()=> {
            fetch('https://jsonplaceholder.typicode.com/posts')
            .then((response)=> response.json())
            .then((data)=> setPost(data))
          },[])
  return (
   <table className='table'>
    <thead>
        <tr>
            <td>UserID</td>
            <td>ID</td>
            <td>Title</td>
            <td>Body</td>
            <td>Action</td>
        </tr>
    </thead>

    <tbody>
        {post.map((a)=>
        <tr key={a.id}>
            <td>{a.userId}</td>
            <td>{a.id}</td>
            <td>{a.title}</td>
            <td>{a.body}</td>
            <td>
                <Button variant='warning'>Edit</Button>
                <Button variant='danger' className='me-2'>Delete</Button>
            </td>
        </tr>

        )}
    </tbody>
   </table>
  )
}

export default Posts
