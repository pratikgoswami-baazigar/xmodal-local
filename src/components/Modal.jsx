
import React, { useState, useRef } from "react";

/**
 * Modal.jsx
 *
 * Requirements implemented:
 * - Outer container for modal has className="modal"
 * - Inner container for modal has className="modal-content"
 * - "Open Form" button is a <button> element with the text "Open Form"
 * - Input ids: username, email, phone, dob
 * - Submit button has className="submit-button"
 * - All fields are required (browser-native "Please fill out this field." shown)
 * - Custom validations AFTER browser validation:
 *    * email must contain '@' -> alert("Invalid email. Please check your email address.")
 *    * phone must be a 10-digit number -> alert("Invalid phone number. Please enter a 10-digit phone number.")
 *    * dob must not be in the future -> alert("Invalid date of birth. Date of birth cannot be in the future.")
 * - Clicking outside modal-content (on the overlay) closes the modal
 * - On successful submit the modal closes and form resets
 *
 * I kept the component intentionally simple and dependency-free so you can paste it
 * straight into your project. Styling is inline-minimal so you can see structure —
 * replace with your CSS or classes as desired.
 */

const Modal = () => {
  // controls whether modal is visible
  const [isOpen, setIsOpen] = useState(false);

  // controlled form state mapped by input id (username, email, phone, dob)
  const [formData, setFormData] = useState({ username: "", email: "", phone: "", dob: "" });

  // reference to the <form> to call reportValidity() so browser-required tooltips show
  const formRef = useRef(null);

  // open modal
  const openModal = () => setIsOpen(true);

  // close modal and reset form
  const closeModal = () => {
    setIsOpen(false);
    setFormData({ username: "", email: "", phone: "", dob: "" });
  };

  // update form state using input's id (this matches requirement ids)
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  // form submit: first let browser show "Please fill out this field" tooltips
  // using reportValidity(). If browser validation passes, run custom checks.
  const handleSubmit = (e) => {
    e.preventDefault();

    // 1) Browser-required validation (shows native tooltip and returns false if invalid)
    if (formRef.current && !formRef.current.reportValidity()) {
      return; // stop if browser says some required field is empty
    }

    // 2) Email must contain '@'
    if (!formData.email.includes("@")) {
      alert("Invalid email. Please check your email address.");
      return;
    }

    // 3) Phone must be 10 digit number (we'll ignore formatting characters)
    const onlyDigits = formData.phone.replace(/\D/g, "");
    if (onlyDigits.length !== 10) {
      alert("Invalid phone number. Please enter a 10-digit phone number.");
      return;
    }

    // 4) DOB must not be in the future
    // Note: new Date('') is Invalid Date if empty, but browser required prevented empties above
    const selectedDob = new Date(formData.dob);
    const today = new Date();
    // Compare only dates (ignore times)
    const selectedDateOnly = new Date(selectedDob.getFullYear(), selectedDob.getMonth(), selectedDob.getDate());
    const todayDateOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    if (selectedDateOnly > todayDateOnly) {
      alert("Invalid date of birth. Date of birth cannot be in the future.");
      return;
    }

    // If all validations pass, close the modal and reset form
    closeModal();
  };

  return (
    <div>
      {/* Title area (keeps the initial render appearance) */}
      <div style={{ textAlign: "center", margin: "18px 0" }}>
        <h2>User Details Modal</h2>
        {/* Open Form button must be a button element and contain the text "Open Form" */}
        <button onClick={openModal}>Open Form</button>
      </div>

      {/* Modal overlay - only present when isOpen is true */}
      {isOpen && (
        // outer overlay must have className "modal"
        <div
          className="modal"
          onClick={closeModal}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.6)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
        >
          {/* inner content must have className "modal-content" */}
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()} // prevent overlay click from firing when inside content
            style={{
              width: "420px",
              background: "#fff",
              padding: "22px",
              borderRadius: "6px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
            }}
          >
            <h3 style={{ textAlign: "center", marginBottom: "14px" }}>Fill Details</h3>

            <form ref={formRef} onSubmit={handleSubmit}>
              <div style={{ marginBottom: "10px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 600 }}>Username:</label>
                {/* id must be "username" and field must be required to trigger native tooltip */}
                <input
                  id="username"
                  value={formData.username}
                  onChange={handleChange}
                  required
                  style={{ width: "100%", padding: "8px", marginTop: "6px" }}
                />
              </div>

              <div style={{ marginBottom: "10px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 600 }}>Email Address:</label>
                {/* id must be "email" and required */}
                <input
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  // use text so we do our own simple validation for '@'
                  style={{ width: "100%", padding: "8px", marginTop: "6px" }}
                />
              </div>

              <div style={{ marginBottom: "10px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 600 }}>Phone Number:</label>
                {/* id must be "phone" and required */}
                <input
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="10-digit phone number"
                  style={{ width: "100%", padding: "8px", marginTop: "6px" }}
                />
              </div>

              <div style={{ marginBottom: "14px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 600 }}>Date of Birth:</label>
                {/* id must be "dob" and required; type=date provides a native date picker */}
                <input
                  id="dob"
                  type="date"
                  value={formData.dob}
                  onChange={handleChange}
                  required
                  style={{ width: "100%", padding: "8px", marginTop: "6px" }}
                />
              </div>

              <div style={{ textAlign: "center" }}>
                {/* Submit button must have className "submit-button" */}
                <button type="submit" className="submit-button">
                  Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Modal;
