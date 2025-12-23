import { useState } from "react";
import Profile from "./components/Profile";

function App() {
  const [show, setShow] = useState(false);

  const person = {
    fullName: "John Doe",
    bio: "Frontend developer",
    imgSrc: "https://via.placeholder.com/150",
    profession: "React Developer",
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 gap-4">
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={() => setShow(true)} // ❌ bug (should toggle)
      >
        Show Profile
      </button>

      {show && <Profile />} {/* ❌ bug: missing props */}
    </div>
  );
}

export default App;
