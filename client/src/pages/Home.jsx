import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/courses");
        setCourses(res.data);
      } catch (err) {
        console.error(err);
        setError("⚠️ Backend not running or API error");
      }
    };

    fetchCourses();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      <h1 className="text-3xl text-center mt-10">Home Page</h1>

      {error && (
        <p className="text-red-500 text-center mt-4">{error}</p>
      )}

      <div className="text-center mt-6">
        Courses Loaded: {courses.length}
      </div>
    </div>
  );
}

export default Home;