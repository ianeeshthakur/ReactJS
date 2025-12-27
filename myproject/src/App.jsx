import React from 'react'
import Card from './components/Card'

const App = () => {
  const users = [
  {
    id: 1,
    name: "Nellesh Choudhary",
    level: "PRO",
    role: "UI / UX Designer",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Omnis rem, vero molestiae incidunt tempore."
  },
  {
    id: 2,
    name: "Aneesh Thakur",
    level: "NOOB",
    role: "Frontend Developer",
    description:
      "Learning React and building real-world UI components to strengthen core concepts."
  },
  {
    id: 3,
    name: "Sarthak Sharma",
    level: "INTERN",
    role: "Full Stack Developer",
    description:
      "Working with React, Spring Boot and REST APIs to build scalable applications."
  },
  {
    id: 4,
    name: "Yash Verma",
    level: "PRO",
    role: "Product Designer",
    description:
      "Focused on clean design systems, accessibility and user-centered experiences."
  }
];

  return (
    <div className='parent'>
      {users.map(function(elem){
             return <Card name={elem.name} description={elem.description} level={elem.level} role={elem.role}/>
      })}
      
    </div>
  )
}
export default App
