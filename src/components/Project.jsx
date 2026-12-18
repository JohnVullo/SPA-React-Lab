//Component that displays each key of project from title and description props
function Project( {title, description} ) {
    return(
        <div className="ProjectDisplay">
            {/* Creates placeholder image of project with alt text of title of project */}
            <img src="" alt={`Photo of ${title}`} />
            <div className="ProjectInfo">
                {/* Displays project title */}
                <h2 className="title">{title}</h2>
                {/* Displays project description */}
                <p className="description">{description}</p>
            </div>
        </div>
    )
}

export default Project