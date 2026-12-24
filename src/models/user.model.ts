import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  mobileNumber: string;
  password: string;
  role: "student" | "warden" | "staff";
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    mobileNumber: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },

    role: {
      type: String,
      enum: ["student", "warden", "staff"],
      required: true,
    },
  },
  {
    timestamps: true,
    discriminatorKey: "role",
  },
);
export const UserModel =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

interface IStudent extends IUser {
  email: string;
  registrationNumber: string;
  branch: string;
  hostelBlock: string;
  roomNumber: string;
}

const StudentSchema = new Schema<IStudent>({
  email: {
    type: String,
    required: true,
    lowercase: true,
  },

  registrationNumber: {
    type: String,
    required: true,
    unique: true,
  },

  branch: {
    type: String,
    required: true,
  },

  hostelBlock: {
    type: String,
    required: true,
  },

  roomNumber: {
    type: String,
    required: true,
  },
});

export const StudentModel = UserModel.discriminator<IStudent>(
  "Student",
  StudentSchema,
);

interface IWarden extends IUser {
  email: string;
  assignedHostel: string;
}

const WardenSchema = new Schema<IWarden>({
  email: {
    type: String,
    required: true,
    lowercase: true,
  },

  assignedHostel: {
    type: String,
    required: true,
  },
});

export const WardenModel = UserModel.discriminator<IWarden>(
  "Warden",
  WardenSchema,
);

interface IStaff extends IUser {
  category: string;
}

const StaffSchema = new Schema<IStaff>({
  category: {
    type: String,
    required: true,
  },
});

export const HostelStaffModel = UserModel.discriminator<IStaff>(
  "Staff",
  StaffSchema,
);
