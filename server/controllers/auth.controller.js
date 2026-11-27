import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { expressjwt } from "express-jwt";
import config from "./../../config/config.js";

const signin = async (req, res) => {
  try {
    let user = await User.findOne({ email: req.body.email });
    if (!user) return res.status(401).json({ error: "User not found" });
    if (!user.authenticate(req.body.password)) {
      return res.status(401).send({ error: "Email and password don't match." });
    }
    const token = jwt.sign({ _id: user._id, role: user.role }, config.jwtSecret);
    res.cookie("t", token, { expire: new Date() + 9999 });
    return res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(401).json({ error: "Could not sign in" });
  }
};

const signout = (req, res) => {
  res.clearCookie("t");
  return res.status(200).json({
    message: "signed out",
  });
};

const requireSignin = expressjwt({
  secret: config.jwtSecret,
  algorithms: ["HS256"],
  userProperty: "auth",
});

const getRole = async (req) => {
  if (!req.auth || !req.auth._id) return null;
  const user = await User.findById(req.auth._id).select("role");
  return user ? user.role : null;
};

const isAdmin = async (req, res, next) => {
  try {
    const role = await getRole(req);
    if (role !== "admin") {
      return res.status(403).json({ error: "Admin access required" });
    }
    req.isAdmin = true;
    next();
  } catch (err) {
    return res.status(403).json({ error: "Admin access required" });
  }
};

const hasAuthorization = async (req, res, next) => {
  try {
    const isOwner = req.profile && req.auth && req.profile._id == req.auth._id;
    const role = await getRole(req);
    req.isAdmin = role === "admin";
    if (!isOwner && !req.isAdmin) {
      return res.status(403).json({
        error: "User is not authorized",
      });
    }
    next();
  } catch (err) {
    return res.status(403).json({ error: "User is not authorized" });
  }
};

export default { signin, signout, requireSignin, isAdmin, hasAuthorization };
