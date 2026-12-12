
import { useEffect, useState } from "react";
import {
    getStudents,
    addStudent,
    deleteStudent
} from "../services/studentService";

function StudentTest() {
    const [students, setStudents] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");

    const loadStudents = async () => {
        try {
            const data = await getStudents();
            setStudents(data);
            setError("");
        } catch (err) {
            setError("Backend connection failed. Check Spring Boot.");
        }
    };

    useEffect(() => {
        loadStudents();
    }, []);

    const handleAdd = async (e) => {
        e.preventDefault();

        try {
            await addStudent({ name, email });
            setName("");
            setEmail("");
            loadStudents();
        } catch (err) {
            setError("Unable to add student.");
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteStudent(id);
            loadStudents();
        } catch (err) {
            setError("Unable to delete student.");
        }
    };

    return (
        <div style={{ padding: "30px" }}>
            <h1>Wanderly - Student API Test</h1>

            <form onSubmit={handleAdd}>
                <input
                    type="text"
                    placeholder="Student Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Student Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <button type="submit">Add Student</button>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <h2>Student List</h2>

            {students.map((student) => (
                <div key={student.id}>
                    <p>
                        {student.name} - {student.email}
                        <button onClick={() => handleDelete(student.id)}>
                            Delete
                        </button>
                    </p>
                </div>
            ))}
        </div>
    );
}

export default StudentTest;
