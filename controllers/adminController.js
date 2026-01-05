const Admin = require('../models/Admin');

const bcrypt = require('bcrypt');

bcrypt.hash('123456', 10).then(console.log);

const multer = require('multer');

// const adminCtl = require('./controllers/adminController');

// const authMid = require('./middlewares/authMiddleware');


const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, 'uploads'),
    filename: (req, file, cb) => cb(null, Date.now() + file.originalname)
});

const upload = multer({ storage }).single('image');



// exports.signin = (req, res) => res.render('signin');

// exports.checkLogin = async (req, res) => {
//     const admin = await Admin.findOne({ email: req.body.email });
//     if (!admin) return res.redirect('/signin');

//     const match = await bcrypt.compare(req.body.password, admin.password);
//     if (!match) return res.redirect('/signin');

//     res.cookie('adminId', admin._id);
//     res.redirect('/');
// };

exports.signin = (req, res) => res.render('signin');

exports.checksignin = async (req, res) => {
    const admin = await Admin.findOne({ email: req.body.email });
    if (!admin) return res.redirect('/signin');

    const match = await bcrypt.compare(req.body.password, admin.password);
    if (!match) return res.redirect('/signin');

    res.cookie('adminId', admin._id);
    res.redirect('/dashboard');
};


exports.dashboard = (req, res) => res.render('dashboard');


exports.addAdmin = (req, res) => res.render('add-admin');


exports.insertAdmin = (req, res) => {
    upload(req, res, async () => {
        try {
            req.body.password = await bcrypt.hash(req.body.password, 10);

            if (req.file) {
                req.body.image = req.file.filename;
            }

            await Admin.create(req.body);
            res.redirect('/view-admin');
        } catch (err) {
            console.log(err);
            res.redirect('back');
        }
    });
};

exports.viewAdmin = async (req, res) => {
  try {
    const adminRecord = await Admin.find({});
    res.render('view-admin', {
      adminRecord
    });
  } catch (err) {
    console.log(err);
    res.redirect('back');
  }
};

exports.editAdmin = async (req, res) => {
    let admin = await Admin.findById(req.params.id);
    res.render('edit-admin', { admin });
};

exports.updateAdmin = (req, res) => {
    upload(req, res, async () => {
        let data = req.body;

        if (req.file) {
            data.image = req.file.filename;
        }

        await Admin.findByIdAndUpdate(req.params.id, data);
        res.redirect('/view-admin');
    });
};


exports.deleteAdmin = async (req, res) => {
    await Admin.findByIdAndDelete(req.params.id);
    res.redirect('/view-admin');
};


exports.logout = (req, res) => {
    res.clearCookie('adminId');
    res.redirect('/login');
};

// const path = require('path');

// const fs = require('fs');

// module.exports.signin = (req, res) => {
//     try{
//         return res.render('signin');
//     }
//     catch(err){
//         console.log(err);        
//     }
// }

// module.exports.signup = (req, res) => {
//     try {
//         return res.render('signup');
//     } catch (err) {
//         console.log(err);
//     }
// }

// module.exports.signupPost = async (req, res) => {
//     try {
//         req.body.name = req.body.fname + " " + req.body.lname;

//         let admin = await Admin.create(req.body);
//         if (admin) {
//             console.log("Signup Successful");
//             return res.redirect('/');
//         } else {
//             return res.redirect('back');
//         }
//     } catch (err) {
//         console.log(err);
//         return res.redirect('back');
//     }
// }




// module.exports.checkLogin = async (req, res) => {
//     try{
//         // console.log(req.body);
//         let checkEmail = await Admin.findOne({email:req.body.email});
//         // console.log(checkEmail);
//         if(checkEmail){
//             if(checkEmail.password == req.body.password){
//                 console.log("signin Successfully");
//                 return res.render("dashboard");
//             }
//             else{
//                 console.log("Invalid Password");
//                 return res.redirect("/");
//             }
//         }
//         else{
//             console.log("Email I'D is Invalid");
//             return res.redirect("/");       
//         }
//     }
//     catch(err){
//         console.log("Something Wrong");
//         return res.redirect("/");        
//     }
// }

// // module.exports.dashboard = (req, res) => {
// //     try{
// //         return res.render('dashboard');
// //     }
// //     catch(err){
// //         console.log(err);        
// //     }
// // }

// module.exports.profile = async (req, res) => {
//     try{
//         if(req.cookies.admin==undefined){
//             return res.redirect('/');
//         }
//         else{
//             let adminId = req.cookies.admin._id;
//             let adminData = await Admin.findById(adminId);
//             if(adminData){
//                 return res.render('profile', {
//                     adminData
//                 });
//             }
//         }
//     }
//     catch(err){
//         console.log(err);      
//         return res.redirect('/');   
//     }
// }
// module.exports.dashboard = (req, res) => {
//     res.render('dashboard');
// };


// module.exports.addAdmin = (req, res) => {
//     try{
//         return res.render('add-admin');
//     }
//     catch(err){
//         console.log(err);        
//     }
// }

// module.exports.insertAdminData = async(req, res) => {
//     try{
//         req.body.name = req.body.fname+" "+req.body.lname;
//         req.body.avtar = '';
//         if(req.file){
//             req.body.avtar = req.file ? Admin.adPath + "/" + req.file.filename : '';
//         }
//         let adminRecord = await Admin.create(req.body);
//         if(adminRecord){
//             console.log("Admin Record Inserted Successfully..");
//             return res.redirect("/add-admin");
//         }
//         else{
//             console.log("Error in Inserting Admin Record..");
//             return res.redirect('back');
//         }
//     }
//     catch(err){
//         console.log(err);        
//     }
// }

// module.exports.viewAdmin = async (req, res) => {
//     try{
//         let adminRecord = await Admin.find();
//         if(adminRecord){
//             return res.render('view-admin',{
//                 adminRecord
//             });
//         }
//         else{
//             return res.render('view-admin', []);
//         }
//     }
//     catch(err){
//         console.log(err);        
//     }
// }

// module.exports.deleteAdmin = async (req, res) => {
//     try{
//         let adminId = req.params._id;
//         let adminData = await Admin.findById(adminId);
//         if(adminData){
//             let imgPath = path.join(__dirname,"..",adminData.avtar);
//             try{
//                 await fs.unlinkSync(imgPath);
//             }
//             catch(err){
//                 console.log(err);        
//             }

//             let deleteAdmin = await Admin.findByIdAndDelete(adminId);
//             if(deleteAdmin){
//                 console.log("Admin Record Deleted Successfully..");
//                 return res.redirect('/view-admin');
//             }
//             else{
//                 console.log("Error in Deleting Admin Record..");
//                 return res.redirect('back');
//             }
//         }
//         else{
//             console.log(err);
//         }
//     }
//     catch(err){
//         console.log(err);        
//     }
// }

// module.exports.updateAdmin = async (req, res) => {
//     try{
//         let adminId = req.query.adminId;
//         let oldAdminData = await Admin.findById(adminId);
//         if(oldAdminData){
//             return res.render('edit-admin',{oldAdminData});
//         }
//         else{
//             console.log("Record Not Found..");
//             return res.redirect('back');
//         }
//     }
//     catch(err){
//         console.log(err);        
//     }
// }

// module.exports.editAdminData = async (req, res) => {
//     try{
//         const adminId = req.params.id;
//         let oldAdminData = await Admin.findById(adminId);
//         if(oldAdminData){
//             req.body.name = req.body.fname+" "+req.body.lname;
//             req.body.avtar = '';
//             if(req.file){
//                 if(oldAdminData.avtar){
//                     let oldPath = path.join(__dirname,"..",oldAdminData.avtar);
//                     fs.unlinkSync(oldPath);
//                 }
//                 req.body.avtar = Admin.adPath + "/" + req.file.filename;
//             }
//             else{
//                 req.body.avtar = oldAdminData.avtar;
//             }
//             let newadminData = await Admin.findByIdAndUpdate(adminId,req.body);
//             if(newadminData){
//                 console.log("Admin Record Updated Successfully..");
//                 return res.redirect("/view-admin");
//             }
//             else{
//                 console.log("Something Wrong..");
//                 return res.redirect('back');
//             }
//         }
//         else{
//             console.log("Record Not Found..");
//             return res.redirect('back');
//         }        
//     }
//     catch(err){
//         console.log(err);        
//     }
// }