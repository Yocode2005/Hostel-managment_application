// ============================================
// USER ROLES
// ============================================

export const USER_ROLES = ["student", "warden", "staff"] as const;

export type UserRole = (typeof USER_ROLES)[number];

// ============================================
// COMMON TYPES
// ============================================

export interface BaseUser {
  id: string;
  name: string;
  mobileNumber: string;
  role: UserRole;
  createdAt?: Date;
}

// ============================================
// STUDENT TYPES
// ============================================

// Allowed student programs
export const PROGRAMS = ["UG", "PG"] as const;

export type Program = (typeof PROGRAMS)[number];

// Allowed branches
export const BRANCHES = [
  "CM",
  "EE",
  "CS",
  "EC",
  "ME",
  "PI",
  "CE",
  "MME",
] as const;

export type Branch = (typeof BRANCHES)[number];

// Allowed hostel blocks
export const HOSTEL_BLOCKS = [
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
] as const;

export type HostelBlock = (typeof HOSTEL_BLOCKS)[number];

// Student registration form
export interface StudentType {
  name: string;
  email: string;
  registrationNumber: string;
  program: Program;
  branch: Branch;
  hostelBlock: HostelBlock;
  roomNumber: string;
  mobileNumber: string;
  password: string;
  confirmPassword: string;
}

// ============================================
// WARDEN TYPES
// ============================================

// Warden registration form
export interface WardenRegisterInput {
  name: string;
  email: string;
  assignedHostel: HostelBlock;
  mobileNumber: string;
  password: string;
  confirmPassword: string;
}


// ============================================
// STAFF TYPES
// ============================================

// Staff categories
export const STAFF_CATEGORIES = [
  "Electrician",
  "Housekeeping",
  "Plumber",
  "Carpenter",
  "Cleaner",
  "Mess",
  "Security Guard",
  "Gardener",
  "Other",
] as const;

export type StaffCategory = (typeof STAFF_CATEGORIES)[number];

// Staff registration form
export interface StaffRegisterInput {
  name: string;
  mobileNumber: string;
  category: StaffCategory;
  password: string;
  confirmPassword: string;
  otp: string;
}



// ============================================
// VALIDATION CONSTANTS
// ============================================

export const PASSWORD_MIN_LENGTH = 8;

export const INSTITUTE_EMAIL_DOMAIN = "@nitjsr.ac.in";

// Student email example:
// 2024ugcm004@nitjsr.ac.in

export const STUDENT_EMAIL_REGEX =
  /^\d{4}(ug|pg)(cm|ee|cs|ec|me|pi|ce|mme)\d+@nitjsr\.ac\.in$/i;

// Warden email:
// Any email ending with @nitjsr.ac.in

export const WARDEN_EMAIL_REGEX =
  /^[^\s@]+@nitjsr\.ac\.in$/i;

// Indian mobile number (10 digits)
export const MOBILE_NUMBER_REGEX = /^[6-9]\d{9}$/;

// Registration number example:
// 2024ugcm004

export const REGISTRATION_NUMBER_REGEX =
  /^\d{4}(ug|pg)(cm|ee|cs|ec|me|pi|ce|mme)\d+$/i;

// ============================================
// VALIDATION HELPERS
// ============================================

export const isValidStudentEmail = (email: string): boolean => {
  return STUDENT_EMAIL_REGEX.test(email.trim());
};

export const isValidWardenEmail = (email: string): boolean => {
  return WARDEN_EMAIL_REGEX.test(email.trim());
};

export const isValidMobileNumber = (mobile: string): boolean => {
  return MOBILE_NUMBER_REGEX.test(mobile.trim());
};

export const isValidPassword = (password: string): boolean => {
  return password.length >= PASSWORD_MIN_LENGTH;
};

export const passwordsMatch = (
  password: string,
  confirmPassword: string
): boolean => {
  return password === confirmPassword;
};

export const isValidRegistrationNumber = (
  registrationNumber: string
): boolean => {
  return REGISTRATION_NUMBER_REGEX.test(registrationNumber.trim());
};
