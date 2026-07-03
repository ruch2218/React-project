import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Student from "./components/Student";
import AllStudents from "./components/AllStudents";
import student1 from "./assets/student1.jpg";
function App() {
  return (
   /* <Student
  name="Vijay"
  email="vijay@gmail.com"
  branch="Computer Science"
  photo={student1}
  
/>*/
  <AllStudents/>
  );
}

export default App;