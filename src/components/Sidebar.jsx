import { NavLink } from "react-router-dom";
import "./Sidebar.css";

// Список разделов меню. Чтобы добавить раздел, добавь сюда одну строку.
const navItems = [
  { to: "/", label: "Главная", icon: "⌂", end: true },
  { to: "/search", label: "Поиск", icon: "⌕" },
  { to: "/library", label: "Моя библиотека", icon: "▣" },
  { to: "/favorites", label: "Избранное", icon: "♡" },
  { to: "/notes", label: "Заметки", icon: "✎" },
  { to: "/audiobooks", label: "Аудиокниги", icon: "♫" },
];

// NavLink сам определяет, открыта ли его страница, и передаёт это в isActive
function getClassName({ isActive }) {
  return `sidebar-item ${isActive ? "active" : ""}`;
}

function Sidebar({ isMenuOpen, onClose }) {
  return (
    <>
      {/* Затемнение за открытым меню */}
      {isMenuOpen && (
        <button
          className="sidebar-backdrop"
          onClick={onClose}
          aria-label="Закрыть меню"
        />
      )}

      {/* Боковая панель */}
      <aside
        className={`sidebar ${isMenuOpen ? "sidebar-open" : ""}`}
        aria-label="Основная навигация"
      >
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">✧</div>

          <div>
            <div className="sidebar-brand-title">Cozy</div>
            <div className="sidebar-brand-subtitle">Library</div>
          </div>
        </div>

        {/* Основные разделы приложения */}
        <nav className="sidebar-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={onClose}
              className={getClassName}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Настройки приложения */}
        <NavLink
          to="/settings"
          onClick={onClose}
          className={({ isActive }) =>
            `sidebar-item sidebar-settings ${isActive ? "active" : ""}`
          }
        >
          <span className="sidebar-icon">⚙</span>
          <span>Настройки</span>
        </NavLink>
      </aside>
    </>
  );
}

export default Sidebar;
