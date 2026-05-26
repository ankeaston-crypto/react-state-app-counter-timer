// Импортирую реакт 
import React from "react";

// Импортирую свой компонент счётчика
import Counter from "./components/Counter";

// Импортирую свой компонент таймера
import Timer from "./components/Timer";

// Делаю главный компонент приложения
const App = () => {
  // Возвращаю разметку: контейнер с заголовком и двумя компонентами
  return (
    // Добавлю встроенные стили: текст по центру, отступы по краям и светло-серый фон на всю страницу
    <div style={{ 
      textAlign: "center", 
      margin: "20px", 
      backgroundColor: "#f5f5f5", 
      minHeight: "100vh" 
    }}>
      <h1>React State App</h1>
      {/* Рисую счётчик */}
      <Counter />
      {/* Рисую таймер */}
      <Timer />
    </div>
  );
};

// Экспортирую компонент App чтобы React мог его отрендерить в DOM
export default App;