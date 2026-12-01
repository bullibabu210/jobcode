const DB = require('../../config/db')

const getcertificationDetails = async (req, res , next )=>{
    try{
       const {users_id} = req.query;

       if(!users_id){
            return res.status(400).json({
               status: 400,
               message:'Missing users_id in request query.',
            });
       }

       const [result]= await DB.execute(
            `SELECT * FROM  certification WHERE users_id = ?`,
            [users_id]
        );
        return  res.status(200).json({
            status: 200,
            message: 'Certification details fetched successfully.',
             result
        })

    }
    catch(error){
        console.log(error.error);
        return res.status(500).json({
            status: 500,
            message: 'Database error occurred.',
            error:error.message
        });
    }
}
module.exports = { getcertificationDetails } 