import React, { useEffect, useState } from "react";
import { Edit, Trash2 } from "lucide-react";
import { useParams } from "react-router-dom";
import { useStudents } from "@/context/StudentContext";
import { usePayments } from "@/context/PaymentContext";

const StudentDetails = () => {
  const { id } = useParams();

  const [students, setStudents] = useStudents();
  const [selectStudents, setSelectStudents] = useState(null);
  const [paymentHistory, setPaymentHistory] = usePayments();
  const [selectPaymentHistory, setSelectPaymentHistory] = useState([]);

  useEffect(() => {
    const selectedStudent = students.find((student) => student._id === id);
    setSelectStudents(selectedStudent);
  }, [id, students]);

  useEffect(() => {
    if (selectStudents) {
      const studentFees = paymentHistory.filter(fee => fee.stuId === selectStudents.stuId);
      setSelectPaymentHistory(studentFees);
    }
  }, [selectStudents, paymentHistory]);

  const totalAmountPaid = selectPaymentHistory.reduce((acc, fee) => acc + Number(fee.amountPaid), 0);
  const pendingFees = selectStudents ? selectStudents.fees - totalAmountPaid : 0;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString([], {
      year: "numeric",
      month: "long",
      day: "2-digit",
    }) + " at " + date.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <>
      <div className="w-full mx-auto bg-white shadow-lg rounded-lg">
        <div className="flex items-center justify-center p-6">
          <div className="border-4 border-blue-600 rounded-full p-1 shadow-lg">
            <img
              src={selectStudents?.stuImg}
              alt="Profile"
              className="h-48 w-48 rounded-full object-cover"
            />
          </div>
        </div>

        <div className="px-6 py-4">
          {selectStudents ? (
            <>
              <div className="font-semibold text-3xl text-gray-800">{selectStudents.fullName}</div>
              <div className="text-gray-600 mt-2">Student Id: {selectStudents.stuId}</div>
              <div className="text-gray-600 mt-2">Email: {selectStudents.email}</div>
              <div className="text-gray-600 mt-2">Phone Number: {selectStudents.phone}</div>
              <div className="text-gray-600 mt-2">Course: {selectStudents.courseName}</div>
              <div className="text-gray-600 mt-2">Session: {selectStudents.session}</div>
              <div className="text-gray-600 mt-2">Total Fees: {selectStudents.fees}</div>
              <div className="text-gray-600 mt-2">Paid: {totalAmountPaid}</div>
              <div className="text-gray-600 mt-2">Pending Fees: {pendingFees}</div>
            </>
          ) : (
            <div>Loading student details...</div>
          )}
        </div>

        <div className="flex justify-between items-center px-6 py-3 bg-gray-100">
          <button className="text-blue-500 hover:text-blue-700 flex justify-center items-center">
            <Edit size={20} />
            <span className="ml-2">Edit</span>
          </button>
        
        </div>
      </div>

      <div className="mt-8 px-6">
        {selectPaymentHistory.length === 0 ? (
          <p>No payment history available</p>
        ) : (
          selectPaymentHistory.map((fees) => (
            <div key={fees._id} className="flex items-center mt-7 mb-4 border-b pb-4">
              <img
                src={selectStudents?.stuImg}
                className="w-16 h-16 rounded-full border-2 border-blue-600 mr-4"
              />
              <div className="flex-1">
                <div className="text-sm text-gray-600">StuId: {fees.stuId}</div>
                <div className="text-sm text-gray-600">Amount Paid: {fees.amountPaid}</div>
                <div className="text-sm text-gray-600">Remarks: {fees.remarks}</div>
                <div className="text-sm text-gray-600">
                  Date and Time: {formatDate(fees.createdAt)}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default StudentDetails;
