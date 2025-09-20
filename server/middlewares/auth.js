import jwt from 'jsonwebtoken'


// const userAuth = async (req, res, next) =>{
//     // const {token} = req.headers;
//     const token = req.headers.authorization?.split(' ')[1] || req.headers.token;
//     if(!token){
//         return res.json({ success: false, message: 'Not Authorized. Login Again'});
//     }

//     try{
//         const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

//         if(tokenDecode.id){
//             req.body.userId = tokenDecode.id;
//         }else{
//             return res.json({success: false, message: 'Not Authorized. Login Again'})
//         }

//         next();

//     }catch(error){
//          res.json({success: false, message: error.message});
//     }
// }
const userAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization || req.headers.token;
  const token = authHeader?.split(' ')[1] || authHeader;

  if (!token) {
    return res.json({ success: false, message: 'Not Authorized. Login Again' });
  }

  try {
    const tokenDecode = jwt.verify(token, process.env.JWT_SECRET);

    if (tokenDecode.id) {
      req.userId = tokenDecode.id; // ✅ Attach to req, not req.body
      next();
    } else {
      return res.json({ success: false, message: 'Not Authorized. Login Again' });
    }
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export default userAuth