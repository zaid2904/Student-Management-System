"use client";

import { useEffect, useState, type FormEvent } from "react";

interface Student {
  _id: string;
  name: string;
  age: number;
  gender: string;
  enrollmentNo: string;
  semester: number;
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [editForm, setEditForm] = useState({
    name: "",
    age: "",
    gender: "",
    enrollmentNo: "",
    semester: "",
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await fetch("/api/students");
      const data = await res.json();
      setStudents(data);
    } catch (error) {
      console.error("Error fetching students:", error);
    } finally {
      setLoading(false);
    }
  };

  const startEditing = (student: Student) => {
    setEditingStudent(student);
    setEditForm({
      name: student.name,
      age: student.age.toString(),
      gender: student.gender,
      enrollmentNo: student.enrollmentNo,
      semester: student.semester.toString(),
    });
    setMessage("");
  };

  const cancelEditing = () => {
    setEditingStudent(null);
    setEditForm({
      name: "",
      age: "",
      gender: "",
      enrollmentNo: "",
      semester: "",
    });
  };

  const handleUpdate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!editingStudent) return;

    try {
      const res = await fetch(`/api/students/${editingStudent._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: editForm.name,
          age: Number(editForm.age),
          gender: editForm.gender,
          enrollmentNo: editForm.enrollmentNo,
          semester: Number(editForm.semester),
        }),
      });

      if (res.ok) {
        setMessage("Student updated successfully.");
        cancelEditing();
        fetchStudents();
      } else {
        setMessage("Unable to update student.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong while updating.");
    }
  };

  const handleDelete = async (id: string) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?",
    );

    if (!confirmDelete) return;

    try {
      const res = await fetch(`/api/students/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        if (editingStudent?._id === id) {
          cancelEditing();
        }
        setMessage("Student deleted successfully.");
        fetchStudents();
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
          Student Records
        </h1>

        {message && (
          <div className="mb-4 rounded-lg bg-blue-100 px-4 py-3 text-center text-blue-700">
            {message}
          </div>
        )}

        {editingStudent && (
          <div className="mb-6 rounded-xl bg-white p-6 shadow-lg">
            <h2 className="mb-4 text-xl font-semibold text-gray-800">
              Edit Student
            </h2>

            <form onSubmit={handleUpdate} className="grid gap-4 md:grid-cols-2">
              <input
                type="text"
                value={editForm.name}
                onChange={(e) =>
                  setEditForm({ ...editForm, name: e.target.value })
                }
                placeholder="Student name"
                className="rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              <input
                type="number"
                value={editForm.age}
                onChange={(e) =>
                  setEditForm({ ...editForm, age: e.target.value })
                }
                placeholder="Age"
                className="rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              <div className="flex items-center gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    value="Male"
                    checked={editForm.gender === "Male"}
                    onChange={(e) =>
                      setEditForm({ ...editForm, gender: e.target.value })
                    }
                    required
                  />
                  Male
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    value="Female"
                    checked={editForm.gender === "Female"}
                    onChange={(e) =>
                      setEditForm({ ...editForm, gender: e.target.value })
                    }
                  />
                  Female
                </label>

                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="gender"
                    value="Other"
                    checked={editForm.gender === "Other"}
                    onChange={(e) =>
                      setEditForm({ ...editForm, gender: e.target.value })
                    }
                  />
                  Other
                </label>
              </div>

              <input
                type="text"
                value={editForm.enrollmentNo}
                onChange={(e) =>
                  setEditForm({
                    ...editForm,
                    enrollmentNo: e.target.value,
                  })
                }
                placeholder="Enrollment number"
                className="rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              <input
                type="number"
                value={editForm.semester}
                onChange={(e) =>
                  setEditForm({ ...editForm, semester: e.target.value })
                }
                placeholder="Semester"
                className="rounded-lg border px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                required
              />

              <div className="flex gap-3 md:col-span-2">
                <button
                  type="submit"
                  className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
                >
                  Update Student
                </button>

                <button
                  type="button"
                  onClick={cancelEditing}
                  className="rounded-lg bg-gray-200 px-5 py-3 text-gray-700 hover:bg-gray-300"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {loading ? (
            <div className="p-6 text-center text-gray-500">
              Loading students...
            </div>
          ) : students.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              No students found.
            </div>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="px-4 py-3 text-left">Name</th>
                  <th className="px-4 py-3 text-left">Age</th>
                  <th className="px-4 py-3 text-left">Gender</th>
                  <th className="px-4 py-3 text-left">Enrollment No</th>
                  <th className="px-4 py-3 text-left">Semester</th>
                  <th className="px-4 py-3 text-center">Actions</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student._id} className="border-b hover:bg-gray-50">
                    <td className="px-4 py-3">{student.name}</td>

                    <td className="px-4 py-3">{student.age}</td>

                    <td className="px-4 py-3 capitalize">{student.gender}</td>

                    <td className="px-4 py-3">{student.enrollmentNo}</td>

                    <td className="px-4 py-3">{student.semester}</td>

                    <td className="px-4 py-3">
                      <div className="flex gap-2 justify-center">
                        <button
                          onClick={() => startEditing(student)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(student._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
      <div className="flex justify-center mt-6">
        <a
          href="/"
          className="w-fit bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition"
        >
          Add Students
        </a>
      </div>
    </div>
  );
}
