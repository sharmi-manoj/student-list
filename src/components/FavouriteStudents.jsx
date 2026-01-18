import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function FavouriteStudents() {
  const { favourites, removeFromFavourite } = useContext(StudentContext);

  return (
    <div>
      <h2>Favourite Students</h2>

      {favourites.length === 0 ? (
        <p>No favourite students added yet.</p>
      ) : (
        favourites.map((student) => (
          <div key={student.id} className="card">
            <p>{student.name}</p>
            <button onClick={() => removeFromFavourite(student.id)}>
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default FavouriteStudents;
