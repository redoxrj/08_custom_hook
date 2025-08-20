import { useEffect, useState } from "react"


function useGithubUserInfo(userName) {
    const [info,setInfo]= useState({})

    useEffect(()=>{

        const apiCallGithub = async()=>{
            try {
                const res =await fetch(`https://api.github.com/users/${userName}`)
                const data = await res.json()
                setInfo(data)
                
            } catch (error) {
                
            }

        }
        apiCallGithub()
        

    },[userName])

        return info

}

export default useGithubUserInfo
