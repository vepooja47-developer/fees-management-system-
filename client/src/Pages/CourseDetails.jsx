import { Button } from '@/components/ui/button';
import { useCourses } from '@/context/CourseContext';
import { useStudents } from '@/context/StudentContext';
import { Input, Textarea } from '@chakra-ui/react';
import { Label } from '@radix-ui/react-dropdown-menu';
import { Edit, Trash2 } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function CourseDetails() {
  const { id } = useParams();
  const [courses, setCourses] = useCourses();
  const [selectCourse, setSelectCourse] = useState(null);
  const [students, setStudents] = useStudents();
  const [selectStudents, setSelectStudents] = useState([]);

  useEffect(() => {
    const selectedCourse = courses.find((course) => course._id === id);
    setSelectCourse(selectedCourse);
  }, [id, courses]);


  useEffect(() => {
    const selectStudents = Array.isArray(students)
    ? students.filter((student) => student.courseId === id)
    : [];
  
  setSelectStudents(selectStudents);
  }, [id, students]);



  return (
    <>
      <div className="w-full mx-auto bg-white shadow-lg rounded-lg">
        <div className="flex items-center justify-center p-6">
          <div className="w-80">
            <img
              src={selectCourse?.courseImg}
              className="rounded-md"
              alt="Course Profile"
            />
          </div>
        </div>

        <div className="px-6 py-4">
          <div className="font-semibold text-3xl text-gray-800">{selectCourse?.name}</div>
          <div className="text-gray-600 mt-2">Description: {selectCourse?.description}</div>
          <div className="text-gray-600 mt-2">Duration: {selectCourse?.duration}</div>
          <div className="text-gray-600 mt-2">Price: {selectCourse?.fees}</div>
        </div>

        <div className="flex justify-between items-center px-6 py-3 bg-gray-100">
          <button className="text-blue-500 hover:text-blue-700 flex justify-center items-center">
          

            
          <label htmlFor="my_modal_7"  className='flex space-x-1 justify-center items-center' > <Edit size={20} />
          <span className="text-lg">Edit</span></label>
          </button>
         
        </div>
      </div>

      <div className="mt-8 px-6">
        {selectStudents.length === 0 ? (
          <p>No Students available</p>
        ) : (
          selectStudents.map((student) => (
            <div key={student._id} className="flex items-center mt-7 mb-4 border-b pb-4">
              <img
                src={student.stuImg}
                alt={student.fullName}
                className="w-16 h-16 rounded-full border-2 border-blue-600 mr-4"
              />
              <div className="flex-1">
                <div className="text-lg font-semibold">{student.fullName}</div>
                <div className="text-sm text-gray-600">ID: {student.stuId}</div>
                <div className="text-sm text-gray-600">Email: {student.email}</div>
                <div className="text-sm text-gray-600">Phone: {student.phone}</div>
              </div>
            </div>
          ))
        )}
      </div>



      {/* The button to open modal */}



<input type="checkbox" id="my_modal_7" className="modal-toggle" />
<div className="modal" role="dialog">
  <div className="modal-box w-full h-full">
  <div className="  space-y-4 w-[80%] mx-auto  bg-purple-100 text-center  text-bold mt-20 rounded-md " >
        <h1 className="text-bold text-3xl text-center mt-4">Add Courses</h1>
        <form className="  rounded-lg m-6">
          <div >
            <Label
             className="mb-4" htmlFor="name">Course Name</Label>
            <Input className="bg-white mb-4" id="name" name="name"  />
          </div>

          <div>

            <Label className="mb-4" htmlFor="duration">Duration</Label>
            <Input className="bg-white mb-4" type="text" id="duration" name="duration"  />
          </div>
          <div>
            <Label className="mb-4" htmlFor="description">Course Description</Label>
            <Textarea className="bg-white mb-4" id="description" name="description"   />
          </div>

          <div>
            <Label className="mb-4" htmlFor="fees">Course Fee</Label>
            <Input className="bg-white mb-4" type="number" id="fees" name="fees"   />
          </div>
          <div className="grid gap-2 ">
            <Label htmlFor="profile" className={'mb-4'}>Profile</Label>
            <Input
              id="profile"
              type="file"
              // onChange={handleFileChange}
              className={'mb-4 bg-white'}


            />
          
          
          </div>

          <Button type="submit" className="w-full">Submit</Button>
        </form>
      </div>
  </div>
  <label className="modal-backdrop" htmlFor="my_modal_7">Close</label>
</div>
    </>
  );
}
