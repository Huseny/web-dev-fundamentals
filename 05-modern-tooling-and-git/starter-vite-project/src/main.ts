const app = document.querySelector<HTMLDivElement>("#app")!;

let count = 0;

app.innerHTML = `
  <div class="card">
    <h1>⚡ Vite + TypeScript Starter</h1>
    <p>A minimal, blazing fast template for Web Development Fundamentals.</p>
    <div style="margin: 1.5rem 0;">
      <button id="counter" type="button">Count is ${count}</button>
    </div>
    <p style="color: #64748b; font-size: 0.85rem;">
      Edit <code>src/main.ts</code> and save to test Hot Module Replacement (HMR).
    </p>
  </div>
`;

const button = document.querySelector<HTMLButtonElement>("#counter")!;
button.addEventListener("click", () => {
  count++;
  button.innerHTML = `Count is ${count}`;
});
