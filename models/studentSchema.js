import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    userName: {
      type: String,
    },
    studentId: {
      type: String,
      required: true,
      unique: true,
      length: 4,
    },
    mobileNumber: {
      type: String,
    },
    email: {
      type: String,
    },
    password: {
      type: String,
    },
    city: {
      type: String,
    },
    resetPasswordToken: String,
    resetPasswordExpires: Date,

    // hasUsedFreeExam: {
    //   type: Boolean,
    //   default: false,
    // },
    // isSubscribed: {
    //   type: Boolean,
    //   default: false,
    // },
    // subscriptionPackage: {
    //   type: String,
    // },
    // subscriptionValidTill: {
    //   type: Date,
    // },
  },
  { timestamps: true }
);

userSchema.methods.toJSON = function () {
  let obj = this.toObject();
  delete obj.password;
  return obj;
};

const User = mongoose.model("User", userSchema);
export default User;
