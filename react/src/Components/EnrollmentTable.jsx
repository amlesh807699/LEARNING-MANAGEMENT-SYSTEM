import { memo } from "react";
import EnrollmentRow from "./EnrollmentRow";

const EnrollmentTable = memo(
  ({ enrollments }) => {
    return (
      <div className="overflow-x-auto bg-white rounded-3xl shadow-xl">

        <table className="w-full">

          <thead>

            <tr className="bg-indigo-600 text-white">

              <th className="p-4 text-left">
                Student Name
              </th>

              <th className="p-4 text-left">
                Course
              </th>

              <th className="p-4 text-left">
                Progress
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Enrolled At
              </th>

            </tr>

          </thead>

          <tbody>

            {enrollments.map(
              (item) => (
                <EnrollmentRow
                  key={item.id}
                  item={item}
                />
              )
            )}

          </tbody>

        </table>

      </div>
    );
  }
);

export default EnrollmentTable;