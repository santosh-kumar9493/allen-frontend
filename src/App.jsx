import {BrowserRouter,Routes,Route,Outlet} from 'react-router-dom';
import About from './components/About.jsx';
import Course from './components/Course.jsx';
import Header from './components/Header.jsx';
import {useEffect, useState} from "react";

function App(){

  const [courses,setCourses] = useState([]);

  useEffect(()=>{
    fetch("data/course.json")
    .then((res)=>res.json())
    .then((data)=>{
      console.log(data);
      setCourses(data)})
  },[]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element  = {<Layout />} >
          <Route path='/about' element={<About title = { "Hellow rold"}/>} />
          <Route path='/courses' element={<Course courses = {courses} /> }/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

function Layout(){
  return (
    <>
        <Header/>
        <Outlet/>
    </>

  )
}



export default App;