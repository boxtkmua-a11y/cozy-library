import { useState } from "react";
import { getTheme, storeTheme, applyTheme } from "../services/storage";
import "./Settings.css";

// Доступные темы
const themes = [
  { id: "main", label: "Основная", description: "Сумерки Cozy" },
  { id: "autumn", label: "Осень", description: "Тёплая, уютная" },
  { id: "winter", label: "Зима", description: "Спокойная, холодная" },
  { id: "spring", label: "Весна", description: "Свежая, нежная" },
  { id: "summer", label: "Лето", description: "Яркая, солнечная" },
];

function Settings() {
  // Читаем сохранённую тему один раз при открытии страницы
  const [theme, setTheme] = useState(() => getTheme());

  // Меняем тему: запоминаем, применяем к странице и обновляем выбор на экране
  function handleThemeChange(nextTheme) {
    storeTheme(nextTheme);
    applyTheme(nextTheme);
    setTheme(nextTheme);
  }

  return (
    <main className="settings">
      <h1>Настройки</h1>

      <section className="settings-section">
        <h2>Тема приложения</h2>

        <div className="theme-list">
          {themes.map((item) => (
            <button
              key={item.id}
              className={`theme-card ${theme === item.id ? "active" : ""}`}
              onClick={() => handleThemeChange(item.id)}
              aria-pressed={theme === item.id}
            >
              <span className="theme-card-title">{item.label}</span>
              <span className="theme-card-description">{item.description}</span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Settings;
