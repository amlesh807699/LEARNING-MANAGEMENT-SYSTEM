import React from 'react';

const User = ({ name, age, say }) => {
  return (
    <div>
      {name}
      {age}
      <button onClick={say}>helwow</button>
    </div>
  );
};

export default User;