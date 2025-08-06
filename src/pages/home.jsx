import React, { useEffect } from 'react'
import { useState } from 'react'
import developers from '../data/dev'
import { DevCard } from '../components/devCard'
import { Header } from '../components/header'
import Formpage from './formpage'
import { ShimmerCard } from '../components/shimmerCard'
import { useOutletContext } from 'react-router-dom'

const Home = () => {
  const { toggleDarkMode }=useOutletContext()
  
  const [searchitem, setSearchitem] = useState('')
  const [skill, setSkill] = useState("")
  const [stack, setStack] = useState("")
  const [isloading, setIsloading] = useState(true)
  useEffect(() => {
     const timer= setTimeout(() => {
      setIsloading(false);
     }, 5000);
    return( ()=>{
      clearTimeout(timer)
    })
  },[])
  if (isloading) {
    return <ShimmerCard/>
  }
  return (
    <>
      <Header
        setSearchitem={setSearchitem}
        setSkill={setSkill}
        setStack={setStack}
        toggleDarkMode={toggleDarkMode}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
        {developers
          .filter((developer) => {
            const nameMatch = developer.name
              .toLowerCase()
              .includes(searchitem.toLowerCase());
            const skillMatch = skill == "" || skill == developer.skill;
            const stackMatch = stack == "" || stack == developer.stack;
            return nameMatch && skillMatch && stackMatch;
          })
          .map((developer) => {
            return (
              <DevCard
                key={developer.id}
                devImg={developer.devimg}
                name={developer.name}
                id={developer.id}
                skill={developer.skill} // ✅ correct key
                searchitem={searchitem}
              />
            );
          })}
      </div>
    </>
  );
}

export default Home
