// Импортирую Реает и хук useState для хранения значения счётчика
import React, { useState, useEffect } from "react";
// Подключаю стили для счётчика
import "./Counter.css";

// Делаю компонент счётчика
const Counter = () => {
  // Создаю переменную count и функцию setCount. Начинаю с 0
  const [count, setCount] = useState(0);



// Добавляю обработчик  нажатия клавиш для управления счётчиком
useEffect(() => {
  const handleKeyPress = (event) => {
    if (event.key === "ArrowUp") setCount((prev) => prev + 1);
    if (event.key === "ArrowDown") setCount((prev) => prev - 1);
  };
  
  // Регистрирую обработчик событий на весь экран
  window.addEventListener("keydown", handleKeyPress);
  
  // Отписываюсь от события при удалении компонента
  return () => {
    window.removeEventListener("keydown", handleKeyPress);
  };
}, []); // Пустой массив зависимо стей — эффект срабатывает только один раз при загрузке


  // Возврат разметки : заголовок, значение и две кнопки
  return (
    <div className="counter">
      <h2>Счетчик</h2>
      <p>Текущее значение: {count}</p>
      {/* Кнопка увеличивает счётчик на 1 */}
      <button onClick={() => setCount(count + 1)}>Увеличить</button>
      {/* Кнопка уменьшает счётчик на 1 */}
      <button onClick={() => setCount(count - 1)}>Уменьшить</button>
    </div>
  );
};

// Экспортирую компонент, чтобы использовать его в App.js
export default Counter;