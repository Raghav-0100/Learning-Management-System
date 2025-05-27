import User from "../model/UserModel.js";
import bcrypt from "bcryptjs";
import { generateTokenAndSaveInCookies } from "../jwt/token.js";
import { userSchema, userloginSchema } from "../model/ValidateSchema.js";
import { successResponse, errorResponse } from "../response.js";
import i18n from '../i18n.js';

export const register = async (req, res) => {
  try {
    const { email, username, password } = req.body;

    const validation = userSchema.safeParse({ email, username, password });
    if (!validation.success) {
      const errorMessage = validation.error.errors.map((err) => err.message);
      return errorResponse(res, 400, errorMessage);
    }

    const user = await User.aggregate([
      {
        $match: {
          $or: [{ email: email }, { username: username }]
        }
      }
    ]);

    if (user.length > 0) {
      return errorResponse(res, 400, res.__('signup.same'));
    }

    const hashPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ email, username, password: hashPassword });
    await newUser.save();


    if (newUser) {
      const token = await generateTokenAndSaveInCookies(newUser._id, res);

      return res.status(201).json({
        message:res.__('signup.success'),
        token,
        user: {
          email: newUser.email,
          username: newUser.username
        }
      });
    }
  } catch (error) {
    console.log(error);
    return errorResponse(res,500,res.__('signup.error'))
  }
};

export const login = async (req, res) => {
  try {
    const { identifier, password } = req.body;

    const validation = userloginSchema.safeParse({ identifier, password });
    if (!validation.success) {
      const errorMessage = validation.error.errors.map((err) => err.message);
      return errorResponse(res, 400, errorMessage);
    }

    const user = await User.aggregate([
      {
        $match: {
          $or: [{ email: identifier }, { username: identifier }]
        }
      },
      {
        $project: {
          email: 1,
          username: 1,
          password: 1,
          role: 1, 
        }
      }
    ]);

    if (user.length === 0) {
      return errorResponse(res,400,res.__('login.invalidCredentials'));
    }

    const isMatch = await bcrypt.compare(password, user[0].password);
    if (!isMatch) {
      return errorResponse(res,400,res.__('login.invalidCredentials'));
    }

    const token = await generateTokenAndSaveInCookies(user[0]._id, res);

    return res.status(200).json({
      message:res.__('login.success'),
      token,
      user: {
        email: user[0].email,
        username: user[0].username,
        role: user[0].role,
        cart:user[0].cart 
      }
    });
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500, `Internal server error: ${error.message}`);
  }
};


export const logout = (req, res, next) => {
  try {
    req.logout(function (err) {
      if (err) return next(err);

      req.session.destroy(() => {
        res.clearCookie("connect.sid");
        res.clearCookie("token", { path: "/" });
        return res.redirect("/");
      });
    });
  } catch (error) {
    console.log(error);
    return errorResponse(res, 500,res.__('logout.error'));
  }
};


export const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findOne({ email: req.user.email }).select("+password");
    if (!user) return errorResponse(res, 404, res.__('changePassword.error1'));

    const isMatch = await bcrypt.compare(currentPassword, user.password);
    if (!isMatch) return errorResponse(res, 401,  res.__('changePassword.error2'));

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;

    await user.save();

    res.status(200).json({message:res.__('changePassword.success')});
  } catch (error) {
    console.log(error);
    errorResponse(res, 500,  res.__('changePassword.error'));
  }
};

export const getCourseProgress = async (req, res) => {
  const user = await User.findById(req.user._id);
  const progress = user.courseProgress.find(p => p.courseId.toString() === req.params.courseId);
  res.json(progress ? progress.checkedLectures : {});
};

export const updateCourseProgress = async (req, res) => {
  const user = await User.findById(req.user._id);
  const { courseId } = req.params;
  const { checkedLectures } = req.body;

  let progress = user.courseProgress.find(p => p.courseId.toString() === courseId);
  if (progress) {
    progress.checkedLectures = checkedLectures;
  } else {
    user.courseProgress.push({ courseId, checkedLectures });
  }

  await user.save();
  res.json({ message: res.__('updateCourseProgress.success') });
};

export const getUsers = async (req, res) => {
  try {
    const userId = req.user._id;

    const profile = await User.findById(userId).populate("cart"); 

    if (!profile) {
      return res.status(404).json({ message: res.__('getUsers.error1')});
    }

    res.json({ user: profile });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error:  res.__('getUsers.error2') });
  }
};

export const clearCart = async (req, res) => {
  try {
    if (!req.user || !req.user._id) {
      return res.status(401).json({ error: res.__('clearCart.error1') });
    }

    const user = await User.findByIdAndUpdate(
      req.user._id,
      { $set: { cart: [] } },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ error: res.__('clearCart.error2')  });
    }

    return res.status(200).json({
      success: true,
      message: res.__('clearCart.success') ,
      cart: user.cart,
    });
  } catch (error) {
  //  console.error("Error Clearing Cart:", error);
    return res.status(500).json({ error: res.__('clearCart.error3')  });
  }
};


export const getOwnedCourses = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate("ownedCourses");
    if (!user) {
      return res.status(404).json({ error: res.__('getOwnedCourses.error1') });
    }
    res.json({ ownedCourses: user.ownedCourses });
  } catch (err) {
   // console.error("Error fetching owned courses:", err);
    res.status(500).json({ error: res.__('getOwnedCourses.error2') });
  }
};
