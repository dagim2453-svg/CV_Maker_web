export default function CVHeader({ personal }) {
  if (!personal.name) {
    return null;
  }
  return (
    <>
      <h2>{personal.name}</h2>
    </>
  );
}
