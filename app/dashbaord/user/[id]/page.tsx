// 'use cilent'
import React from 'react'
type face = {
   params:Promise<{
    id:string
   }>
}

const page = async ({params}:face) => {
  const resolve = await params
  const getData = async () => {
    const apiRes = await fetch(`https://dummyjson.com/users/${resolve.id}`)
  const result = await apiRes.json()
  return result

}

const abc = await getData()
console.log(abc)
    return (
    <div>

        <div>
            {abc.firstName}
        </div>
      {/* {abc.users.map((u:any) => <li key={u.id}>{u.firstname}</li>)} */}
    </div>
  )
}

export default page
