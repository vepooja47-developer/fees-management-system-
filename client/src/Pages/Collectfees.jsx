import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useStudents } from "@/context/StudentContext";
import { useCourses } from "@/context/CourseContext";
import toast, { Toaster } from "react-hot-toast";

export default function CollectFees() {
  const [students, setStudents] = useStudents();
  const [courses, setCourses] = useCourses();
  const [formData, setFormData] = useState({

    stuId: "",
    course: "",

    totalFees: "",
    amountPaid: "",
    paymentMethod: "",
    remarks: "",
  });









  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "course") {
      const selectedCourse = courses.find((course) => course.name === value);
      if (selectedCourse) {
        setFormData((prev) => ({
          ...prev,
          totalFees: selectedCourse.fees,
        }));
      }
    }
  };

  const handleSelectChange = (name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "course") {
      const selectedCourse = courses.find((course) => course.name === value);
      if (selectedCourse) {
        setFormData((prev) => ({
          ...prev,
          totalFees: selectedCourse.fees,
        }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(formData);

    const result = await fetch("/collectFees", {
      method: "POST",
      headers: {
        "Content-Type": 'application/json'
      },
      body: JSON.stringify(formData),
      credentials: 'include'

    });
    const data = await result.json();
    console.log(data);

    if (data.success) {
      toast.success(data.message)

    } else {
      toast.error(data.message)


    }
    setFormData(
      {

        stuId: "",
        course: "",
        session: "",
        totalFees: "",
        amountPaid: "",
        paymentMethod: "",
        remarks: "",
      }
    )

  };

  return (
    <>
      <Toaster />
      <div className=" w-full flex justify-center items-center mt-20">
        <Card className="mx-auto mt-6 p-6 shadow-lg bg-purple-100 rounded-lg w-[80%]">
          <CardContent>
            <h2 className="text-xl text-center font-bold mb-4">Fees Collection Form</h2>

            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">




                <div>
                  <Label>Student Id</Label>



                  <Select
                    name="stuId"
                    value={formData.stuId}
                    onValueChange={(value) => handleSelectChange("stuId", value)}
                  >
                    <SelectTrigger className={"bg-white mt-4 w-full"}>
                      <SelectValue placeholder="Select Student Id" />
                    </SelectTrigger>
                    <SelectContent>
                      {students.map((student) => (
                        <SelectItem key={student._id} value={student.stuId}>
                          {student.stuId}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                </div>

                <div>
                  <Label>Course</Label>
                  <Select
                    name="course"
                    value={formData.course}
                    onValueChange={(value) => handleSelectChange("course", value)}
                  >
                    <SelectTrigger className={"bg-white mt-4 w-full"}>
                      <SelectValue placeholder="Select Course" />
                    </SelectTrigger>
                    <SelectContent>
                      {courses.map((course) => (
                        <SelectItem key={course.id} value={course.name}>
                          {course.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>



                <div>
                  <Label>Total Fee</Label>
                  <Input
                    name="totalFees"
                    className="mt-4 bg-white"
                    type="text"
                    value={formData.totalFees}
                    readOnly
                  />
                </div>

                <div>
                  <Label>Amount Paid</Label>
                  <Input
                    name="amountPaid"
                    className="mt-4 bg-white"
                    type="text"
                    placeholder="Enter amount paid"
                    value={formData.amountPaid}
                    onChange={handleChange}
                  />
                </div>

              </div>

              <div>
                <Label>Payment Method</Label>
                <Select
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onValueChange={(value) => handleSelectChange("paymentMethod", value)}
                >
                  <SelectTrigger className={"bg-white mt-4 w-full"}>
                    <SelectValue placeholder="Select Payment Method" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">Cash</SelectItem>
                    <SelectItem value="card">Card</SelectItem>
                    <SelectItem value="bank">Bank Transfer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="mt-4">
                <Label>Remarks</Label>
                <Textarea
                  name="remarks"
                  className="mt-4 bg-white"
                  placeholder="Enter remarks (optional)"
                  value={formData.remarks}
                  onChange={handleChange}
                />
              </div>

              <Button className="mt-4 w-full" type="submit">Submit Payment</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
