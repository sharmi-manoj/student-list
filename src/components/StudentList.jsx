import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

const students = [
  { id: 1, name: "Sharmi", roll: "101" },
  { id: 2, name: "Mahima", roll: "102" },
  { id: 3, name: "Arjun", roll: "103" },
  { id: 4, name: "Karthik", roll: "104" },
  { id: 5, name: "Priya", roll: "105" },
  { id: 6, name: "Rahul", roll: "106" },
  { id: 7, name: "Divya", roll: "107" },
  { id: 8, name: "Sanjay", roll: "108" },
];

function StudentList() {
  const { addToFavourite } = useContext(StudentContext);

  return (
    <div>
      <h2>Student List</h2>

      {students.map((student) => (
        <div key={student.id} className="card">
          <p>Name: {student.name}</p>
          <p>Roll No: {student.roll}</p>
          <button onClick={() => addToFavourite(student)}>
            Add to Favourite
          </button>
        </div>
      ))}
    </div>
  );
}

export default StudentList;
