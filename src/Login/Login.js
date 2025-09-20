import React, { useState, useContext } from "react";
import { DarkModeContext } from "../Portfoilo/context/DarkModeContext";
import { useNavigate } from "react-router-dom";
import ClipLoader from "react-spinners/ClipLoader";
import logoimg from "../assest/finanlogo.svg";
import { FaEye, FaEyeSlash } from "react-icons/fa"; 
import Cookies from "js-cookie";
import { GoogleLogin } from "@react-oauth/google";

import "./Login.css";
import { UserProfileContext } from "../Portfoilo/context/UserProfileContext";
import Meta from "../Meta";

const override = {
  display: "block",
  textAlign: "center",
};

function Login() {
  const { darkMode } = useContext(DarkModeContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [isResetPasswordStep, setIsResetPasswordStep] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); 
  const [isLoading, setIsLoading] = useState(false);
  const { userEmail } = useContext(UserProfileContext);
  const navigate = useNavigate();

  const validateEmail = (email) => {
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailPattern.test(email);
  };

  const validatePassword = (password) => {
    const passwordPattern =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/;
    return passwordPattern.test(password);
  };

  const isFormValid = validateEmail(email) && validatePassword(password);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailError("");
    setPasswordError("");

    let hasError = false;

    if (!email.trim()) {
      setEmailError("Please enter Email Address*");
      hasError = true;
    } else if (!validateEmail(email)) {
      setEmailError("Invalid email address*");
      hasError = true;
    }

    if (!password.trim()) {
      setPasswordError("Please enter Password*");
      hasError = true;
    } else if (!validatePassword(password)) {
      setPasswordError("Password must be at least 8 characters*");
      hasError = true;
    }

    if (hasError) {
      return;
    }

    setIsLoading(true);

    try {
      // ✅ Skipping backend API call for demo
      // let fcmToken = await requestNotificationPermission();
      // const url = `${API_BASE_URL}/users/signin`;
      // const options = { ... };
      // const response = await fetch(url, options);
      // const data = await response.json();

      // Simulated successful login
      localStorage.setItem("username", "DemoUser");
      localStorage.setItem("deviceId", "demo-device-id");
      Cookies.set("jwtToken", "demo-jwt-token");

      alert("You are logged in successfully!");
      navigate("/home");
    } catch (error) {
      console.error("Error during login:", error);
      setPasswordError(error.message || "Invalid email or password*");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegisterClick = () => {
    navigate("/register");
  };

  const handleForgotPasswordClick = () => {
    setIsForgotPassword(true);
    setIsResetPasswordStep(false);
  };

  const handleForgotPasswordEmailSubmit = (e) => {
    e.preventDefault();
    if (validateEmail(email)) {
      if (userEmail) {
        setIsResetPasswordStep(true);
        setEmailError("");
      } else {
        setEmailError("Email not found. Please register.*");
      }
    } else {
      setEmailError("Enter a valid email address.*");
    }
  };

  const handleResetPassword = (e) => {
    e.preventDefault();
    if (!validatePassword(newPassword)) {
      setPasswordError(
        "Password must be at least 8 characters, contain 1 uppercase letter, 1 number, and 1 symbol.*"
      );
      return;
    }

    const userRegistrationData = JSON.parse(localStorage.getItem(email));

    if (userRegistrationData) {
      userRegistrationData.password = newPassword;
      localStorage.setItem(email, JSON.stringify(userRegistrationData));
      alert("Your password has been reset successfully.");
      setIsForgotPassword(false);
      setNewPassword("");
    } else {
      alert("Email not found. Please register.");
    }
  };

  // ✅ Skipping Google API auth
  const handleSuccess = async () => {
    localStorage.setItem("username", "GoogleUser");
    Cookies.set("jwtToken", "google-demo-token");
    alert("Logged in with Google successfully!");
    navigate("/home");
  };

  const handleFailure = () => {
    alert("Google Sign-In failed. Please try again.");
  };

  return (
    <div className={darkMode ? "login-containerdarkmode" : "login-container"}>
      <Meta path="/login" />
      <div className={darkMode ? "login-leftdarkmode" : "login-left"}>
        <img
          src={logoimg}
          onClick={() => navigate("/")}
          className={darkMode ? "logoforgtdarkmode" : "logoforgtsign"}
        />
      </div>
      <div className={darkMode ? "login-rightdarkmode" : "login-right"}>
        <div className={darkMode ? "login-boxdarkmode" : "login-box"}>
          <h2 className={darkMode ? "h2loginpagedarkmode" : "h2loginpage"}>
            {isForgotPassword
              ? "Enter your registered email to reset password."
              : "Log In"}
          </h2>

          {isForgotPassword ? (
            isResetPasswordStep ? (
              <form onSubmit={handleResetPassword}>
                <div
                  className={
                    darkMode ? "input-containerdarkmode" : "input-container"
                  }
                >
                  <label>New Password*</label>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your new password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    className={
                      darkMode
                        ? passwordError
                          ? "input-errordarkmode"
                          : ""
                        : passwordError
                        ? "input-error"
                        : ""
                    }
                  />
                  {passwordError && (
                    <span
                      className={darkMode ? "error-textdarkmode" : "error-text"}
                    >
                      {passwordError}
                    </span>
                  )}
                </div>
                <button
                  type="submit"
                  className={darkMode ? "sign-in-btndarkmode" : "sign-in-btn"}
                >
                  Reset Password
                </button>
                <button
                  type="button"
                  className={darkMode ? "cancel-btndarkmode" : "cancel-btn"}
                  onClick={() => setIsForgotPassword(false)}
                >
                  Cancel
                </button>
              </form>
            ) : (
              <form onSubmit={handleForgotPasswordEmailSubmit}>
                <div
                  className={
                    darkMode ? "input-containerdarkmode" : "input-container"
                  }
                >
                  <label>Email Address*</label>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={
                      darkMode
                        ? emailError
                          ? "input-errordarkmode"
                          : ""
                        : emailError
                        ? "input-error"
                        : ""
                    }
                  />
                  {emailError && (
                    <span
                      className={darkMode ? "error-textdarkmode" : "error-text"}
                    >
                      {emailError}
                    </span>
                  )}
                </div>
                <div className="button-container">
                  <button
                    type="submit"
                    className={darkMode ? "sign-in-btndarkmode" : "sign-in-btn"}
                  >
                    Reset Password
                  </button>
                  <button
                    type="button"
                    className={darkMode ? "cancel-btndarkmode" : "cancel-btn"}
                    onClick={() => setIsForgotPassword(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )
          ) : (
            <form onSubmit={handleSubmit}>
              <div
                className={
                  darkMode ? "input-containerdarkmode" : "input-container"
                }
              >
                <label>Email Address*</label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={
                    darkMode
                      ? emailError
                        ? "input-errordarkmode"
                        : ""
                      : emailError
                      ? "input-error"
                      : ""
                  }
                />
                <br />
                {emailError && (
                  <span
                    className={
                      darkMode ? "error-textdarkmode" : "error-textlogin"
                    }
                  >
                    {emailError}
                  </span>
                )}
              </div>

              <div
                className={
                  darkMode ? "input-containerdarkmode" : "input-container"
                }
              >
                <label>Password*</label>
                <div
                  className="password-field"
                  style={{ position: "relative" }}
                >
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={
                      darkMode
                        ? passwordError
                          ? "input-errordarkmode"
                          : ""
                        : passwordError
                        ? "input-error"
                        : ""
                    }
                  />
                  {password && (
                    <span
                      className="toggle-password"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{
                        cursor: "pointer",
                        position: "absolute",
                        right: "33px",
                        top: "50%",
                        transform: "translateY(-50%)",
                      }}
                    >
                      {showPassword ? (
                        <FaEyeSlash size={20} />
                      ) : (
                        <FaEye size={20} />
                      )}
                    </span>
                  )}
                </div>
                {passwordError && (
                  <span
                    className={
                      darkMode ? "error-textdarkmode" : "error-textlogin"
                    }
                  >
                    {passwordError}
                  </span>
                )}
              </div>

              <div className="login-options">
                <div className="checksigninall">
                  <div className="signinall">
                    <div className="allsignall">
                      <label>
                        <input type="checkbox" />
                      </label>
                    </div>
                    <div>
                      <p
                        className={
                          darkMode ? "loginpageparadarkmode" : "loginpagepara"
                        }
                      >
                        Remember me
                      </p>
                    </div>
                  </div>
                </div>
                <div>
                  <a
                    href="javascript:void(0)"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate("/reset-password");
                    }}
                    className={
                      darkMode
                        ? "forgotpasswordlinkdarkmode"
                        : "forgotpasswordlink"
                    }
                  >
                    Forgot Password?
                  </a>
                </div>
              </div>

              <button
                type="submit"
                className={darkMode ? "sign-in-btndarkmode" : "sign-in-btn"}
                style={{
                  backgroundColor: isFormValid ? "#24b676" : "#ccc",
                  cursor: isFormValid ? "pointer" : "not-allowed",
                }}
                disabled={!isFormValid}
              >
                Log in
              </button>

              <ClipLoader
                cssOverride={override}
                size={35}
                data-testid="loader"
                loading={isLoading}
                speedMultiplier={1}
                color="green"
              />
            </form>
          )}

          <div className={darkMode ? "login-or-darkmode" : "login-or"}>
            Or Sign Up With
          </div>
         <div className="social-login">
       
  <GoogleLogin
    variant="contained"
    className="google-btn"
    onSuccess={() => {
      // ✅ Skip backend, just redirect
      localStorage.setItem("username", "GoogleUser");
      alert("Logged in with Google successfully!");
      navigate("/home");
    }}
    onError={() => {
      alert("Google Sign-In failed. Please try again.");
    }}
    text="Sign in with Google"
    width="150"
    theme="outline"
  />
  <br />
</div>

          <div className="registerContgl">
            <p className="registerContglp">
              By clicking “Continue with Google” or “Create Account”,
              you agree to Website’s
              <a href="termsAndConditions" className="registerContglblue-text">
                {" "}
                Terms & Conditions
              </a>
              <a href="javascript:void(0)" className="registerContglblack-text">
                {" "}
                and
              </a>
              <a href="privacyPolicypage" className="registerContglblue-text">
                {" "}
                Privacy Policy
              </a>
              .
            </p>
          </div>

          <div className="register-link">
            <p className="register-linkp">
              Don't have an account?{" "}
              <a href="javascript:void(0)" onClick={handleRegisterClick}>
                Register
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
