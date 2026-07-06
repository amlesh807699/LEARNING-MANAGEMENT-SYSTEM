import { memo } from "react";

const ProfilePreview = memo(
  ({
    name,
    description,
    education,
    experience,
    preview,
  }) => {
    return (
      <div className="bg-white rounded-3xl shadow-xl p-6 h-fit">

        <div className="flex flex-col items-center">

          <div className="w-24 h-24 rounded-full overflow-hidden border">

            {preview ? (
              <img
                src={preview}
                alt=""
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gray-100" />
            )}
          </div>

          <h2 className="mt-4 text-xl font-bold">
            {name ||
              "Teacher Name"}
          </h2>

          <p className="text-gray-500 text-center mt-2">
            {description ||
              "Teacher bio preview"}
          </p>

          <div className="mt-4 w-full">
            <p>
              <strong>
                Education:
              </strong>{" "}
              {education ||
                "Not provided"}
            </p>

            <p>
              <strong>
                Experience:
              </strong>{" "}
              {experience || 0} years
            </p>
          </div>

        </div>
      </div>
    );
  }
);

export default ProfilePreview;