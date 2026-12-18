//Imports useState from react
import { useState } from "react"

//Imports Project component
import Project from "./Project"

//Component that takes allProjects array and displays it to DOM
function DisplayProjects( {allProjects} ){

    //Creates useState variable search set to blank and setSearch function
    const [search, setSearch] = useState("")

    //Creates projectsToDisplay that holds new filtered array
    const projectsToDisplay = allProjects.filter((project) => {
    
        //matchSearch variable that compares current project index to search useState variable content
        const matchSearch = project.title.toLowerCase().includes(search.toLowerCase())
 
        return matchSearch
  })

    return(
        <div className="Search">
            {/* Creates search bar with value set to useState search variable.
            When changed, useState setSearch function is sent event value */}
            <label className="SearchLabel"></label>
            <input className="SearchBar"
                   type="text" 
                   name="search" 
                   placeholder="Search Projects" 
                   value={search}
                   onChange={(e) => setSearch(e.target.value)} />
    
            {/* Iterates over projectsToDisplay array and sends each index of array (project)
            to Project component with project title and description as props */}
            {projectsToDisplay.map((project) => (
                <Project key={project.id} 
                         title={project.title} 
                         description={project.description} />
            ))}
        </div>
    )
}

export default DisplayProjects