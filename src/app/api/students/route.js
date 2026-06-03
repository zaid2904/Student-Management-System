import { connectDB } from "@/lib/db";
import Student from "@/models/Student";

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();
    const studentData = {
      ...body,
      age: Number(body.age),
      semester: Number(body.semester),
    };

    const student = await Student.create(studentData);

    return Response.json(student);
  } catch (error) {
    console.log(error);

    return Response.json({ message: error.message }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();

    const students = await Student.find();

    return Response.json(students);
  } catch (error) {
    console.log(error);

    return Response.json({ message: error.message }, { status: 500 });
  }
}
