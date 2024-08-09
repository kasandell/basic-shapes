import React from 'react';

const Saw = ({...props}) => {
  return (
    <svg
      viewBox="0 0 200 100"
      fill="none"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M 10 50 L 100 10 L 100 90 L 190 50"
      />
    </svg>
  );

}

export default Saw;