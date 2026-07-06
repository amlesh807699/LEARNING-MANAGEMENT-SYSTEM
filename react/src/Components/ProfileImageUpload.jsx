import { memo } from "react";

const ProfileImageUpload = memo(
  ({
    register,
    preview,
    errors,
    setPreview,
  }) => {
    return (
      <div className="flex flex-col items-center">
        <label className="cursor-pointer">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            {...register("profilepic", {
              required:
                "Profile picture is required",
              onChange: (e) => {
                const file =
                  e.target.files[0];

                if (file) {
                  setPreview(
                    URL.createObjectURL(
                      file
                    )
                  );
                }
              },
            })}
          />

          <div className="w-28 h-28 rounded-full border-2 border-dashed flex items-center justify-center overflow-hidden bg-gray-50 hover:bg-gray-100 transition">
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="text-xs text-gray-500 text-center">
                Upload Photo
              </span>
            )}
          </div>
        </label>

        {errors.profilepic && (
          <p className="text-red-500 text-sm mt-1">
            {
              errors.profilepic
                .message
            }
          </p>
        )}
      </div>
    );
  }
);

export default ProfileImageUpload;