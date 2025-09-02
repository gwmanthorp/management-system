//get hard-coded login data
import loginsData from "../data/logins.json";

//check if login is correct
//returns username,userLevel on success or null if it fails
const checkLogin = async (username, password) => {
  try {
    //check the login data for matches
    const user = loginsData.find(
      (login) =>
        login.username === username && login.hashed_password === password
    );

    if (user) {
      console.log("Login successful");
      return { username: user.username, level: user.level };
    } else {
      console.log("Login failed: Incorrect username or password");
      return null;
    }
  } catch (error) {
    console.error("Error during login:", error);
    return null;
  }
};

//check usernames uniqueness for account creation
const isUsernameUnique = async (username) => {
  try {
    //check for username in login data
    const userExists = loginsData.some((login) => login.username === username);

    return !userExists; //true if username is unique
  } catch (error) {
    console.error("Error checking username uniqueness:", error);
    return false;
  }
};

//simulate adding creating a new user
const addUser = async (username, password, level) => {
  try {
    //recheck if username is unique
    const userExists = loginsData.some((login) => login.username === username);
    if (userExists) {
      console.log("Failed to add user: Username already exists");
      return false;
    }

    //fake adding a new user into the json
    loginsData.push({ username, hashed_password: password, level });
    console.log("User added successfully");
    return true;
  } catch (error) {
    console.error("Error adding user:", error);
    return false;
  }
};

const accounts = { checkLogin, isUsernameUnique, addUser };
export default accounts;
