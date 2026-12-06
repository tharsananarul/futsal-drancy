export default function FormHoneypot() {
  return (
    <div hidden aria-hidden="true">
      <label>Laisser ce champ vide <input name="_gotcha" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}
