import React, { useState } from 'react'
import Input from '../sharedComponents/Input'
import Heading from '../sharedComponents/Heading';

export default function EditProfileForm() {
  function handleChange(e) {
    const { name, value } = e.target;

    setUserInfo(prev => {
      return (
        {
          ...prev,
          [name]: value
        }
      )
    })
  }

  const [userInfo, setUserInfo] = useState({
    name: "غزل محمودی",
    age: 24,
    email: "ghazalmahmoodi23@gmail.com"
  })

  const inputData = [
    { type: "text", name: "name", placeholder: "نام خود را وارد کنید" },
    { type: "number", name: "age", placeholder: "سن خود را وارد کنید" },
    { type: "email", name: "email", placeholder: "ایمیل خود را وارد کنید" },
  ]

  return (
    <div className="flex flex-col gap-8">
      <Heading>ویرایش فرم پروفایل</Heading>
      <form action="" className="flex gap-3">
        {inputData.map((item, i) => (
          <Input
            key={i}
            name={item?.name}
            onChange={handleChange}
            type={item?.type}
            placeholder={item?.placeholder}
            defaultValue={userInfo[item?.name]}
          />
        ))}
      </form>

      <div>
        {userInfo.name} <br /> {userInfo.age} <br /> {userInfo.email}
      </div>
    </div>
  )
}
