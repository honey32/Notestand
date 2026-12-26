import { Link } from 'react-router';

export function NotFound() {
  return (
    <div>
      Not Found.
      <Link to="/">Return to Home</Link>
    </div>
  );
}
