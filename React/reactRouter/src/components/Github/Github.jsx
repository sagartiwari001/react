import React, { useEffect } from 'react'
import { useLoaderData, } from 'react-router-dom'
import { useState } from 'react'
const Github = () => {
  const data = useLoaderData()
  
  return (
    <div className='text-center m-4 bg-gray-600 text-white p-4 text-3xl' >Github Follower : {data.followers}
    <img  src={data.avatar_url} alt='Git picture' width={300}/>

    </div>
  )
}

export default Github

export const GithubInfoLoader = async () =>{
const response  = await fetch('https://api.github.com/users/sagartiwari001')
return response.json()

}