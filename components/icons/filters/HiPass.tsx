import React from 'react';

const HiPass = ({...props}) => {
  return (
    <svg
      viewBox="0 0 200 100"
      fill="none"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M 10 90 L 50 90 L 70 30 L 150 30"
      />
    </svg>
  );

}

export default HiPass;