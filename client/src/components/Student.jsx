import React from 'react';
import { Card } from './ui/card';


const Student = ({student}) => {
  return (

       
          <Card className=" w-72 bg-purple-100 shadow-md rounded-lg overflow-hidden">
            <div className="flex flex-col items-center p-4">
              <img
                src={student.stuImg}
            
                className="w-24 h-24 rounded-full object-cover mb-4 border-4 border-blue-500"
              />
              <h3 className="text-xl font-semibold text-center">{student.fullName}</h3>
              <p className="text-sm text-gray-500">{student.stuId}</p>
              <p className="text-sm text-gray-500">{student.courseName}</p>
            </div>
          </Card>
     
   
  );
};

export default Student;
