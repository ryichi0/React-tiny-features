import React, { useRef, useState } from 'react'
import Input from '../../sharedComponents/Input'


export default function UserRow({ user, editUser }) {
  const [editMode, setEditMode] = useState(false)
  const nameRef = useRef(null)
  const style = {
    "border": "1px solid",
    "borderRadius": "6px",
    "cursor": "pointer",
    "padding": "4px 12px",
    "&:hover": "transform(scale(90%))"
  }

  
  return (
    <tr className="border-b border-b-neutral-600">
      <td className="pe-10!">
        <button
          onClick={editMode ? () => editUser(user?.id, nameRef, setEditMode) : () => setEditMode(true)}
          className={editMode ? "border-green-400!" : "border-neutral-400!"}
          style={style}
        >
          {editMode ? "save changes" : "Edit name"}

        </button>
      </td>
      {
        editMode
          ?
          <td>
            <Input
              ref={nameRef}
              type="text"
              defaultValue={user?.full_name} onChange={(e) => nameRef.current.value = e.target.value} />
          </td>
          :
          <td>{user?.full_name}</td>
      }
    </tr >
  )
}
