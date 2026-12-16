// Keep the original tag in links while displaying canonical product names.
const names: Record<string, string> = {
  NodeJS: "Node.js", VueJS: "Vue.js", Reactjs: "React", Esp32: "ESP32",
  "Quasar Framework": "Quasar", TailwindCSS: "Tailwind CSS",
};

const logos: Record<string, string> = {
  HTML: "html5", "Node.js": "nodejs", "React Native": "react", "Spring Boot": "spring",
  "Vue.js": "vuejs", "Socket.IO": "socketio", "OAuth 2.0": "oauth", "Tailwind CSS": "tailwindcss",
  "Visual Studio Code": "vscode", AWS: "amazonwebservices", "MongoDB Atlas": "mongodb",
  "Google Sign-In": "google",
};

export function technology(tag: string) {
  const name = names[tag] ?? tag;
  return { name, logo: logos[name] ?? name.toLowerCase() };
}
