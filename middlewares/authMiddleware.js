// module.exports = (req, res, next) => {
//     if(req.signedCookies.authToken){
//         next();
//     }
//     else{
//         res.redirect("/login");
//     }
// }


const Admin = require('../models/Admin');


module.exports = async (req, res, next) => {
    if (!req.cookies.adminId) {
        return res.redirect('/');
    }


   let admin = await Admin.findById(req.cookies.adminId);
if (!admin) {
    return res.redirect('/');
}

res.locals.adminData = admin;

next();

};