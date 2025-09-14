import React from 'react';

function StatusBadge({ status }) {
  const statusStyles = {
    loading: 'bg-yellow-100 text-yellow-800',
    success: 'bg-green-100 text-green-800',
    error: 'bg-red-100 text-red-800',
  };

  const statusText = {
    loading: 'Loading...',
    success: 'Success!',
    error: 'Error occurred',
  };

  return (
    <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${statusStyles[status]}`}>
      {statusText[status]}
    </span>
  );
}

export default StatusBadge;
