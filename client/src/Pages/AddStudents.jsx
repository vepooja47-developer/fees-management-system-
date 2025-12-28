import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useCourses } from "@/context/CourseContext";
import toast, { Toaster } from "react-hot-toast";

export default function AddStudent() {
  const [courses, setCourses] = useCourses();
  console.log(courses)

  const [stuFormData, setStuFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    course: { id: "", name: "", fees: "" },
    session: ""
  });
  const [image, setImage] = useState(null)
  const handleChange = (e) => {
    setStuFormData({ ...stuFormData, [e.target.name]: e.target.value });
  };
  const handleFileChange = async (e) => {

    let img = e.target.files[0];
    try {
      const formData = new FormData()
      console.log(img)

      formData.append('file', img)
      formData.append('upload_preset', 'Fees management')
      formData.append('cloud_name', 'dbggewejk')

      const result = await fetch('https://api.cloudinary.com/v1_1/dbggewejk/image/upload', {
        method: "POST",


        body: (formData)

      });
      const data = await result.json();
      console.log(data.url)
      setImage(data.url)


    } catch (error) {

    }

  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(stuFormData)

    const result = await fetch('/addStudent', {
      method: "POST",
      headers: {
        "Content-Type": 'application/json',
      },
      body: JSON.stringify({ stuFormData, image }),
      credentials: 'include',
    });

    const data = await result.json();
    console.log(data);

    if (data.success) {
      toast.success(data.message)
    } else {
      toast.error(data.message)
    }

    setStuFormData({
      fullName: "",
      email: "",
      phone: "",
      course: { id: "", name: "", fees: "" },
      session: "",
    });
  };

  return (
    <>
      <Toaster />
      <form onSubmit={handleSubmit} className="space-y-4 p-6 w-[80%] mx-auto bg-purple-100 shadow-md rounded-lg mt-15">
        <h1 className="text-bold text-3xl text-center">Add Students</h1>

        <div>
          <Label className="mb-4" htmlFor="fullName">Full Name</Label>
          <Input className="bg-white" id="fullName" name="fullName" value={stuFormData.fullName} onChange={handleChange} />
        </div>

        <div>
          <Label className="mb-4" htmlFor="email">Email</Label>
          <Input className="bg-white" type="email" id="email" name="email" value={stuFormData.email} onChange={handleChange} />
        </div>

        <div>
          <Label className="mb-4" htmlFor="phone">Phone Number</Label>
          <Input className="bg-white" type="tel" id="phone" name="phone" value={stuFormData.phone} onChange={handleChange} />
        </div>

        <div>
          <Label className="mb-4">Course</Label>
          <Select value={stuFormData.course.name} onValueChange={(value) => {
            const selectedCourse = courses.find(course => course.name === value);
            setStuFormData({ ...stuFormData, course: { id: selectedCourse._id, name: selectedCourse.name, fees: selectedCourse.fees } });
          }}>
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
          <Label className="mb-4" htmlFor="session">Session</Label>
          <Input className="bg-white" type="text" id="session" name="session" value={stuFormData.session} onChange={handleChange} />
        </div>
        <div className="grid gap-2 ">
          <Label htmlFor="profile" className={'mb-4'}>Profile</Label>
          <Input
            id="profile"
            type="file"
            onChange={handleFileChange}
            className={'mb-4 bg-white'}


          />
        </div>

        <Button type="submit" className="w-full">Submit</Button>
      </form>
    </>
  );
}
