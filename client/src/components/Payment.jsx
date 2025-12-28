import React from 'react';
import { Trash2, Edit } from "lucide-react"; 

const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString([], {
    year: "numeric",
    month: "long", // 
    day: "2-digit",
  }) + " at " + date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

export default function Payment({ payment }) {
  return (
    <>
      <div
        key={payment._id}
        className="bg-gray-100 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
      >
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">{payment.paymentMethod}</h2>
            <p className="text-gray-600 text-sm"></p>
          </div>
          <div className="text-lg font-semibold text-gray-900">${payment.amountPaid}</div>
        </div>

        <div className="mt-4 text-gray-700">
          <p>
            <span className="font-semibold">Payment ID: </span>{payment._id}
          </p>
          <p>
            <span className="font-semibold">Student ID: </span>{payment.stuId}
          </p>
          <p>
            <span className="font-semibold">Remark: </span>{payment.remarks}
          </p>

          <p>
            <span className="font-semibold">Date and Time: </span>
            {formatDate(payment.createdAt)}
          </p>
        </div>

   
      </div>
    </>
  );
}
