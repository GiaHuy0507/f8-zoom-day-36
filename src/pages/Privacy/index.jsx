const LOREM =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

const sections = Array.from({ length: 15 }, (_, i) => i + 1);

function Privacy() {
  return (
    <div>
      <h1>Chính sách bảo mật</h1>
      {sections.map((num) => (
        <section key={num}>
          <h2>Mục {num}</h2>
          <p>{LOREM}</p>
          <p>{LOREM}</p>
        </section>
      ))}
    </div>
  );
}

export default Privacy;
