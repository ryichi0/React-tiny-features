export default function UserInfo({ user, openEditPage }) {

  return (
    <tr className="border-b border-b-neutral-600">
      <td>{user?.name}</td>
      <td>{user?.username}</td>
      <td>{user?.email}</td>
      <td className="pe-10!">
        <button
          onClick={() => openEditPage(user)}
          className="border border-neutral-400 rounded-md py-1 px-3">
          Edit user
        </button>
      </td>
    </tr>
  )
}
