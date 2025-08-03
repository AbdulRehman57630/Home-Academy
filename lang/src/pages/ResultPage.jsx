import React from 'react';
import { useLocation , Link} from 'react-router-dom';

const ResultPage = () => {
  const { state } = useLocation();

  if (!state) return <div className="text-center text-red-500 mt-10">No data submitted.</div>;

  return (
    <div className="min-h-screen  flex items-center justify-center p-6">
      <div className="bg-white dark:bg-gray-800 shadow-xl rounded-lg max-w-xl w-full p-6">
        <h2 className="text-2xl font-bold text-center text-gray-800 dark:text-white mb-4">Registration Summary</h2>
        <ul className="text-gray-700 dark:text-gray-200 space-y-2">
          {Object.entries(state).map(([key, value]) => (
            <li key={key}><strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong> {value}</li>
          ))}
        </ul>
        <Link to="/">
              <button
                className="w-full py-2 px-4 mt-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-semibold transition duration-200"
              >
                Clear
              </button>
            </Link>
      </div>
    </div>
  );
};

export default ResultPage;
