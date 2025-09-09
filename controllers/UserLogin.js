// import {signJWT} from "../Utils/jwt.js";

// export const UserLogin = async (req, res)=>{
//     console.log(req.body);
//     const {email, password}= req.body;
//     try{
//         const userFound={
//             email: email,
//             userId :"1234",
//         };

        
//         const jwtToken = signJWT(userFound);
//         console.log(jwtToken)
//         res.status(200).json({
//             ok: true,
//             jwtToken:jwtToken,

//         });

//     }catch(err){
        
//         res.status(500).json({
//             ok : false,
//         });
//     }
// }





import bcrypt from "bcrypt";
import { User } from "../Models/users.js";   // 👈 your Mongoose User model
import { signJWT } from "../Utils/jwt.js";  // 👈 your JWT helper

export const UserLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    // 1. Find user in database
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({
        ok: false,
        msg: "Invalid email or password",
      });
    }

    // 2. Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({
        ok: false,
        msg: "Invalid email or password",
      });
    }

    // 3. Generate JWT if valid
    const jwtToken = signJWT({
      id: user._id,
      email: user.email,
    });

    // 4. Send response
    res.status(200).json({
      ok: true,
      jwtToken,
      user: {
        id: user._id,
        email: user.email,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      ok: false,
      msg: "Server error",
    });
  }
};
