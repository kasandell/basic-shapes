import React from 'react';

const Pulse = ({...props}) => {
  return (
    <svg
      viewBox="0 0 200 100"
      fill="none"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M 10 90 L 10 50 L 30 50 L 30 90 L 90 90 L 90 50 L 110 50 L 110 90 L 190 90"
      />
    </svg>
  );

}

export default Pulse;