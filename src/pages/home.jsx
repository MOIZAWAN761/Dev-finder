import React, { useEffect } from 'react'
import { useState } from 'react'
import developers from '../data/dev'
import { DevCard } from '../components/devCard'
import { Header } from '../components/header'
import { ShimmerCard } from '../components/shimmerCard'
import { useOutletContext } from 'react-router-dom'

const Home = () => {
  const { toggleDarkMode, dark } = useOutletContext()
  
  const [searchitem, setSearchitem] = useState('')
  const [skill, setSkill] = useState("")
  const [stack, setStack] = useState("")
  const [isloading, setIsloading] = useState(true)
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsloading(false);
    }, 1500);
    return () => {
      clearTimeout(timer)
    }
  }, [])
  
  if (isloading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
        <Header
          setSearchitem={setSearchitem}
          setSkill={setSkill}
          setStack={setStack}
          toggleDarkMode={toggleDarkMode}
          dark={dark}
        />
        <ShimmerCard />
      </div>
    )
  }
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Header
        setSearchitem={setSearchitem}
        setSkill={setSkill}
        setStack={setStack}
        toggleDarkMode={toggleDarkMode}
        dark={dark}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
        {developers
          .filter((developer) => {
            const nameMatch = developer.name
              .toLowerCase()
              .includes(searchitem.toLowerCase());
            const skillMatch = skill === "" || skill === developer.skill;
            const stackMatch = stack === "" || stack === developer.stack;
            return nameMatch && skillMatch && stackMatch;
          })
          .map((developer) => {
            return (
              <DevCard
                key={developer.id}
                devImg={developer.devimg}
                name={developer.name}
                id={developer.id}
                skill={developer.skill}
                searchitem={searchitem}
              />
            );
          })}
      </div>
    </div>
  );
}

export default Home