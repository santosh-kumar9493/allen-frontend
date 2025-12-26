function Course(props){
    const courses = props.courses;
    return (
        props.courses.map((course)=>(
            <div key={course.id}>
                <h1>{course.title}</h1>
                <h2>{course.description}</h2>
                <p>{course.price}</p>
            </div>
        ))


    )
}

export default Course;