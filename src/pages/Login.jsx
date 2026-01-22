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

  const handleRoleChange = (e) => {
    const role = e.target.value;
    setSelectedRole(role);
    
    if (role) {
      const cred = ROLE_CREDENTIALS.find((c) => c.role === role);
      setUsername(cred.username);
      setPassword(cred.password);
      setError("");
    } else {
      setUsername("");
      setPassword("");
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

          <hr className="my-4" />

          <div>
            <p className="text-center text-muted mb-3 small">
              Quick Login - Click a role below:
            </p>
            <div style={{ display: "grid", gap: "10px" }}>
              {ROLE_CREDENTIALS.map((cred) => (
                <button
                  key={cred.role}
                  onClick={() => handleQuickLogin(cred)}
                  style={{
                    padding: "12px",
                    border: "1px solid #ddd",
                    borderRadius: "4px",
                    backgroundColor: "#f8f9fa",
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.3s",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "#e9ecef";
                    e.target.style.borderColor = "#667eea";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "#f8f9fa";
                    e.target.style.borderColor = "#ddd";
                  }}
                >
                  <div style={{ fontWeight: "500", marginBottom: "4px" }}>
                    {cred.role}
                  </div>
                  <div style={{ fontSize: "12px", color: "#666" }}>
                    {cred.username} / {cred.password}
                  </div>
                  <div style={{ fontSize: "12px", color: "#999" }}>
                    {cred.description}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}
