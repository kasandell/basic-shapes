import React from 'react';

const Triangle = ({...props}) => {
  return (
    <svg
      viewBox="0 0 200 100"
      stroke="currentColor"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M 10 90 L 60 10 L 110 90 L 160 10"
      />
    </svg>
  );

}

export default Triangle;