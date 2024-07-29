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
        d="M 10 90 L 10 10 L 60 10 L 60 90 L 110 90 L 110 10 L 160 10 L 160 90"
      />
    </svg>
  );

}

export default Square;