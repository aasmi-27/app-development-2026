import React from "react";

import { ToastContainer, toast } from "react-toastify";

import "react-toastify/dist/ReactToastify.css";

function App() {

  const showSuccess = () => {

    toast.success("Login Successful");
  };

  const showError = () => {

    toast.error("Invalid Password");
  };

  return (
    <div>

      <h1>Toast Notification Example</h1>

      <button onClick={showSuccess}>
        Success
      </button>

      <br /><br />

      <button onClick={showError}>
        Error
      </button>

      <ToastContainer />

    </div>
  );
}

export default App;