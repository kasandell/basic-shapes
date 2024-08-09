import React from 'react';

const Square = ({...props}) => {
  return (
    <svg
      viewBox="0 0 200 100"
      fill="none"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M 10 10 L 100 10 L 100 90 L 190 90"
      />
    </svg>
  );

}

export default Square;