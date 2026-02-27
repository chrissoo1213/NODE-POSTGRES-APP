const User = require("../models/user.model");

exports.createUser = async (data) => User.create(data);
exports.getAllUsers = async () => User.findAll();
exports.getUserById = async (id) => User.findByPk(id);

exports.updateUser = async (id, data) => {
  const user = await User.findByPk(id);
  if (!user) return null;
  return user.update(data);
};

exports.deleteUser = async (id) => {
  const user = await User.findByPk(id);
  if (!user) return null;
  await user.destroy();
  return true;
};
