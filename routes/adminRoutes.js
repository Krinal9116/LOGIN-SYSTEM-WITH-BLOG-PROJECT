const express = require('express');
const route = express.Router();

const adminCtl = require('../controllers/adminController');
// const Admin = require('../models/Admin');
const authMid = require('../middlewares/authMiddleware');
// console.log("Routing..");

route.get('/dashboard', authMid, adminCtl.dashboard);


route.get('/add-admin', authMid, adminCtl.addAdmin);

route.post('/insertAdminData', authMid, adminCtl.insertAdmin);

route.get('/editAdminData/:id', authMid, adminCtl.editAdmin);

route.get('/logout', authMid, adminCtl.logout);

route.get('/deleteAdmin/:id', authMid, adminCtl.deleteAdmin);





// PUBLIC
route.get('/', adminCtl.signin);
route.get('/signin', adminCtl.signin);
route.post('/checksignin', adminCtl.checksignin);

// route.get('/signup', adminCtl.signup);
// route.post('/signup', adminCtl.signupPost);

// // PROTECTED
// route.get('/dashboard',  adminCtl.dashboard);
// route.get('/add-admin',auth, adminCtl.addAdmin);

// route.post(
//   '/insertAdminData',
//   auth,adminCtl.addAdmin);


// route.get('/profile',auth, adminCtl.profile);
// routes.get('/editAdminData/:id', auth, adminCtl.editAdmin);
route.get('/view-admin',authMid,  adminCtl.viewAdmin);
// route.get('/deleteAdmin/:_id',auth,  adminCtl.deleteAdmin);
route.get('/updateAdmin/:_id',authMid,  adminCtl.updateAdmin);


// routes.get('/logout', auth, adminCtl.logout);
module.exports = route;







// const express = require('express');

// const route = express.Router();

// console.log("Routing..");

// const adminCtl = require('../controllers/adminController');

// const Admin = require('../models/Admin');

// const authMid = require('../middlewares/authMiddleware');

// route.get('/', adminCtl.signin);

// route.get('/', adminCtl.signup);

// route.get('/signin', adminCtl.signin);

// module.exports = route;


// route.post('/checkLogin', adminCtl.checkLogin);

// route.post('/checkLogin', adminCtl.checkLogin);

// route.post('/checkSignin', adminCtl.checksignin);

// route.post('/checkSignup', adminCtl.checksignup);

// route.get('/dashboard', adminCtl.dashboard);

// route.get('/add-admin', adminCtl.addAdmin);

// route.post('/insertAdminData',Admin.uploadAdminImages ,adminCtl.insertAdminData);

// route.get('/view-admin', adminCtl.viewAdmin);

// route.get('/deleteAdmin/:_id', adminCtl.deleteAdmin);

// route.get('/updateAdmin/', adminCtl.updateAdmin);

// route.post('/editAdminData/:id',Admin.uploadAdminImages,adminCtl.editAdminData);

// module.exports = route;