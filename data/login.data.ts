const loginTestData = [
  {
    testCase: "Login success",
    email: "admin@email.com",
    password: "admin@123",
    expected: "success",
  },
  {
    testCase: "Login fail - invalid email",
    email: "wrong@email.com",
    password: "admin@123",
    expected: "fail",
  },
  {
    testCase: "Login fail - invalid password",
    email: "admin@email.com",
    password: "wrongpassword",
    expected: "fail",
  },
  {
    testCase: "Login fail - empty email",
    email: "",
    password: "admin@123",
    expected: "fail",
  },
  {
    testCase: "Login fail - empty password",
    email: "admin@email.com",
    password: "",
    expected: "fail",
  },
  {
    testCase: "Login fail - empty email and password",
    email: "",
    password: "",
    expected: "fail",
  },
];

export default loginTestData;
