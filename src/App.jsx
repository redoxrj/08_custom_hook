import { useState } from 'react'
import useGithubUserInfo from './customHooks/useGithubUserInfo'

function App() {
  const userName ='redoxrj'

  const data = useGithubUserInfo(userName)
  console.log(data);
  

  return (
    <>
     <h1>{data?.id}</h1>
     <h2>{data?.name}</h2>
    </>
  )
}

export default App
