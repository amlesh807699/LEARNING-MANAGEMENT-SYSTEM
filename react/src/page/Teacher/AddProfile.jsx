import {
  lazy,
  Suspense,
  useEffect,
  useState,
} from "react";

import { useForm } from "react-hook-form";

import { createTeacherProfile } from "../../services/teacherService";

const ProfileImageUpload = lazy(
  () =>
    import(
      "../../components/ProfileImageUpload"
    )
);

const ProfileForm = lazy(
  () =>
    import(
      "../../components/ProfileForm"
    )
);

const ProfilePreview = lazy(
  () =>
    import(
      "../../components/ProfilePreview"
    )
);

const AddProfile = () => {
  const [loading, setLoading] =
    useState(false);

  const [preview, setPreview] =
    useState(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const name = watch("name");
  const description =
    watch("description");
  const education =
    watch("education");
  const experience =
    watch("experience");

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(
          preview
        );
      }
    };
  }, [preview]);

  const submitTeacher = async (
    data
  ) => {
    try {
      setLoading(true);

      const formData =
        new FormData();

      formData.append(
        "teacher",
        new Blob(
          [
            JSON.stringify({
              name: data.name,
              description:
                data.description,
              experience:
                data.experience,
              education:
                data.education,
            }),
          ],
          {
            type:
              "application/json",
          }
        )
      );

      formData.append(
        "profilepic",
        data.profilepic[0]
      );

      await createTeacherProfile(
        formData
      );

      alert(
        "Teacher profile created successfully"
      );

      reset();
      setPreview(null);

    } catch (err) {
      console.error(err);

      alert(
        err.response?.data ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-cyan-100 p-6">

      <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-8">

        <div className="lg:col-span-2 bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-8">

          <h2 className="text-3xl font-bold text-center mb-6">
            Create Teacher Profile
          </h2>

          <form
            onSubmit={handleSubmit(
              submitTeacher
            )}
            className="space-y-5"
          >
            <Suspense
              fallback={
                <div>
                  Loading...
                </div>
              }
            >
              <ProfileImageUpload
                register={
                  register
                }
                preview={
                  preview
                }
                errors={
                  errors
                }
                setPreview={
                  setPreview
                }
              />

              <ProfileForm
                register={
                  register
                }
                errors={
                  errors
                }
                loading={
                  loading
                }
              />
            </Suspense>
          </form>
        </div>

        <Suspense
          fallback={
            <div>
              Loading...
            </div>
          }
        >
          <ProfilePreview
            name={name}
            description={
              description
            }
            education={
              education
            }
            experience={
              experience
            }
            preview={
              preview
            }
          />
        </Suspense>

      </div>
    </div>
  );
};

export default AddProfile;