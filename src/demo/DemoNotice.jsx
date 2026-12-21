import { Alert } from "react-bootstrap";

export default function DemoNotice() {
  return (
    <Alert variant="info" className="text-center">
      <b>Live demo.</b> Password for both accounts: <code>demo</code>
      <br />
      <code>manager@example.com</code> or <code>cashier@example.com</code>
      <br />
      Changes stay in your browser. Don&apos;t register with a real password.
    </Alert>
  );
}
