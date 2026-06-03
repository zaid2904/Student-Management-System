import { connectDB } from "@/lib/db";
import Student from "@/models/Student";

// delete
export async function DELETE(req, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return Response.json({ message: "Student not found" }, { status: 404 });
    }

    return Response.json({
      message: "Student deleted successfully",
    });
  } catch (error) {
    return Response.json({ message: error.message }, { status: 500 });
  }
}

// Update

export async function PUT(req, { params }) {
  try {
    await connectDB();

    const { id } = await params;

    const body = await req.json();

    const studentData = {
      ...body,
      age: Number(body.age),
      semester: Number(body.semester),
    };

    const updateResult = await Student.updateOne(
      { _id: id },
      { $set: studentData },
      { runValidators: true },
    );

    if (updateResult.matchedCount === 0) {
      return Response.json({ message: "Student not found" }, { status: 404 });
    }

    const student = await Student.findById(id);

    return Response.json(student);
  } catch (error) {
    return Response.json({ message: error.message }, { status: 500 });
  }
}
