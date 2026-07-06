import { memo } from "react";

const ProfileForm = memo(
  ({
    register,
    errors,
    loading,
  }) => {
    return (
      <>
        <input
          type="text"
          placeholder="Full Name"
          {...register("name", {
            required:
              "Name is required",
          })}
          className="w-full px-4 py-3 rounded-xl border"
        />

        {errors.name && (
          <p className="text-red-500 text-sm">
            {errors.name.message}
          </p>
        )}

        <textarea
          rows={4}
          placeholder="Short bio"
          {...register(
            "description",
            {
              required:
                "Description is required",
              minLength: {
                value: 20,
                message:
                  "Minimum 20 characters required",
              },
            }
          )}
          className="w-full px-4 py-3 rounded-xl border resize-none"
        />

        {errors.description && (
          <p className="text-red-500 text-sm">
            {
              errors
                .description
                .message
            }
          </p>
        )}

        <input
          type="number"
          placeholder="Experience"
          {...register(
            "experience",
            {
              required:
                "Experience is required",
              min: {
                value: 0,
                message:
                  "Cannot be negative",
              },
            }
          )}
          className="w-full px-4 py-3 rounded-xl border"
        />

        {errors.experience && (
          <p className="text-red-500 text-sm">
            {
              errors
                .experience
                .message
            }
          </p>
        )}

        <input
          type="text"
          placeholder="Education"
          {...register(
            "education",
            {
              required:
                "Education is required",
            }
          )}
          className="w-full px-4 py-3 rounded-xl border"
        />

        {errors.education && (
          <p className="text-red-500 text-sm">
            {
              errors
                .education
                .message
            }
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-indigo-600 text-white"
        >
          {loading
            ? "Saving..."
            : "Create Profile"}
        </button>
      </>
    );
  }
);

export default ProfileForm;