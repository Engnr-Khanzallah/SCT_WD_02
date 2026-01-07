import React from 'react'
import { useState, useEffect, useRef } from "react";

const StopWatch = () => {

const [time, setTime] = useState(0); // Time in milliseconds
  const [running, setRunning] = useState(false);
  const [laps, setLaps] = useState([]);

  const timerRef = useRef(null);
  // Handle timer
  useEffect(() => {
    if (running) {
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 10); // increment by 10ms
      }, 10);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [running]);

  // Format time to mm:ss:ms
  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}:${milliseconds.toString().padStart(2, "0")}`;
  };

  const handleStartPause = () => setRunning(!running);

  const handleReset = () => {
    setRunning(false);
    setTime(0);
    setLaps([]);
  };

  const handleLap = () => {
    setLaps([time, ...laps]);
  };


  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-indigo-500 to-purple-600 p-4 sm:p-6">
      {/* Stopwatch Display */}
      <div className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-8 sm:p-12 w-full max-w-md flex flex-col items-center">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-indigo-600 mb-6">
          {formatTime(time)}
        </h1>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-6">
          <button
            onClick={handleStartPause}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition w-28 sm:w-32"
          >
            {running ? "Pause" : "Start"}
          </button>
          <button
            onClick={handleReset}
            className="px-6 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition w-28 sm:w-32"
          >
            Reset
          </button>
          <button
            onClick={handleLap}
            disabled={!running}
            className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition w-28 sm:w-32 disabled:opacity-50"
          >
            Lap
          </button>
        </div>

        {/* Lap Times */}
        {laps.length > 0 && (
          <div className="w-full max-h-64 overflow-y-auto mt-4 bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
            <h2 className="font-semibold mb-2 text-center text-gray-700 dark:text-gray-200">
              Lap Times
            </h2>
            <ul className="space-y-2">
              {laps.map((lap, index) => (
                <li
                  key={index}
                  className="flex justify-between bg-white dark:bg-gray-800 px-4 py-2 rounded shadow-sm"
                >
                  <span>Lap {laps.length - index}</span>
                  <span>{formatTime(lap)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>

   
  )
}

export default StopWatch;
