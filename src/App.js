import React, { useEffect, useState } from 'react';
function App() {
  //time state
  //settime function to update time state
  //useState hook to initialize time state with current date and time
  //the current date and time is obtained by creating a new Date object
  const [time, setTime] = useState(new Date());
  //useEffect is a react hook that allows you to perform side effects in function components
  //effects in function components are similar to lifecycle methods in class components
  //In this case, we want to update the time state every second, so we use setInterval to call the setTime function every 1000 milliseconds (1 second)
  //every second
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    //cleanup function to clear the interval when the component unmounts
    //unmonths
    //[] as the run when the components mounts and unmounts
    //will only run once when the component mounts and unmounts, not on every render
    //on subsequent re-renders
  
    return () => clearInterval(timer);
  }, []);
  return (
    <div>
      <h1>Current Time: {time.toLocaleTimeString()}</h1>
    </div>
  );
}
export default App;