//Imports useState from React
import { useState } from 'react'

//Imports Header component
import Header from './components/Header'

//Imports AddProject component
import AddProject from './components/AddProject'

//Imports DisplayProjects component
import DisplayProjects from './components/DisplayProjects'

//Imports App CSS
import './App.css'

function App() {

  //Creates useState variable allProjects set to empty array and setAllProjects function
  const [allProjects, setAllProjects] = useState([])

  //Function that combines the newProject obeject with itself using spead syntax 
  function mergeArrayProjects(newProject){
    setAllProjects((prevProjects) => [...prevProjects, newProject])
  }

  return (
  <div className="App">
    {/* Sets the Header component */}
    <Header />

    {/* Sets the AddProject component that passes the mergeArrayProjects function */}
    <AddProject mergeArrayProjects={mergeArrayProjects} />

    {/* Sets the DisplayProjects component that passes the useState variable allProjects as prop */}
    <DisplayProjects allProjects={allProjects} />
  </div>
  )
}

export default App
