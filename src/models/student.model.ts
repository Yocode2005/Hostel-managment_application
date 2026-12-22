import mongoose, { Schema, Document } from "mongoose";

// Define the Student interface extending Document
export interface Student extends Document {
  name: string;
  email: string;
  RegistrationNumber: string;
  Branch: string;
  HostelBlock: string;
  RoomNumber: string;
  MobileNumber: string;
  password: string;
}
// Define the Student schema
const StudentSchema: Schema<Student> = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  RegistrationNumber: { type: String, required: true, unique: true },
  Branch: { type: String, required: true },
  HostelBlock: { type: String, required: true },
  RoomNumber: { type: String, required: true },
  MobileNumber: { type: String, required: true, unique: true },
  password: { type: String, required: true, minlength: 6 },
});

// similary for Warden
export interface Warden extends Document {
  name: string;
  email: string;
  AssignedHostel: string;
  MobileNumber: string;
  password: string;
}

const WardenSchema: Schema<Warden> = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  AssignedHostel: { type: String, required: true },
  MobileNumber: { type: String, required: true, unique: true },
  password: { type: String, required: true, minlength: 6 },
});

// similary for HostelStaff
export interface HostelStaff extends Document {
  name: string;
  MobileNumber: string;
  Category: string;
  password: string;
}

const HostelStaffSchema: Schema<HostelStaff> = new Schema({
  name: { type: String, required: true },
  MobileNumber: { type: String, required: true, unique: true },
  Category: { type: String, required: true },
  password: { type: String, required: true, minlength: 6 },
});

export const StudentModel = mongoose.model<Student>("Student", StudentSchema);
export const WardenModel = mongoose.model<Warden>("Warden", WardenSchema);
export const HostelStaffModel = mongoose.model<HostelStaff>("HostelStaff", HostelStaffSchema);