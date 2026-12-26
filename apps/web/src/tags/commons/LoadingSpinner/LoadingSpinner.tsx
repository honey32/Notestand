/** @public */
export function LoadingSpinner() {
  return (
    <div className="loading_spinner">
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="loading_spinner_dot"></div>
      ))}
    </div>
  );
}
