import {
  lazy,
  Suspense,
  useEffect,
  useState,
} from "react";

import { useForm } from "react-hook-form";
import { FaRupeeSign } from "react-icons/fa";
import { createCourse } from "../../services/courseService";

const CoursePreview = lazy(() =>
  import("../../components/CoursePreview")
);

const ThumbnailUpload = lazy(() =>
  import("../../components/ThumbnailUpload")
);

const PreviewSkeleton = lazy(() =>
  import("../../components/PreviewSkeleton")
);

const CourseForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);
  const [thumbnailPreview, setThumbnailPreview] =
    useState(null);

  const title = watch("title");
  const category = watch("category");
  const description = watch("description");
  const price = watch("price");

  useEffect(() => {
    return () => {
      if (thumbnailPreview) {
        URL.revokeObjectURL(thumbnailPreview);
      }
    };
  }, [thumbnailPreview]);

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const formData = new FormData();

      formData.append(
        "course",
        new Blob(
          [
            JSON.stringify({
              title: data.title,
              description: data.description,
              category: data.category,
              price: data.price,
              teacherId: 1,
            }),
          ],
          {
            type: "application/json",
          }
        )
      );

      formData.append(
        "thumbnail",
        data.thumbnail[0]
      );

      await createCourse(formData);

      alert("Course Created Successfully");

      reset();
      setThumbnailPreview(null);

    } catch (error) {
      console.error(error);
      alert("Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">

        {/* FORM */}

        <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-8">

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            <Suspense
              fallback={<div>Loading...</div>}
            >
              <ThumbnailUpload
                register={register}
                errors={errors}
                thumbnailPreview={thumbnailPreview}
                setThumbnailPreview={
                  setThumbnailPreview
                }
              />
            </Suspense>

            <input
              placeholder="Course Title"
              className="w-full p-3 border rounded-xl"
              {...register("title", {
                required: true,
              })}
            />

            <select
              className="w-full p-3 border rounded-xl"
              {...register("category", {
                required: true,
              })}
            >
              <option value="">
                Select Category
              </option>

              <option>Java</option>
              <option>Spring Boot</option>
              <option>React</option>
              <option>MongoDB</option>
              <option>Docker</option>
            </select>

            <div className="relative">
              <FaRupeeSign className="absolute left-3 top-4" />

              <input
                type="number"
                placeholder="Price"
                className="w-full pl-10 p-3 border rounded-xl"
                {...register("price", {
                  required: true,
                })}
              />
            </div>

            <textarea
              rows={5}
              className="w-full p-3 border rounded-xl"
              {...register("description", {
                required: true,
              })}
            />

            <button
              disabled={loading}
              className="w-full bg-indigo-600 text-white p-3 rounded-xl"
            >
              {loading
                ? "Publishing..."
                : "Publish Course"}
            </button>

          </form>
        </div>

        {/* PREVIEW */}

        <Suspense
          fallback={<PreviewSkeleton />}
        >
          <CoursePreview
            title={title}
            category={category}
            description={description}
            price={price}
          />
        </Suspense>

      </div>
    </div>
  );
};

export default CourseForm;