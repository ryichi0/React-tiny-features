import React, { useContext, useEffect, useState } from 'react'
import Heading from '../sharedComponents/Heading'
import UserInfo from './components/UserInfo';
import { userContext } from '../App';
import { useNavigate } from 'react-router-dom';

export default function EditUserInfo() {
  const [users, setUsers] = useState([])
  const { SingleUser, setSingleUser } = useContext(userContext)
  const navigate = useNavigate()



  const fetchUserData = async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    setUsers(data)
    localStorage.setItem("users", JSON.stringify(data))
  }

  useEffect(() => {
    const localUsers = localStorage.getItem("users")
    if (localUsers) {
      setUsers(JSON.parse(localUsers))
    } else {
      fetchUserData()
    }
  }, [])

  const openEditPage = (user) => {
    setSingleUser(user)
    navigate(`/user-info/edit/${user?.id}`)
  }


  
  return (
    <div className="flex flex-col gap-8">
      <Heading>لیست کابران با قابلیت ویرایش تمام فیلدها</Heading>

      <table>
        <tbody>
          {users.map(user =>
            <UserInfo openEditPage={openEditPage} key={user.id} user={user} />
          )}
        </tbody>
      </table>
    </div>
  )
}
