import SearchUserList from './searchUserList/SearchUserList'
import EditUserInfo from './editUserInfo/EditUserInfo'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Main from './sharedComponents/main'
import EditProfileForm from './editProfileForm/EditProfileForm'
import EditUserForm from './editUserInfo/components/EditUserForm'
import { createContext, useState } from 'react'


export const userContext = createContext()
function App() {

  const [singleUser, setSingleUser] = useState()
  const routes = [
    { path: '/', element: <Main /> },
    { path: '/edit-profile-form', element: <EditProfileForm /> },
    { path: '/user-info', element: <EditUserInfo /> },
    { path: '/user-info/edit/:id', element: <EditUserForm /> },
    { path: '/search-user-list', element: <SearchUserList /> },
  ]
  return (
    <div className="min-h-screen text-neutral-100 flex flex-col gap-50 items-center my-20">

      <BrowserRouter>
        <userContext.Provider value={{ singleUser, setSingleUser }}>
          <Routes>
            {routes.map((route, index) => (
              <Route key={index} path={route.path} element={route.element} />
            ))}
          </Routes>
        </userContext.Provider>
      </BrowserRouter>


    </div>
  )
}

export default App
