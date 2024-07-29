import React from 'react';

const Sine = ({...props}) => {
  return (
    <svg
      viewBox="0 0 200 100"
      fill="none"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M 0 50 C 50 0, 50 100, 100 50 C 150 0, 150 100, 200 50"
      />
    </svg>
  );

}

export default Sine;