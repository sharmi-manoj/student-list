import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import StudentList from "./components/StudentList";
import FavouriteStudents from "./components/FavouriteStudents";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Students</Link> | <Link to="/favourites">Favourites</Link>
      </nav>

      <Routes>
        <Route path="/" element={<StudentList />} />
        <Route path="/favourites" element={<FavouriteStudents />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
