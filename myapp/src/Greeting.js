import React from "react";

function Greeting(props) {
  return (
    <div>
      <h2>Hello, {props.name}!</h2>
      <p>Welcome to React programming</p>
    </div>
  );
}

export default Greeting;