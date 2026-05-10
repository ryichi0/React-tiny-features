import React from 'react'
import { Link } from 'react-router-dom'

export default function Main() {
  const routes = [
    { path: '/', linkName: "خانه" },
    { path: '/edit-profile-form', linkName: "ویرایش فرم پروفایل" },
    { path: '/search-user-list', linkName: "لیست کاربران با قابلیت جستوجو" },
    { path: '/user-info', linkName: "لیست کابران با قابلیت ویرایش تمام فیلدها" },

  ]
  return (
    <ul className="text-neutral-300">
      {routes.map((route, index) =>
        <li key={index} className="list-disc py-2 "><Link to={route.path}>{route.linkName}</Link></li>
      )}
    </ul>
  )
}
