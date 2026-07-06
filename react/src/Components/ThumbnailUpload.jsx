import { FaImage } from "react-icons/fa";

const ThumbnailUpload = ({
  register,
  errors,
  thumbnailPreview,
  setThumbnailPreview,
}) => {
  return (
    <div>
      <label className="font-semibold">
        Course Thumbnail
      </label>

      <label className="border-2 border-dashed p-6 flex flex-col items-center cursor-pointer rounded-xl mt-2">

        <FaImage size={40} />

        {thumbnailPreview && (
          <img
            src={thumbnailPreview}
            alt=""
            className="mt-3 w-40 h-24 object-cover rounded-lg"
          />
        )}

        <input
          type="file"
          accept="image/*"
          className="hidden"
          {...register("thumbnail", {
            required: "Thumbnail required",
            onChange: (e) => {
              const file = e.target.files[0];

              if (file) {
                setThumbnailPreview(
                  URL.createObjectURL(file)
                );
              }
            },
          })}
        />
      </label>

      {errors.thumbnail && (
        <p className="text-red-500 text-sm">
          {errors.thumbnail.message}
        </p>
      )}
    </div>
  );
};

export default ThumbnailUpload;