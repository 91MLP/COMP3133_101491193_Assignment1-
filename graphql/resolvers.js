const User = require("../models/User");
const Employee = require("../models/Employee");
const jwt = require("jsonwebtoken");
const { uploadImage } = require("../utils/cloudinary");

const resolvers = {
  Query: {
    // Login - returns JWT token
    login: async (_, { usernameOrEmail, password }) => {
      const user = await User.findOne({
        $or: [{ username: usernameOrEmail }, { email: usernameOrEmail }],
      });

      if (!user) {
        throw new Error("Invalid credentials");
      }

      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        throw new Error("Invalid credentials");
      }

      const token = jwt.sign(
        { id: user._id, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: "24h" }
      );

      return { token, user };
    },

    // Get all employees
    getAllEmployees: async () => {
      return Employee.find();
    },

    // Search employee by ID
    searchEmployeeById: async (_, { id }) => {
      const employee = await Employee.findById(id);
      if (!employee) {
        throw new Error("Employee not found");
      }
      return employee;
    },

    // Search employees by designation or department
    searchEmployeeByDesignationOrDepartment: async (
      _,
      { designation, department }
    ) => {
      const filter = {};
      if (designation) filter.designation = new RegExp(designation, "i");
      if (department) filter.department = new RegExp(department, "i");

      if (Object.keys(filter).length === 0) {
        throw new Error(
          "Please provide at least a designation or department to search"
        );
      }

      return Employee.find(filter);
    },
  },

  Mutation: {
    // Signup - create new user
    signup: async (_, { username, email, password }) => {
      const existingUser = await User.findOne({
        $or: [{ username }, { email }],
      });
      if (existingUser) {
        throw new Error("Username or email already exists");
      }

      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters");
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        throw new Error("Invalid email format");
      }

      const user = new User({ username, email, password });
      await user.save();
      return user;
    },

    // Add new employee
    addEmployee: async (_, args) => {
      const existingEmployee = await Employee.findOne({ email: args.email });
      if (existingEmployee) {
        throw new Error("Employee with this email already exists");
      }

      if (args.salary < 1000) {
        throw new Error("Salary must be at least 1000");
      }

      const validGenders = ["Male", "Female", "Other"];
      if (!validGenders.includes(args.gender)) {
        throw new Error("Gender must be Male, Female, or Other");
      }

      // Upload photo to Cloudinary if provided
      if (args.employee_photo) {
        args.employee_photo = await uploadImage(args.employee_photo);
      }

      const employee = new Employee(args);
      await employee.save();
      return employee;
    },

    // Update employee by ID
    updateEmployee: async (_, { id, ...updates }) => {
      if (updates.salary !== undefined && updates.salary < 1000) {
        throw new Error("Salary must be at least 1000");
      }

      if (updates.gender) {
        const validGenders = ["Male", "Female", "Other"];
        if (!validGenders.includes(updates.gender)) {
          throw new Error("Gender must be Male, Female, or Other");
        }
      }

      // Upload new photo to Cloudinary if provided
      if (updates.employee_photo) {
        updates.employee_photo = await uploadImage(updates.employee_photo);
      }

      // Remove undefined fields
      Object.keys(updates).forEach(
        (key) => updates[key] === undefined && delete updates[key]
      );

      const employee = await Employee.findByIdAndUpdate(id, updates, {
        new: true,
        runValidators: true,
      });

      if (!employee) {
        throw new Error("Employee not found");
      }

      return employee;
    },

    // Delete employee by ID
    deleteEmployee: async (_, { id }) => {
      const employee = await Employee.findByIdAndDelete(id);
      if (!employee) {
        throw new Error("Employee not found");
      }
      return employee;
    },
  },
};

module.exports = resolvers;
