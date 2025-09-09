import jwt from "jsonwebtoken";



export const signJWT =(payload)=>{
     try{const token = jwt.sign(payload, process.env.SECRET_KEY,{
        expiresIn:"3h"

     } )
    return token;
     }
         catch(err){
            console.log(err)
         }
  };

  export const verifyJWT =(token)=>{
     try{
          const data = jwt.verify(token, process.env.SECRET_KEY);

    return data;
     }
         catch(err){
           console.log(err)
         }
  };