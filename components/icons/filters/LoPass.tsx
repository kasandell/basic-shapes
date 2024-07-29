import React from 'react';

const LoPass = ({...props}) => {
  return (
    <svg
      viewBox="0 0 200 100"
      fill="none"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M 10 30 L 90 30 L 110 90 L 150 90"
      />
    </svg>
  );

}

export default LoPass;