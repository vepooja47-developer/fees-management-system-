import React, { useEffect, useState } from "react";
import { User, BookOpen, Users, IndianRupeeIcon, IndianRupee } from "lucide-react"; // Import Lucide icons
import { useCourses } from "@/context/CourseContext";
import { useStudents } from "@/context/StudentContext";
import { usePayments } from "@/context/PaymentContext";
import { Skeleton } from "@chakra-ui/react";

const HomePage = () => {
 

    const [courses, setCourses] = useCourses();
  


    const [students, setStudents] = useStudents();
    
  
const [paymentHistory, setPaymentHistory] = usePayments();




  const totalAmountPaid = paymentHistory.reduce((acc, fee) => acc + Number(fee.amountPaid), 0);


  const firstThreeCourses = courses.slice(0, 3);
  const firstThreeStudents= students.slice(0,3);

  const totalCourses = courses.length;
  const totalStudents = students.length

  return (
  <>

<div className="w-full mx-auto p-6">
   
   <header className="mb-12 text-center">
     <h1 className="text-4xl font-semibold text-gray-800">Welcome to the Fees Management System</h1>
     <p className="text-gray-600 mt-2">Here's an overview of your courses and users.</p>
   </header>

  
   <div className="flex flex-col flex-wrap md:flex-row items-center justify-center  w-full gap-8 mb-12">
     <div className="bg-white w-64 md:w-72 p-6 rounded-lg shadow-lg text-center flex flex-col items-center">
       <BookOpen size={40} className="text-blue-600" />
       <h2 className="text-2xl font-semibold text-gray-800 mt-4">Courses Available</h2>
       <p className="text-xl text-gray-600 mt-2">{totalCourses}</p>
     </div>
     <div className="bg-white p-6 w-64 md:w-72 rounded-lg shadow-lg text-center flex flex-col items-center">
       <Users size={40} className="text-green-600" />
       <h2 className="text-2xl font-semibold text-gray-800 mt-4">Students Enrolled</h2>
       <p className="text-xl text-gray-600 mt-2">{totalStudents}</p>
     </div>
   
     <div className="bg-white p-6 w-64 md:w-72 rounded-lg shadow-lg text-center flex flex-col items-center">
       <IndianRupeeIcon size={40} className="text-red-600" />
       <h2 className="text-2xl font-semibold text-gray-800 mt-4">Total Fess Collection</h2>
       <p className="text-xl text-gray-600 mt-2 flex justify-center items-center">< IndianRupee/>{totalAmountPaid}</p>
     </div>
   
   </div>

   {/* Courses Section */}
   <div className="mb-12">
     <h2 className="text-3xl font-semibold text-gray-800 mb-6">Some Courses</h2>
     <div className="space-y-8">
       {firstThreeCourses.map(course => (
         <div key={course.id} className="bg-white p-6 rounded-lg shadow-md">
           <h3 className="text-2xl font-semibold text-gray-800">{course.name}</h3>
           <p className="text-gray-600 mt-2">Description: {course.description}</p>
           <p className="text-gray-600 mt-1">Duration: {course.duration}</p>
         </div>
       ))}
     </div>
   </div>


   <div>
     <h2 className="text-3xl font-semibold text-gray-800 mb-6">Some Students</h2>
     <div className="space-y-8">
       {firstThreeStudents.map(student => (
         <div key={student._id} className="bg-white p-6 rounded-lg shadow-md">
           <h3 className="text-2xl font-semibold text-gray-800">{student.fullName}</h3>

           <p className="text-gray-600 mt-1">Enrolled Courses: {student.courseName}</p>
         </div>
       ))}
     </div>
   </div>
 </div>
  </>
  
  );
};

export default HomePage;
