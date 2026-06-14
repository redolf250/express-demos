const express = require("express");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const IORedis = require('ioredis');
const cookieParser = require("cookie-parser");
const app = express();
const PORT = 9000;

const connection = new IORedis({maxRetriesPerRequest: null});

const USERS = [
    { id: 1, email: "user@example.com", password: "test", role: ["User","Manager"]}, // Example hashed pw
    { id: 2, email: "user1@example.com", password: "test1", role: ["Manager"] } // Example hashed pw
];

const ACCESS_TOKEN_SECRET = "short-secret";
const REFRESH_TOKEN_SECRET = "long-secret";

function generateAccessToken(user) {
    return jwt.sign({ id: user.id, email: user.email, role: user.role }, ACCESS_TOKEN_SECRET, { expiresIn: "10m" });
}
function generateRefreshToken(size = 64) {
    return crypto.randomBytes(size).toString("hex");
}
function hashToken(token) {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
}

function authenticate(req, res, next) {
    const authHeader = req.headers["authorization"];
    const token = authHeader?.split(" ")[1];
    if (!token) return res.status(401).json({ message: "Missing access token" });
    jwt.verify(token, ACCESS_TOKEN_SECRET, (err, user) => {
        if (err) return res.status(403).json({ message: "Invalid or expired token" });
        req.user = user;
        next();
    });
}

function authenticateToken(req, res, next) {
    const authHeader = req.headers.authorization;

    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.sendStatus(401);
    }

    jwt.verify(token, ACCESS_TOKEN_SECRET, (err, user) => {
        if (err) {
            return res.sendStatus(403);
        }

        req.user = user;

        next();
    });
}

app.use(express.json());
app.use(cookieParser());

app.post("/api/v1/login", async (req, res) => {
    const { email, password } = req.body;

    const user = USERS.find(u => u.email === email);

    if (user?.password !== password) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    const accessToken = generateAccessToken(user);

    const refreshToken = generateRefreshToken();

    const hashedToken = hashToken(refreshToken);
    const ip =
        req.headers["x-forwarded-for"] ||
        req.socket.remoteAddress;
        await connection.setex(
        `jwt_refresh:${hashedToken}`,
        60 * 60 * 24 * 30,
        JSON.stringify({
            userId: user.id,
            email: user.email,
            role: user.role,
            ip: ip,
            userAgent: req.headers["user-agent"],
            createdAt: Date.now()
        })
    );

    return res.status(200).json({
        tokenType: "Bearer",
        accessToken,
        refreshToken,
        timeStamp: new Date()
    });
});
app.post("/api/v1/refresh", async (req, res) => {

    const { refreshToken } = req.body;

    if (!refreshToken) {
        return res.status(401).json({
            message: "Refresh token required"
        });
    }

    const hashedToken = hashToken(refreshToken);

    // lookup session in redis
    const session = await connection.get(`jwt_refresh:${hashedToken}`);

    if (!session) {
        return res.status(403).json({
            message: "Invalid or expired refresh token"
        });
    }

    const parsedSession = JSON.parse(session);

    // recreate user payload
    const user = {
        id: parsedSession.userId,
        email: parsedSession.email
    };

    // ROTATION:
    // remove old refresh token
    await connection.del(`jwt_refresh:${hashedToken}`);

    // create new refresh token
    const newRefreshToken = generateRefreshToken();
    const newHashedToken = hashToken(newRefreshToken);

    // save new refresh token
    await connection.setex(
        `jwt_refresh:${newHashedToken}`,
        60 * 60 * 24 * 30,
        JSON.stringify({
            userId: user.id,
            email: user.email,
            createdAt: Date.now()
        })
    );

    // create new access token
    const newAccessToken = generateAccessToken(user);

    return res.status(200).json({
        tokenType: "Bearer",
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
        timeStamp: new Date()
    });
});
app.post("/api/v1/logout", async (req, res) => {

    const { refreshToken } = req.body;

    if (!refreshToken) {
        return res.status(400).json({
            message: "Refresh token required"
        });
    }

    const hashedToken = hashToken(refreshToken);

    // remove refresh session
    await connection.del(`jwt_refresh:${hashedToken}`);

    return res.status(200).json({
        message: "Logged out successfully",
        timeStamp: new Date()
    });
});

32
//Browser Base Authentication
app.post("/api/v2/login", async (req, res) => {
    const { email, password } = req.body;

    const user = USERS.find(u => u.email === email);

    if (user?.password !== password) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    const accessToken = generateAccessToken(user);

    const refreshToken = generateRefreshToken();

    const hashedToken = hashToken(refreshToken);
    const ip =
        req.headers["x-forwarded-for"] ||
        req.socket.remoteAddress;
    await connection.setex(
        `jwt_refresh:${hashedToken}`,
        60 * 60 * 24 * 30,
        JSON.stringify({
            userId: user.id,
            email: user.email,
            ip: ip,
            userAgent: req.headers["user-agent"],
            createdAt: Date.now()
        })
    );

    // store refresh token in cookie
    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true, // HTTPS only
        sameSite: "strict",
        maxAge: 1000 * 60 * 60 * 24 * 30,
        path: "/api/v1/refresh"
    });

    return res.status(200).json({
        tokenType: "Bearer",
        accessToken,
        timeStamp: new Date()
    });
});
app.post("/api/v2/refresh", async (req, res) => {

    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({
            message: "Refresh token missing"
        });
    }

    const hashedToken = hashToken(refreshToken);

    const session = await connection.get(
        `jwt_refresh:${hashedToken}`
    );

    if (!session) {
        return res.status(403).json({
            message: "Invalid refresh token"
        });
    }

    const parsed = JSON.parse(session);

    // rotate old token
    await connection.del(
        `jwt_refresh:${hashedToken}`
    );

    const newRefreshToken = generateRefreshToken();

    const newHashed = hashToken(newRefreshToken);

    await connection.setex(
        `jwt_refresh:${newHashed}`,
        60 * 60 * 24 * 30,
        JSON.stringify({
            userId: parsed.userId,
            email: parsed.email,
            createdAt: Date.now()
        })
    );

    // rotate cookie
    res.cookie("refreshToken", newRefreshToken, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 1000 * 60 * 60 * 24 * 30,
        path: "/api/v1/refresh"
    });

    return res.status(200).json({
        tokenType: "Bearer",
        accessToken: generateAccessToken(parsed),
        timeStamp: new Date()
    });
});
app.post("/api/v2/logout", async (req, res) => {

    const refreshToken = req.cookies.refreshToken;

    // no cookie
    if (!refreshToken) {
        return res.status(200).json({
            message: "Already logged out",
            timeStamp: new Date()
        });
    }

    const hashedToken = hashToken(refreshToken);

    // remove refresh session from redis
    await connection.del(`jwt_refresh:${hashedToken}`);

    // clear browser cookie
    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        path: "/api/v2/refresh"
    });

    return res.status(200).json({
        message: "Logged out successfully",
        timeStamp: new Date()
    });
});


app.get("/api/v1/profile", authenticateToken, authorizeRoles("User"), (req, res) => {
    res.status(200).json({
        message: "Welcome back!",
        user: req.user,
        newAccessToken: res.locals.newAccessToken
    });
});

function authorizeRole(...allowedRoles) {
    return (req, res, next) => {
        const user = req.user;

        if (!user) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }

        if (!allowedRoles.includes(user.role)) {
            return res.status(403).json({
                message: "Forbidden"
            });
        }

        next();
    };
}

function authorizeRoles(...allowedRoles) {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({
                message: "Unauthorized"
            });
        }

        const hasRole = req.user.role.some(role =>
            allowedRoles.includes(role)
        );

        if (!hasRole) {
            return res.status(403).json({
                message: "Forbidden"
            });
        }

        next();
    };
}

// await fetch("/api/v1/refresh", {
//     method: "POST",
//     credentials: "include"
// });

// function isTokenExpired(token) {
//     const [, payloadBase64] = token.split(".");
//     const payload = JSON.parse(atob(payloadBase64));
//     const exp = payload.exp * 1000; // convert to ms
//     return Date.now() >= exp;
// }

// if (isTokenExpired(accessToken)) {
//     const { accessToken: newToken } = await api.post("/refresh", {
//         refreshToken: secureStore.get("refreshToken")
//     });
//     secureStore.save("accessToken", newToken);
// }

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://localhost:${PORT}`);
});