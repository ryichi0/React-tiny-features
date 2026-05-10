import { useContext } from 'react'
import Input from '../../sharedComponents/Input'
import { userContext } from '../../App'
import { useNavigate } from 'react-router-dom'

export default function EditUserForm() {
  const { singleUser, setSingleUser } = useContext(userContext)
  const navigate = useNavigate()

  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setSingleUser(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const localUsers = JSON.parse(localStorage.getItem('users'))
    localUsers.map(u => {
      if (u.id === singleUser.id) {
        u.name = singleUser.name
        u.email = singleUser.email
      }
    })
    localStorage.setItem("users", JSON.stringify(localUsers))
    navigate("/user-info")
  }


  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input onChange={handleChange} name="name" type="text" defaultValue={singleUser?.name} />
      <Input onChange={handleChange} name="email" type="email" defaultValue={singleUser?.email} />
      <button>submit</button>
    </form>
  )
}
