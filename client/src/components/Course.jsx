import React from 'react'

  
export default function Course({course}) {
  return (
    <>
      <div className='w-72 flex-col flex justify-center items-center border-1 rounded-md bg-purple-200 shadow-md' >
  
  <div>
  <img src={course.courseImg} className='rounded-md'/>
  </div>
  <div className='flex flex-col justify-center items-center'>
  <h1 className='text-xl text-semibold'>{course.name}</h1>
  <p>{course.description}</p>
  </div>
</div>

    </>
  )
}
