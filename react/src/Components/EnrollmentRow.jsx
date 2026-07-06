import { memo } from "react";

const EnrollmentRow = memo(
  ({ item }) => {
    return (
      <tr className="border-b hover:bg-slate-50">

        <td className="p-4">
          {item.studentName}
        </td>

        <td className="p-4">
          {item.courseTitle}
        </td>

        <td className="p-4">
          {item.progress}%
        </td>

        <td className="p-4">
          {item.status}
        </td>

        <td className="p-4">
          {new Date(
            item.enrolledAt
          ).toLocaleString()}
        </td>

      </tr>
    );
  }
);

export default EnrollmentRow;