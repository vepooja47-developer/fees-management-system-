import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import toast, { Toaster } from "react-hot-toast";
import { Progress } from "@chakra-ui/react";

export default function AddCourseForm() {
  const [imageLoader, setImageLoader] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    duration: "",
    description: "",
    fees: ""
  });
  const [image, setImage] = useState(null)
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleFileChange = async (e) => {
setImageLoader(true)
    let img = e.target.files[0];

    try {
      const formData = new FormData()
      console.log(img)

      formData.append('file', img)
      formData.append('upload_preset', 'Fees management')
      formData.append('cloud_name', 'dbggewejk')
      console.log(formData)
      const result = await fetch('https://api.cloudinary.com/v1_1/dbggewejk/image/upload', {
        method: "POST",
        // mode: 'no-cors',

        body: (formData)
        // credentials: 'include',
      });
      const data = await result.json();
      if(data){
       
        console.log(data.url)
        setImage(data.url)
        setImageLoader(false)
       
      }
     


    } catch (error) {

    }

  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await fetch("/addCourse", {
      method: "POST",
      headers: {
        "Content-Type": 'application/json'
      },
      body: JSON.stringify({ formData, image }),
      credentials: 'include'

    });
    const data = await result.json();
    console.log(data);

    if (data.success) {

      toast.success(data.message)

    } else {

      toast.error(data.message)

    }
    setFormData({

      name: "",
      duration: "",
      description: "",
      fees: ""
    })

  };

  return (
    <>
      <Toaster />
      <div className="  space-y-4 w-[80%] mx-auto  bg-purple-100 text-center  text-bold mt-20 rounded-md " >
        <h1 className="text-bold text-3xl text-center mt-4">Add Courses</h1>
        <form onSubmit={handleSubmit} className="  rounded-lg m-6">
          <div >
            <Label className="mb-4" htmlFor="name">Course Name</Label>
            <Input className="bg-white mb-4" id="name" name="name" value={formData.name} onChange={handleChange} />
          </div>

          <div>

            <Label className="mb-4" htmlFor="duration">Duration</Label>
            <Input className="bg-white mb-4" type="text" id="duration" name="duration" value={formData.duration} onChange={handleChange}  />
          </div>
          <div>
            <Label className="mb-4" htmlFor="description">Course Description</Label>
            <Textarea className="bg-white mb-4" id="description" name="description" value={formData.description} onChange={handleChange} />
          </div>

          <div>
            <Label className="mb-4" htmlFor="fees">Course Fee</Label>
            <Input className="bg-white mb-4" type="number" id="fees" name="fees" value={formData.fees} onChange={handleChange} />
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
      </div>
    </>

  );
}