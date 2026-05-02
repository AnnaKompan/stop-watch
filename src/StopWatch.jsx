import React, { useState, useEffect, useRef } from "react";
// f(x) based component, no params
function StopWatch() {
  // to check if running
  const [isRunning, setIsRunning] = useState(false);
  // to check elapsed time
  const [elapsedTime, setElapsedTime] = useState(0);
  // useRed keep val that needs to render
  const intervalIDRef = useRef(null);
  const startTimeRef = useRef(0);

  // useEffect to re-render, when mount component
  // and when dependency array with 1 sate var [isRunning] changes - perform side code
  useEffect(() => {
    if (isRunning) {
      intervalIDRef.current = setInterval(() => {
        setElapsedTime(Date.now() - startTimeRef.current);
      }, 10);
      // 10ms to repeat interval
    }
    return () => {
      clearInterval(intervalIDRef.current);
    };
  }, [isRunning]);

  function startTime() {
    setIsRunning(true);
    // startTimeRef is object, access 'current' property
    startTimeRef.current = Date.now() - elapsedTime;
  }
  function stopTime() {
    setIsRunning(false);
  }
  function resetTime() {
    setElapsedTime(0);
    setIsRunning(false);
  }
  function formatTime() {
    // 1000ms in sec *60sec in min *60min in hrs
    let hours = Math.floor(elapsedTime / (1000 * 60 * 60));
    let mins = Math.floor((elapsedTime / (1000 * 60)) % 60);
    let seconds = Math.floor((elapsedTime / 1000) % 60);
    let miliSeconds = Math.floor((elapsedTime % 1000) / 10); //display 2 digits

    // convert to string, pad with 0 if less than 2 digits
    // padStart method takes total length and adds padding char
    // at start of string until desired length is reached
    hours = String(hours).padStart(2, "0");
    mins = String(mins).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");
    miliSeconds = String(miliSeconds).padStart(2, "0");

    return `${hours}:${mins}:${seconds}:${miliSeconds}`;
  }

  return (
    <div className="stop-watch">
      <div className="display">{formatTime()}</div>
      <div className="controls">
        <button className="start-btn" onClick={startTime}>
          Start
        </button>
        <button className="stop-btn" onClick={stopTime}>
          Stop
        </button>
        <button className="reset-btn" onClick={resetTime}>
          Reset
        </button>
      </div>
    </div>
  );
}
export default StopWatch;
