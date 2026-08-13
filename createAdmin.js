const bcrypt = require("bcryptjs");
const { sequelize, User } = require("./models");

const createAdmin = async () => {
  try {
    await sequelize.sync();

    const username = "admin";
    const password = "admin123";

    const existingUser = await User.findOne({
      where: { username },
    });

    if (existingUser) {
      console.log("Admin user already exists.");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      username,
      password: hashedPassword,
    });

    console.log("Admin user created successfully.");
    console.log("Username:", username);
    console.log("Password:", password);

    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error);
    process.exit(1);
  }
};

createAdmin();