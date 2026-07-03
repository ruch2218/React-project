import Student from "./Student";

import student1 from "../assets/student1.jpg";
import student2 from "../assets/student2.jpg";
import student3 from "../assets/student3.jpg";

function App() {

 const students = [
  {
    id: 1,
    name: "Ruchitha",
    email: "ruchitha@gmail.com",
    branch: "Computer Science",
    photo: student1,
  },
  {
    id: 2,
    name: "Sneha",
    email: "sneha@gmail.com",
    branch: "AI & ML",
    photo: student2,
  },
  {
    id: 3,
    name: "Nappie",
    email: "nappie@gmail.com",
    branch: "Electronics",
    photo: student3,
  },
  {
    id: 4,
    name: "Sathwika",
    email: "sathwika@gmail.com",
    branch: "Mechanical",
    photo: student1,
  },
  {
    id: 5,
    name: "pravalika",
    email: "parvalika@gmail.com",
    branch: "Civil",
    photo: student2,
  },
  {
    id: 6,
    name: " Thummula Ranjith",
    email: "ranjith@gmail.com",
    branch: "Information Technology",
    photo: student3,
  },
];

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold text-center mb-8">
        Student Details
      </h1>

      <div className="flex flex-wrap justify-center gap-6">
        {students.map((student) => (
          <Student
            key={student.id}
            name={student.name}
            email={student.email}
            branch={student.branch}
            photo={student.photo}
          />
        ))}

      </div>
    </div>
  );
}

export default App;