
const jwt = require("jsonwebtoken");

function checkLogin(req, res, next) {
    try {
        let header = req.headers.authorization;

        if (!header) {
            return res.send("Please login first");
        }

        let token = header.split(" ")[1];

        let user = jwt.verify(token, "thisisyourprivatekey");

        req.user = user;

        next();

    } catch (error) {
        res.send("Please login first");
    }
}

module.exports = checkLogin;
