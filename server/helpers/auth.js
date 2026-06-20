const bcrypt = require('bcrypt');

// const hashPassword = (password) => {
//     return new Promise((resolve, reject) => {
//         bcrypt.genSalt(12, (err, salt) => {
//             if (err) return reject(err);
//             bcrypt.hash(password, salt, (err, hashedPassword) => {
//                 if (err) return reject(err);
//                 resolve(hashedPassword);
//             })
//         })
//     })
// }

const hashPassword = async (password) => {
    try {
        const salt = await bcrypt.genSalt(12);   // generate salt
        const hashedPassword = await bcrypt.hash(password, salt); // hash with salt
        return hashedPassword;   // final result
    } catch (err) {
        console.log("Error in hashing password", err);
        throw err; // rethrow the error to be handled by the caller
    }

};

const comparePassword = async (plainPassword, hashedPassword) => {
    //returns true or false 
    return await bcrypt.compare(plainPassword, hashedPassword);
};


// plainPassword → the one user typed at login.

// hashedPassword → the one saved in DB during registration.

// bcrypt.compare internally applies the same salt & hashing algorithm, then checks if they match.

// Returns true or false.

module.exports = { hashPassword, comparePassword };