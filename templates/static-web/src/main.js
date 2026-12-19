export function greeting(name = "world") {
  return "Hello, " + name + "!";
}

if (typeof document !== "undefined") {
  const app = document.querySelector("#app");
  if (app) app.textContent = "{{project_title}}";
}
