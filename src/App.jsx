import { useState } from 'react';
import StudentForm from './components/StudentForm.jsx';
import MapView from './components/MapView.jsx';
import StudentTable from './components/StudentTable.jsx';

function App() {
  const [students, setStudents] = useState([]);

  function handleRegister(newStudent) {
    setStudents((prev) => [...prev, newStudent]);
  }

  function handleDelete(id) {
    setStudents((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <div className="min-h-screen bg-[#F6F4EE]">
      <main className="max-w-[1280px] mx-auto px-6 md:px-10 py-8 md:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[35%_65%] gap-6 mb-8">
          <StudentForm onRegister={handleRegister} />
          <MapView students={students} />
        </div>

        <StudentTable students={students} onDelete={handleDelete} />
      </main>
    </div>
  );
}

export default App;