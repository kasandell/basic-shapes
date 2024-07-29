import React from 'react';

const RoundRectangle = ({...props}) => {
  return (
    <svg
      viewBox="0 0 200 100"
      fill="none"
      stroke="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M 10 90 Q 10 70 30 70 L 50 70 Q 70 70 70 90 L 70 110 Q 70 130 50 130 L 30 130 Q 10 130 10 110 Z M 90 90 Q 90 70 110 70 L 130 70 Q 150 70 150 90 L 150 110 Q 150 130 130 130 L 110 130 Q 90 130 90 110 Z"
      />
    </svg>
  );

}

export default RoundRectangle;