// Импортирую Реакт и хуки: useState для хранения значений, useEffect для побочных эффектов
import React, { useState, useEffect } from "react";

// Подключаю стили для таймера
import "./Timer.css";

// Делаю компонент таймера
const Timer = () => {
  // Создаю состояние time (сколько секунд прошло), начинаю с 0
  const [time, setTime] = useState(0);
  
  // Создаю состояние intervalTime (частота обновления таймер в милисекундах)
  // По умолчанию 1000 мс = 1 секунда
  const [intervalTime, setIntervalTime] = useState(1000);
  
  // Создаю состояние isRunning (запущен таймер или на паузе.)
  // По умолчанию true — таймер сразу бежит
  const [isRunning, setIsRunning] = useState(true);

  //  Использую useEffect для запуска интервала
  // Он срабатывает каждый раз, когда меняется isRunning или intervalTime
  useEffect(() => {
    // Если таймер на паузе — выхожу, ничего не делаю
    if (!isRunning) return;

    // Запускаю интервал: каждые intervalTime миллисекунд увеличиваю time на 1
    const timer = setInterval(() => {
      setTime((prev) => prev + 1);  // prev — предыдущее значение, добавляю 1
    }, intervalTime);

    // Возвращаю функцию очистки — она сработает, когда компонент удалится
    // или когда поменяются isRunning/intervalTime. Останавливаю старый интервал
    return () => clearInterval(timer);
  }, [isRunning, intervalTime]);  // ← отслеживаю изменения этих переменных

  // Возвращаю разметку, которую увидит пользователь
  return (
    <div className="timer">
      <h2>Таймер</h2>
      <p>Прошло времени: {time} секунд</p>
      
      {/* Кнопка паузы/запуска: меняет состояние isRunning на противоположное */}
      <button onClick={() => setIsRunning(!isRunning)}>
        {isRunning ? "Пауза" : "Запустить"}
      </button>
      
      {/* Кнопка сброса: обнуляет time до 0 */}
      <button onClick={() => setTime(0)}>Сброс</button>
      
      {/* Поле для ввода интервала обновления (в миллисекундах) */}
      <input
        type="number"
        placeholder="Интервал (мс)"
        onChange={(e) => setIntervalTime(Number(e.target.value))}
      />
    </div>
  );
};

// Экспортирую компонент, чтобы использовать его в App.js
export default Timer;