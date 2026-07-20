import React, { useEffect, useState, useRef } from "react";
import { useSelector } from "react-redux";
import { fetchInstructorCourses } from "../../../../services/operations/courseDetailsAPI";
import { getInstructorData } from "../../../../services/operations/profileAPI";
import html2pdf from "html2pdf.js";

export default function InstructorReport() {
  const { token } = useSelector((state) => state.auth);
  const { user } = useSelector((state) => state.profile);
  const [loading, setLoading] = useState(false);
  const [instructorData, setInstructorData] = useState(null);
  const [courses, setCourses] = useState([]);
  const reportRef = useRef();

  useEffect(() => {
    (async () => {
      setLoading(true);
      const instructorApiData = await getInstructorData(token);
      const result = await fetchInstructorCourses(token);
      if (instructorApiData.length) setInstructorData(instructorApiData);
      if (result) setCourses(result);
      setLoading(false);
    })();
  }, [token]);

  const totalAmount = instructorData?.reduce((acc, curr) => acc + curr.totalAmountGenerated, 0) || 0;
  const totalStudents = instructorData?.reduce((acc, curr) => acc + curr.totalStudentsEnrolled, 0) || 0;

  const downloadPDF = () => {
    const element = reportRef.current;
    const opt = {
      margin: 0.5,
      filename: `Instructor_Report_${user?.firstName}_${new Date().toISOString().split("T")[0]}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };
    html2pdf().from(element).set(opt).save();
  };

  return (
    <div className="flex flex-col gap-6 w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center w-full bg-richblack-800 p-6 rounded-md">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-richblack-5">Instructor Report</h1>
          <p className="font-medium text-richblack-200">Generate and download your statistics.</p>
        </div>
        <button
          onClick={downloadPDF}
          className="mt-4 md:mt-0 flex items-center bg-yellow-50 text-black px-6 py-2 rounded-md font-bold hover:scale-95 transition-all duration-200"
        >
          Download PDF
        </button>
      </div>

      {loading ? (
        <div className="spinner mx-auto mt-10"></div>
      ) : (
        <div
          ref={reportRef}
          className="bg-richblack-800 p-8 rounded-md text-richblack-5 w-full flex flex-col gap-8 border border-richblack-700"
        >
          <div className="flex justify-between items-center border-b border-richblack-600 pb-4">
            <div>
              <h2 className="text-2xl font-bold text-yellow-50">Manthan</h2>
              <p className="text-richblack-300">Instructor Statistics Report</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">{user?.firstName} {user?.lastName}</p>
              <p className="text-sm text-richblack-300">{user?.email}</p>
              <p className="text-sm text-richblack-300">Date: {new Date().toLocaleDateString()}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-richblack-700 p-6 rounded-md text-center">
              <p className="text-lg text-richblack-200">Total Courses</p>
              <p className="text-4xl font-semibold text-yellow-50">{courses?.length || 0}</p>
            </div>
            <div className="bg-richblack-700 p-6 rounded-md text-center">
              <p className="text-lg text-richblack-200">Total Enrollments</p>
              <p className="text-4xl font-semibold text-yellow-50">{totalStudents}</p>
            </div>
            <div className="bg-richblack-700 p-6 rounded-md text-center">
              <p className="text-lg text-richblack-200">Total Revenue</p>
              <p className="text-4xl font-semibold text-yellow-50">Rs. {totalAmount}</p>
            </div>
          </div>

          <div className="w-full mt-4">
            <h3 className="text-xl font-bold mb-4">Course Breakdown</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-richblack-700 text-richblack-100">
                    <th className="p-4 rounded-tl-md">Course Name</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Enrollments</th>
                    <th className="p-4 rounded-tr-md">Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {courses?.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="text-center p-4 text-richblack-300 border-b border-richblack-700">
                        No courses found
                      </td>
                    </tr>
                  ) : (
                    courses?.map((course) => {
                      const stats = instructorData?.find((data) => data._id === course._id);
                      return (
                        <tr key={course._id} className="border-b border-richblack-700 hover:bg-richblack-700/50 transition-colors">
                          <td className="p-4 font-medium">{course.courseName}</td>
                          <td className="p-4">Rs. {course.price}</td>
                          <td className="p-4">{course.studentsEnrolled?.length || 0}</td>
                          <td className="p-4 font-semibold text-yellow-50">Rs. {stats?.totalAmountGenerated || 0}</td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="mt-8 text-center text-sm text-richblack-400">
            <p>This is an automatically generated report by Manthan Instructor Dashboard.</p>
          </div>
        </div>
      )}
    </div>
  );
}
