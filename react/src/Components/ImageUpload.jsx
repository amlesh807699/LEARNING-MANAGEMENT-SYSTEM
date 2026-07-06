import { memo } from "react";
import { FaImage } from "react-icons/fa";

const ImageUpload = memo(
  ({
    register,
    preview,
    setPreview,
    errors,
    name,
    label,
    shape = "circle",
  }) => {
    return (
      <div className="flex flex-col items-center">

        {label && (
          <label className="font-semibold mb-3">
            {label}
          </label>
        )}

        <label className="cursor-pointer">

          <input
            type="file"
            accept="image/*"
            className="hidden"
            {...register(name, {
              required: `${label} is required`,
              onChange: (e) => {
                const file =
                  e.target.files?.[0];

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

          <div
            className={
              shape === "circle"
                ? "w-28 h-28 rounded-full border-2 border-dashed flex items-center justify-center overflow-hidden bg-gray-50 hover:bg-gray-100 transition"
                : "border-2 border-dashed p-6 flex flex-col items-center rounded-xl"
            }
          >
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <FaImage size={40} />
                <span className="text-xs text-gray-500 text-center mt-2">
                  Upload Image
                </span>
              </>
            )}
          </div>

        </label>

        {errors?.[name] && (
          <p className="text-red-500 text-sm mt-2">
            {errors[name].message}
          </p>
        )}
      </div>
    );
  }
);

export default ImageUpload;