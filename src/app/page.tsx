"use client";

import { useState } from "react";

export default function Home() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [enrollmentNo, setEnrollmentNo] = useState("");
  const [semester, setSemester] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const studentData = {
        name,
        age,
        gender,
        enrollmentNo,
        semester,
      };

      const res = await fetch("/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(studentData),
      });

      if (!res.ok) {
        throw new Error("Failed to save student");
      }

      setMessage("Student added successfully!");

      setName("");
      setAge("");
      setGender("");
      setEnrollmentNo("");
      setSemester("");
    } catch (error) {
      console.error(error);
      setMessage("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-100 to-indigo-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-4xl font-bold text-center text-blue-600 mb-2">
          Student Management
        </h1>

        <p className="text-center text-gray-500 mb-6">
          Add Student Details
        </p>

        {message && (
          <div className="mb-4 rounded-lg bg-green-100 text-green-700 p-3 text-center">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block mb-2 font-medium">
              Student Name
            </label>
            <input
              type="text"
              value={name}
              required
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Age
            </label>
            <input
              type="number"
              value={age}
              required
              onChange={(e) => setAge(e.target.value)}
              placeholder="Enter age"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Gender
            </label>

            <div className="flex gap-6">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={gender === "male"}
                  onChange={(e) => setGender(e.target.value)}
                  required
                />
                Male
              </label>

              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={gender === "female"}
                  onChange={(e) => setGender(e.target.value)}
                  required
                />
                Female
              </label>
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Enrollment Number
            </label>
            <input
              type="text"
              value={enrollmentNo}
              required
              onChange={(e) => setEnrollmentNo(e.target.value)}
              placeholder="Enter enrollment number"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Semester
            </label>
            <input
              type="number"
              value={semester}
              required
              onChange={(e) => setSemester(e.target.value)}
              placeholder="Enter semester"
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {loading ? "Saving..." : "Add Student"}
          </button>

          <a
            href="/students"
            className="block text-center bg-gray-800 text-white py-3 rounded-lg hover:bg-gray-900 transition"
          >
            View Students
          </a>
        </form>
      </div>
    </div>
  );
}