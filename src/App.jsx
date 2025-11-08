import { useState } from "react";
import "./App.css";
import left_arror from "./assets/Arrow-left-circle-fill.svg.png";
import right_arrow from "./assets/Arrow-right-circle-fill.svg.png";

const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function App() {
  const [selectedDate, setSelectedDAte] = useState(new Date());

  const daysInMonth = () => {
    const daysArray = [];

    const firstDay = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      1
    );

    const lastDay = new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth() + 1,
      0
    );

    for (let i = 0; i < firstDay.getDay(); i++) {
      daysArray.push(null);
    }
    for (let i = 1; i <= lastDay.getDate(); i++) {
      daysArray.push(
        new Date(selectedDate.getFullYear(), selectedDate.getMonth(), i)
      );
    }

    return daysArray;
  };
  daysInMonth();

  const handleChangeMonth = (e) => {
    const newMonth = parseInt(e.target.value, 10);
    setSelectedDAte(new Date(selectedDate.getFullYear(), newMonth, 1));
  };
  const handleChangeYear = (e) => {
    const newYear = parseInt(e.target.value, 10);
    setSelectedDAte(new Date(newYear, selectedDate.getMonth(), 1));
  };
  const isSameDay = (date1, date2) => {
    return (
      date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear()
    );
  };
  return (
    <>
      <div className="calendar">
        <div className="header">
          <button
            onClick={() => {
              setSelectedDAte(
                new Date(
                  selectedDate.getFullYear(),
                  selectedDate.getMonth() - 1,
                  1
                )
              );
            }}
          >
            <img src={left_arror} />
          </button>
          <select value={selectedDate.getMonth()} onChange={handleChangeMonth}>
            {months.map((month, index) => (
              <option value={index} key={index}>
                {month}
              </option>
            ))}
          </select>
          <select
            value={selectedDate.getFullYear()}
            onChange={handleChangeYear}
          >
            {Array.from(
              { length: 10 },
              (_, i) => selectedDate.getFullYear() - 5 + i
            ).map((year) => (
              <option value={year} key={year}>
                {year}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              setSelectedDAte(
                new Date(
                  selectedDate.getFullYear(),
                  selectedDate.getMonth() + 1,
                  1
                )
              );
            }}
          >
            <img src={right_arrow} />
          </button>
        </div>
        <div className="daysOfWeek">
          {daysOfWeek.map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>
        <div className="days">
          {daysInMonth().map((day, index) => (
            <div
              key={index}
              className={
                day
                  ? isSameDay(day, new Date())
                    ? "day current"
                    : "day"
                  : "empty"
              }
            >
              {day ? day.getDate() : ""}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
