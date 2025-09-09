// import {verifyJWT} from "../Utils/jwt.js";


// export const AdminRequests = async (req, res)=>{
//     try{
//         const jwtToken = req.headers ["authorization"].split("Bearer " )[1];
        
//         if(!jwtToken){
//             return res.status(401).json({message:"Missing TKoen"})
//         }
//         const userInfo = verifyJWT(jwtToken);

//         if(!userInfo){
//             return res.status(401).json({message:"Login Expired"});

//         }
//         res.status(200).json({
//             ok: true,
//         });
//     }catch(err){
//         res.status(500).json({
//             ok : false,
//         });
//     }

// };





// controllers/AdminRequests.js
export const AdminRequests = async (req, res) => {
  try {
    // req.user is populated by authMiddleware
    // You can access user info like: req.user.id, req.user.email
    const user = req.user;

    // Example: return some admin-specific data
    const requests = [
      { id: 1, name: "Request A", status: "Pending" },
      { id: 2, name: "Request B", status: "Approved" },
    ];

    res.status(200).json({
      ok: true,
      user: { id: user.id, email: user.email }, // current logged-in user info
      requests, // admin requests data
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      ok: false,
      msg: "Server error",
    });
  }
};
