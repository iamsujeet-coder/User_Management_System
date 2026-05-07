const { Parser } = require("json2csv");
const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");

const buildSearchFilter = (searchQuery = "") => {
  if (!searchQuery.trim()) {
    return {};
  }

  const regex = new RegExp(searchQuery.trim(), "i");
  return {
    $or: [
      { firstName: regex },
      { lastName: regex },
      { email: regex },
      { role: regex },
      { phone: regex },
    ],
  };
};

const createUser = asyncHandler(async (req, res) => {
  const user = await User.create(req.body);
  res.status(201).json({ success: true, message: "User created", data: user });
});

const getUsers = asyncHandler(async (req, res) => {
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.max(Number(req.query.limit) || 10, 1);
  const skip = (page - 1) * limit;

  const [users, total] = await Promise.all([
    User.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(),
  ]);

  res.status(200).json({
    success: true,
    data: users,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    },
  });
});

const searchUsers = asyncHandler(async (req, res) => {
  const query = req.query.q || "";
  const page = Math.max(Number(req.query.page) || 1, 1);
  const limit = Math.max(Number(req.query.limit) || 10, 1);
  const skip = (page - 1) * limit;
  const filter = buildSearchFilter(query);

  const [users, total] = await Promise.all([
    User.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
    User.countDocuments(filter),
  ]);

  res.status(200).json({
    success: true,
    data: users,
    pagination: {
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit) || 1,
    },
  });
});

const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }
  return res.status(200).json({ success: true, data: user });
});

const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }
  return res
    .status(200)
    .json({ success: true, message: "User updated", data: user });
});

const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found" });
  }
  return res.status(200).json({ success: true, message: "User deleted" });
});

const exportUsersCsv = asyncHandler(async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 }).lean();

  const parser = new Parser({
    fields: [
      { label: "First Name", value: "firstName" },
      { label: "Last Name", value: "lastName" },
      { label: "Email", value: "email" },
      { label: "Phone", value: "phone" },
      { label: "Gender", value: "gender" },
      { label: "Status", value: "status" },
      { label: "Role", value: "role" },
      { label: "Address", value: "address" },
      { label: "Bio", value: "bio" },
      { label: "Created At", value: "createdAt" },
    ],
  });

  const csv = parser.parse(users);

  res.header("Content-Type", "text/csv");
  res.attachment("users.csv");
  res.send(csv);
});

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  searchUsers,
  exportUsersCsv,
};
