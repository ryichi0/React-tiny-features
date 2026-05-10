import React, { useEffect, useState } from 'react'
import Heading from '../sharedComponents/Heading'
import UserRow from './components/UserRow';
import Input from '../sharedComponents/Input';

export default function SearchUserList() {

  const [users, setUsers] = useState([])
  const [value, setValue] = useState("")
  const INITIAL_USERS = [
    { "id": 1, "full_name": "Armin Jafari", "email": "armin.jafari92@gmail.com" },
    { "id": 2, "full_name": "Sara Mohammadi", "email": "sara.mohammadi84@yahoo.com" },
    { "id": 3, "full_name": "Nima Ahmadi", "email": "nima.ahmadi@gmail.com" },
    { "id": 4, "full_name": "Elham Karimi", "email": "elham.karimi@gmail.com" },
    { "id": 5, "full_name": "Mehdi Farhadi", "email": "mehdi.farhadi99@outlook.com" },
    { "id": 6, "full_name": "Parisa Norouzi", "email": "parisa.norouzi@yahoo.com" },
    { "id": 7, "full_name": "Reza Khademi", "email": "reza.khademi@hotmail.com" },
    { "id": 8, "full_name": "Zahra Mousavi", "email": "zahra.mousavi78@gmail.com" },
    { "id": 9, "full_name": "Ali Rahimi", "email": "ali.rahimi79@gmail.com" },
    { "id": 10, "full_name": "Samira Dehghan", "email": "samira.dehghan@gmail.com" },
  ];

  // const fetchUserData = async () => {
  //   const res = await fetch("https://jsonplaceholder.typicode.com/users");
  //   const data = await res.json();
  //   return data
  // }

  useEffect(() => {
    // fetchUserData().then(data => setUsers(data))
    setUsers(INITIAL_USERS)
  }, [])


  const filteredList = users.filter(user => user.full_name.toLowerCase().includes(value.toLowerCase()))

  
  const updateName = (user_id, nameRef, setEditMode) => {
    const newName = nameRef.current.value
    setUsers(prev => {
      return prev.map(user => user.id === user_id ? { ...user, full_name : newName } : user)
    })
    setEditMode(false)
    setValue("")
  }


  return (
    <div className="flex flex-col gap-8">
      <Heading>لیست کاربران با قابلیت جستوجو</Heading>
      <Input
        onChange={(e) => setValue(e.target.value)}
        type={"search"}
        placeholder={"نام مورد نظر را جست و جو کنید"}
        className="w-full"
        value={value}
      />
      <table className="table-fixed text-end">
        <tbody>
          {filteredList?.map((user) => {
            return (
              <UserRow editUser={updateName} key={user?.id} user={user} />
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

