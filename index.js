require("dotenv").config();

const { add, multiply } = require("./math");
const { hashPassword, comparePassword } = require("./hash");

console.log("App Name:", process.env.APP_NAME);

// Math Module Demo
console.log("Addition:", add(5, 3));
console.log("Multiplication:", multiply(4, 6));

// Hash Module Demo
(async () => {
  const password = "mySecret123";
  const saltRounds = Number(process.env.SALT_ROUNDS);

  const hashedPassword = await hashPassword(password, saltRounds);
  console.log("Hashed Password:", hashedPassword);

  const isMatch = await comparePassword(password, hashedPassword);
  console.log("Password Match:", isMatch);
})();
