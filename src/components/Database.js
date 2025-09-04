

import { Button } from 'react-bootstrap';
import { useEffect, useState } from 'react';

function Database() {
  
  const [users, setUsers] = useState([]);
  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState("");
  const [newCity, setNewCity] = useState("");
  // const[newCity,setNewCity]=useState("");
  // const[newStreet,setNewStreet]=useState("");
  // to edit

  const[editingId,setEditingId]=useState(null);



  
  useEffect(() => {
    fetch('http://localhost:3001/users')
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  
  function AddUser() {
    const name = newName.trim();
    const age = newAge.trim();
    const city = newCity.trim();
    // const city=newCity.trim();
    // const street=newStreet.trim();

    if (name && age && city) {
      fetch('http://localhost:3001/users', {
        method: "POST",
        body: JSON.stringify({
          name,
          age,
          city,
          // address:{city,street}
        }),
        headers: {
          "Content-Type": "application/json; charset=utf-8"
        }
      })
        .then((response) => response.json())
        .then(data => {
          setUsers([...users, data]);
        alert('compiled succesfully!!!');
          
          setNewName("");
          setNewAge("");
          setNewCity("");
          // setNewCity("");
          // setNewStreet("");
        });
    }
  }

//fill form values of edit ID

function startEdit(user){

  setEditingId(user.id ||"");
  setNewName(user.name || "");
  setNewAge(user.age ||"");
  setNewCity(user.city || "");

}

//update(PUT)
function  updateUser(){
  const name=newName.trim();
  const age=newAge;
  const city=newCity.trim();

   if(!editingId || !name || !age || !city)
     return;
    fetch(`http://localhost:3001/users/${editingId}`,

      {
        method:"PUT",
        headers:{"Content-Type": "application/json; charset=utf-8"},
        body:JSON.stringify({name,age,city})
      })
      .then((response)=> response.json())
      .then((updated)=>{
        setUsers((prev)=> 
          prev.map((u)=>
            u.id === editingId?  
        {
          ...u,
          name,
          age,
          city
        }
        :u));
        alert("User updated successfully!");
        cancelEdit();
      }
    )
    .catch(()=>alert("Update Failed"));

}


//cancel Edit Mode

function cancelEdit(){
        setEditingId(null);
        setNewName("");
        setNewAge("");
        setNewCity("");
}


function deleteUser(id){
  if(!window.confirm("Do You Want To Delete")) return;
  fetch(`http://localhost:3001/users/${id}`,{method:"DELETE"})
  .then(()=>{
    setUsers((prev)=> prev.filter((u)=> u.id !==id));
    alert("User Deleted Successfully!")

  }).catch(()=> alert("user Delete fail"))
}

  return (
    <table className='table'>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Age</th>
          <th>City</th>
          {/* <th>Address</th> */}
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {users.map((user) =>
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.age}</td>
            <td>{user.city}</td>
            {/* <td>{user.address.city}</td>
            <td>{user.address.street}</td> */}
            <td>
              <Button variant='primary' onClick={()=> startEdit(user)} className='me-2'>Edit</Button>
              <Button variant='danger' onClick={()=> deleteUser(user.id)}>Delete</Button>
            </td>
          </tr>
        )}
      </tbody>

      <tfoot>
        <tr>
          <td></td>
          <td>
            <input
              type='text'
              placeholder='Enter name'
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
          </td>

          <td>
            <input
              type='text'
              placeholder='Enter age'
              value={newAge}
              onChange={(e) => setNewAge(e.target.value)}
            />
          </td>

          <td>
            <input
              type='text'
              placeholder='Enter City'
              value={newCity}
              onChange={(e) => setNewCity(e.target.value)}
            />
          </td>

        {/* <td>
            <input
              type='text'
              placeholder='Enter city'
              value={newCity}
              onChange={(e) => setNewCity(e.target.value)}
            />
            <input
              type='text'
              placeholder='Enter street'
              value={newStreet}
              onChange={(e) => setNewStreet(e.target.value)}
            />

          </td> */}

          <td>
            {editingId? (
              <>
              <Button variant='warning' onClick={updateUser} className='me-2'>Update user</Button>
              <Button variant='danger'onClick={cancelEdit}>Cancel</Button>
              </>
             ): ( 
              <Button variant='success' onClick={AddUser}>Add user</Button>
             )
            
            }
          </td>
        </tr>
      </tfoot>
    </table>
  )
}

export default Database;
