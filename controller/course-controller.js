const Course = require('../models/course')


module.exports.addCourse =async(req,res)=>{
    const {name,duration,description,fees} = req.body.formData;
    const {image} = req.body;
    const userId=req.user.id;

    try {
        if(!name || !duration || !description ||!fees || !image  ){
            return res.json({
                message:"pls fill all fields",
                success:false
            })
        }
        const course  = await new Course({
            name,
            duration,
           description,
          fees,
          userId,
          courseImg:image
          });
      
          await course.save().then(() => console.log("Course add  successfully"))
            .catch((err) => console.log(err));

            res.json({
                message:"Course Added Successully",
                success:true,
                course:{
                    name:course.name,
                    duration:course.duration,
                   description:course.description,
                  fees:course.fees,
                  courseImg:course.courseImg

                  
                }
            })
      
    
    } catch (error) {
        res.json({
            message:"internal server error",
            success:false,
        
        })
    }
   


}




module.exports.getAllCourses= async(req,res)=>{
    const userId= req.user.id;

    try {
        const courses = await Course.find({userId});

        if(courses){
            res.json({
                message:"courses fetched succesfully",
                success:true,
                courses:courses
            })
        }

    } catch (error) {
        console.log(error)
        res.json({
            message:"internal Server error",
            success:false,
          
        })
    }
}