import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Form, Button, Card, Spinner } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

const ROLE_CREDENTIALS = [
  {
    role: "Manager",
    username: "23031701038",
    password: "23031701038@221",
    description: "Full access to all features",
  },
  {
    role: "Waiter",
    username: "waiter001",
    password: "waiter123",
    description: "Manage orders and tables",
  },
  {
    role: "Chef",
    username: "chef001",
    password: "chef123",
    description: "View kitchen orders",
  },
  {
    role: "Cashier",
    username: "cashier001",
    password: "cashier123",
    description: "Process payments",
  },
];

export default function Login() {
  const [selectedRole, setSelectedRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login, loading } = useAuth();

  const handleRoleChange = (role) => {
    const cred = ROLE_CREDENTIALS.find((c) => c.role === role);
    if (cred) {
      setSelectedRole(role);
      setUsername(cred.username);
      setPassword(cred.password);
      setError("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!username || !password) {
      setError("Please fill in all fields");
      return;
    }

    // Call login function from AuthContext
    const result = await login(username, password);

    if (result.success) {
      navigate("/");
    } else {
      setError(result.error || "Login failed");
    }
  };

  const handleQuickLogin = (cred) => {
    setUsername(cred.username);
    setPassword(cred.password);
  };

  return (
    <Container className="login-container">
      <Card className="login-card shadow">
        <Card.Body>
          <div className="text-center mb-4">
            <h1 className="login-title">Restaurant POS</h1>
            <p className="text-muted">Login to your account</p>
          </div>

          {error && <div className="alert alert-danger">{error}</div>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Username</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  setError("");
                }}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label className="mb-3">Select Role</Form.Label>
              <div style={{ display: "grid", gap: "10px" }}>
                {ROLE_CREDENTIALS.map((cred) => (
                  <div
                    key={cred.role}
                    style={{ display: "flex", alignItems: "center" }}
                  >
                    <input
                      type="radio"
                      id={`role-${cred.role}`}
                      name="role"
                      value={cred.role}
                      checked={selectedRole === cred.role}
                      onChange={() => handleRoleChange(cred.role)}
                      style={{ marginRight: "10px", cursor: "pointer" }}
                    />
                    <label
                      htmlFor={`role-${cred.role}`}
                      style={{ cursor: "pointer", marginBottom: 0, flex: 1 }}
                    >
                      <strong>{cred.role}</strong>
                      <div style={{ fontSize: "12px", color: "#666" }}>
                        {cred.description}
                      </div>
                    </label>
                  </div>
                ))}
              </div>
            </Form.Group>

            <Button
              variant="primary"
              type="submit"
              className="w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner
                    as="span"
                    animation="border"
                    size="sm"
                    role="status"
                    aria-hidden="true"
                    className="me-2"
                  />
                  Logging in...
                </>
              ) : (
                "Login"
              )}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}
