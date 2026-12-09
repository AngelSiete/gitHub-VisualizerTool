
export default function UserProfile({username} : {username: string}) {
  return (
    <h1 className="text-2xl font-bold">
        {username.toUpperCase()}
    </h1>
  )
}
