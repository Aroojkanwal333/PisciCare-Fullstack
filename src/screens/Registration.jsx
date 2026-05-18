import React from "react";
import "./Registration.css";
import background from "../images/background.jpg";

const Registration = () => {
  return (
    <div className="register-container" style={{ backgroundImage: `url(${background})` }}>
      <div className="bg-overlay"></div>

      <div className="Reg-box">
        <h1 className="register-title">Register</h1>

        <form className="register-form">
          <div className="left-section">
            <h3 className="title">Personal Information:</h3>

            <div className="input-group">
              <input type="text" required placeholder=" " /> {/* Add placeholder=" " */}
              <label>Full Name</label>
            </div>

            <div className="input-group">
              <input type="text" required placeholder=" " /> {/* Add placeholder=" " */}
              <label>CNIC</label>
            </div>

            <h3 className="title">Register:</h3>
            <div className="input-group">
              <input type="text" required placeholder=" " /> {/* Add placeholder=" " */}
              <label>Mobile Number</label>
            </div>

            <div className="input-group">
              <input type="email" required placeholder=" " /> {/* Add placeholder=" " */}
              <label>Email</label>
            </div>

            <h3 className="title">Address:</h3>
            <div className="input-group">
              <input type="text" required placeholder=" " /> {/* Add placeholder=" " */}
              <label>City</label>
            </div>

            <div className="input-group">
              <input type="text" required placeholder=" " /> {/* Add placeholder=" " */}
              <label>Province</label>
            </div>

            <div className="input-group">
              <textarea
                className="address-box"
                placeholder=" " // Change from "Complete Address" to " "
                required
                onInput={(e) => {
                  e.target.style.height = "auto";
                  e.target.style.height = e.target.scrollHeight + "px";
                }}
              ></textarea>
              <label>Complete Address</label> {/* Moved address label here */}
            </div>
          </div>

          <div className="right-section">
            <h3 className="title">Farm Information:</h3>

            <div className="input-group">
              <input type="text" required placeholder=" " /> {/* Add placeholder=" " */}
              <label>Farm Name</label>
            </div>

            <div className="input-group">
              <input type="text" required placeholder=" " /> {/* Add placeholder=" " */}
              <label>Farm Size</label>
            </div>

            <div className="input-group">
              <input type="text" required placeholder=" " /> {/* Add placeholder=" " */}
              <label>Number of Ponds</label>
            </div>

            <div className="input-group">
              <input type="text" required placeholder=" " /> {/* Add placeholder=" " */}
              <label>Experience in Aqua Farming</label>
            </div>

            <h3 className="title">Set Password:</h3>

            <div className="input-group">
              <input type="password" required placeholder=" " /> {/* Add placeholder=" " */}
              <label>Enter Password</label>
            </div>

            <div className="input-group">
              <input type="password" required placeholder=" " /> {/* Add placeholder=" " */}
              <label>Confirm Password</label>
            </div>
          </div>
        </form>

        <div className="button-wrapper">
          <button className="register-btn">Create Account</button>
        </div>
      </div>
    </div>
  );
};

export default Registration;