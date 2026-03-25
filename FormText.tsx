import { useState } from "react";
import { Form } from "react-bootstrap";
import "bootstrap-icons/font/bootstrap-icons.css";

function FormText() {
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [selectedOption, setSelectedOption] = useState("");
  const [touched, setTouched] = useState(false);
  const [dob, setDob] = useState("");
  const [agree, setAgree] = useState(false);

  const isValidPassword =
    password.length === 8 &&
    /^[A-Za-z0-9]+$/.test(password);

  const showError = touched && !isValidPassword;

  return (
    <Form className="p-3">
      <Form.Group className="row mb-3">
        <Form.Label className="col-sm-3 col-form-label">
          Username
        </Form.Label>

        <div className="col-sm-9">
          <Form.Control
            type="text"
            placeholder="Enter username"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={
              name.length > 0
                ? "bg-success bg-opacity-25 text-white border-success"
                : "bg-light"
            }
          />
        </div>
      </Form.Group>

    
      <Form.Group className="row mb-3">
        <Form.Label className="col-sm-3 col-form-label">
          Password
        </Form.Label>
        <div className="col-sm-9" style={{ position: "relative" }}>
          <Form.Control
             type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onBlur={() => setTouched(true)}
            className={
              showError
                ? "is-invalid"
                : isValidPassword
                ? "bg-success bg-opacity-25 text-white border-success"
                : ""
            }
            style={{ paddingRight: "40px" }}
          />
          {showError && (
            <div className="invalid-feedback d-block">
              Password must be 8 characters, letters & numbers only.
            </div>
          )}
        </div>
      </Form.Group>
      <Form.Group className="row mb-3">
        <Form.Label className="col-sm-3 col-form-label">
          Upload File
        </Form.Label>

        <div className="col-sm-9">
          <Form.Control
            type="file"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
          />

          {file && (
            <div className="text-success mt-1">
              Selected: {file.name}
            </div>
          )}
        </div>
      </Form.Group>
     
      
<Form.Group className="row mb-3">
        <Form.Label className="col-sm-3 col-form-label">
          Date of Birth
        </Form.Label>

        <div className="col-sm-9">
          <Form.Control
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className={dob ? "bg-success bg-opacity-25 text-white border-success" : ""}
          />
        </div>
      </Form.Group>

     
<Form.Group className="row mb-3">
        <Form.Label className="col-sm-3 col-form-label">
          Agree Terms
        </Form.Label>

        <div className="col-sm-9">
          <Form.Check
            type="checkbox"
            label="I agree"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
        </div>
      </Form.Group>


      <Form.Group className="row mb-3">
        <Form.Label className="col-sm-3 col-form-label">
          Select Option
        </Form.Label>
        <div className="col-sm-9">
          <Form.Control
            as="select"
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
          >
            <option value="">-- Select --</option>
            <option value="opt1">Option 1</option>
            <option value="opt2">Option 2</option>
            <option value="opt3">Option 3</option>
          </Form.Control>

          {selectedOption && (
            <div className="text-success mt-1">
              Selected: {selectedOption}
            </div>
          )}
        </div>
      </Form.Group>

      <Form.Text muted>
       here created 6 fields where username, password, uploading file and dropdown. here once the username and password field if filled it turns into green
      password field turns red once it not satisified, another is file uploading , dropdown list, checkbox and calender (date selecting field)
      </Form.Text>
    </Form>
  );
}

export default FormText;