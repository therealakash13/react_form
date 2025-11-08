import { useState } from "react";

function Form() {
  const [formData, setFormData] = useState({
    fName: "",
    lName: "",
    email: "",
    password: "",
  });

  const [formToggle, setFormToggle] = useState(true);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log(formData);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h1>React Form</h1>
        {formToggle && (
          <>
            <input
              type="text"
              name="fName"
              placeholder="First Name"
              value={formData.fName}
              onChange={handleChange}
            />
            <input
              type="text"
              name="lName"
              placeholder="Last Name"
              value={formData.lName}
              onChange={handleChange}
            />
          </>
        )}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">{formToggle?"Register":"Login"}</button>
        <p>
          {formToggle ? "Already" : "Don't"} have an account{" "}
          {formToggle ? "?" : "!"}{" "}
          <a href="#" onClick={() => setFormToggle(!formToggle)}>
            {formToggle ? "Login" : "Register"}
          </a>
        </p>
      </form>
    </>
  );
}
export default Form;
