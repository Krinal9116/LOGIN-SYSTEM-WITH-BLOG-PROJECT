const express = require('express');

const port = 8015;

const app = express();

const path = require('path');

const db = require('./config/db');

const cookieParser = require('cookie-parser');

app.set('view engine', 'ejs');


app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());  

app.use('/assets', express.static(path.join(__dirname, 'assets')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use('/', require('./routes/adminRoutes'));
// app.use(express.static('public'));
// app.get('/dashboard', authMid, adminCtl.dashboard);


// // auth ONLY routes
// app.get('/dashboard', controller);


app.use('/', require('./routes/adminRoutes'));


app.use(express.static(path.join(__dirname, 'public')));

app.set("views",path.join(__dirname, 'views'));

// app.use(express.static(path.join(__dirname, 'assets')));

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

// app.use("/",require("./routes/adminRoutes"));
// app.use('/admin', require('./routes/adminRoutes'));
// app.use('/', require('./routes/dashboard'));





db();


app.listen(port, (err) => {
    if(err){
        console.log(err);
        return;
    }
    console.log(`Server is Running on port : ${port}`);
});



