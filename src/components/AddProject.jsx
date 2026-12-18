//Imports useState from React
import { useState } from "react"

//Imports uuid from uuid
import { v4 as uuid } from "uuid"

//Component that adds input from user into index of projects array
function AddProject( {mergeArrayProjects} ){

    //Creates useState title variable set to empty and setTitle function
    const [title, setTitle] = useState("")

    //Creates useState description variable set to empty and setDescription function
    const [description, setDescription] = useState("")

    //Function that handles Add submit button
    function handleFormSubmit(e){
        //Prevents the DOM from refreshing and losing data
        e.preventDefault()

        //Creates a new project object that sets key id to unique id, title
        //and description from user input
        const newProject = {
            id: uuid(),
            title: title,
            description: description,
        }

        //Calls mergeArrayProjects passed as prop and passes newProject object created
        mergeArrayProjects(newProject)

        //Sets title and description variables back to empty
        setTitle("")
        setDescription("")
    }

    return(
        <div className="NewProject">
            <h1>Add Project</h1>

            {/* When Add button is clicked, invoke handleSubmitForm function */}
            <form className="form" onSubmit={handleFormSubmit}>
            
            <label>
                Title:
                {/* Input form where the value is set to name and when changed, the event 
                is sent to setName useState function */}
                <input type="text" 
                       name="title" 
                       value={title} 
                       onChange={(e) => setTitle(e.target.value)} 
                       className="TitleInput"
                       required/>
            </label>
            
           
            <label className="DescriptionBox">  
                Description:
                {/* Input form where the value is set to description and when changed, the
                event is sent to setDescription function*/}
                <textarea type="text" 
                          name="description" 
                          value={description} 
                          onChange={(e) => setDescription(e.target.value)}
                          className="DescriptionInput"
                          required />
            </label>

            {/* Creates submit button named Add */}
            <button type="submit">Add</button>
            </form>
        </div>
    )
}

export default AddProject