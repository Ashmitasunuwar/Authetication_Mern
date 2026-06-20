
const User = require('../model/user')
const jwt = require('jsonwebtoken')
const keys = require('../env')
const { hashPassword, comparePassword } = require('../helpers/auth')

const test = async (request, response) => {

    response.send("Auth route is working perfectly");
}

const handleUserRegistration = async (request, response) => {
    // Registration logic will go here
    //400 for validation errors
    try {
        console.log('request body', request.body);

        const { username, email, password } = request.body;
        if (!username) {
            return response.status(400).json({ message: 'UserName is required!' })
        }
        if (!password || password.length < 6) {
            return response.status(400).json({ message: 'Password is required and should be at least 6 characters long' })
        }
        //check if email exits 

        const exist = await User.findOne({ email: email })
        if (exist) {
            //409 for duplicate email
            return response.status(409).json({ message: 'Email is already taken! Try new one ' })
        }
        //register user
        const hashedPassword = await hashPassword(password); //coming on  req body
        const newUser = await User.create({
            name: username,
            email: email,
            password: hashedPassword
        })

        console.log('New User Created', newUser);
        //201 for successful registration
        return response.status(201).json({
            message: 'Registration Successful, Please login',
            user: {
                name: newUser.name,
                email: newUser.email,
                id: newUser._id
            }
        })

    }
    catch (error) {
        console.log("Error in user registration", error);
        return response.status(500).json({ message: "Server error. Try again later." });

    }
}
//login endpoints
const handleUserLogin = async (req, response) => {
    try {
        console.log("here handel login")
        const { email, password } = req.body;
        //check if user exists 
        const user = await User.findOne({ email: email });//registered user in  database
        if (!user) {
            return response.json({ message: 'No user found' })
        }
        //check if password match
        const match = await comparePassword(password, user.password);
        if (match) {
            //the match is a true and email exists then we need to assign a webtoken
            //which is a cookie usually to this user so that we track the user or validate the user throughout 
            //the application

            /*If login success → generate JWT → send it as a cookie 
            → return user data.
           If login fail → return error message.*/

            jwt.sign({ email: user.email, id: user._id, username: user.name }, keys.JWT_SECRET, {},
                (error, token) => {
                    if (error) throw error;
                    response.cookie('token', token).json(user);
                    //This allows you to track/validate user across the app because
                    //  the browser now sends the "token" cookie automatically with
                    //  every request.
                })
            //  return response.json({ message: 'welcome to my app' })
        }
        else {
            return response.status(409).json({ message: 'password do not match' })

        }
    }



    catch (error) {
        console.log("Login", error);
        return response.status(500).json({ message: "Server error. Try again later." });

    }

}

//getProfile API

const getProfile = async (req, res) => {
    try {
        console.log('req', req.cookies)
        // const { token } = req.cookies;
        const token = req.cookies.token;
        if (token) {
            jwt.verify(token, keys.JWT_SECRET, {}, (error, user) => {
                console.log('user', user)  // ✅ return decoded user info (from jwt.sign)
                if (error) res.status(401).json({ message: "Invalid or expired token" });
                res.json(user)// ✅ no token means no logged-in user


            })
        }
        else {
            res.json(null)

        }
    }
    catch (error) {
        return res.status(500).json({ message: "Server error. Try again later." });

    }

}

module.exports = { test, handleUserRegistration, handleUserLogin, getProfile }