import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
      const [Name, setName] = useState('');
      const [Users, setUsers] = useState([]);
      const [editId, setEditid] = useState(null);
      
      const inputRef = useRef(null);

      useEffect(() => {
        const saved = localStorage.getItem('users');
        if (saved) setUsers(JSON.parse(saved));
      }, []);

      const saveToLocalStorage = (data) => {
        localStorage.setItem('users', JSON.stringify(data));
      };

      const addUser = () => {
         const newUser = { id: Date.now(), Name };
         const updatedUsers = [...Users, newUser];
         setUsers(updatedUsers);
         saveToLocalStorage(updatedUsers);
         setName('');
         inputRef.current.focus();

      };

      const startEdit = (user) => {
        setEditid(user.id);
        setName(user.Name);
        inputRef.current.focus();
      };

      const updateUser = () => {
        const updatedUsers = Users.map((u) => (u.id === editId ? { ...u, Name } : u));
        setUsers(updatedUsers);
        saveToLocalStorage(updatedUsers);
        setEditid(null);
        setName('');
        inputRef.current.focus();
      };

      const deleteUser = (id) => {
        const updatedUsers = Users.filter((u) => u.id !== id);
        setUsers(updatedUsers);
        saveToLocalStorage(updatedUsers);
      };

      return (
      <div>
        <h1>REACT CRUD WITH LOCAL STORAGE</h1>
        <input
         ref={inputRef}
         type="text"
         placeholder='Enter name'
         value={Name} 
        onChange={(e) => {setName(e.target.value);}}
         />
         <button onClick={editId ? updateUser : addUser}>{editId ? 'Update' : 'Add'}</button>
         <ul>
          {Users.length === 0 && <li>No users yet</li>}
          {Users.map((user) => (
            <li key={user.id}>{user.Name} <button onClick={() => startEdit(user)}>Edit</button> <button onClick={() => deleteUser(user.id)}>Delete</button></li>
          ))}
         </ul>
      </div>
      );
}


export default App;