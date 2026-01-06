import React from 'react';
import { useState } from 'react';
const App = () => {

  const [allUsers, setallUsers] = useState([]);
  const [name, setName] = useState('');
  let newAllUsers = [...allUsers];
  function submitHandler(e){
      e.preventDefault();
      newAllUsers.push(name)
      setallUsers(newAllUsers)
      console.log(newAllUsers);
      localStorage.setItem("newAllUsers",JSON.stringify(newAllUsers))
      setName('');
  }
  let realUsers = JSON.parse(localStorage.getItem("newAllUsers"))
  return (
    <div className='h-screen w-screen bg-black text-white'>
        <form>
          <input type="text" placeholder='Enter name:' value={name} className='border rounded' required onChange={(e)=>{
            setName(e.target.value)
          }}/>
          {realUsers.map((elem,idx)=>{
            return (
            <h1 className='text-white' key={idx}>{elem}</h1>
            );
          })}
          <button className='ml-5 bg-red-700 rounded px-3 py-1' onClick={(e)=>{submitHandler(e)}}>Submit</button>
        </form>
    </div>
  );
};

export default App;