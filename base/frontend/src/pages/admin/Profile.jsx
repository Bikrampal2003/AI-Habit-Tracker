import { useState } from "react";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Profile() {
  const { user, updateUser } = useAuth();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [avatar, setAvatar] = useState(null);
  const [uploading, setUploading] = useState(false);

  const saveProfile = async () => {
    try {
      setLoading(true);
      setMessage("");

      const res = await api.post("/admin/profile/update", {
        name,
        email,
      });

      updateUser(res.data.user);

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      setMessage("Profile updated successfully");
    } catch (err) {
      console.error(err);
      setMessage("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const uploadAvatar = async () => {
    if (!avatar) {
      setMessage("Please select an image");
      return;
    }

    try {
      setUploading(true);
      setMessage("");

      const formData = new FormData();
      formData.append("avatar", avatar);

      const res = await api.post(
        "/admin/profile/avatar",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      updateUser(res.data.user);

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      setMessage("Avatar uploaded successfully");
    } catch (err) {
      console.error(err);
      setMessage("Avatar upload failed");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">

      <div className="card p-8">
        <div className="flex flex-col md:flex-row items-center gap-6">

          <div className="flex flex-col items-center gap-3">

            {user?.avatar ? (
              <img
                src={`http://127.0.0.1:8000/storage/${user.avatar}`}
                alt="Avatar"
                className="w-28 h-28 rounded-full object-cover border-4 border-brand-500"
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white text-4xl font-bold flex items-center justify-center">
                {name?.charAt(0)?.toUpperCase()}
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setAvatar(e.target.files[0])
              }
              className="text-sm"
            />

            <button
              onClick={uploadAvatar}
              disabled={uploading}
              className="btn-primary"
            >
              {uploading
                ? "Uploading..."
                : "Upload Avatar"}
            </button>

          </div>

          <div>
            <h1 className="text-3xl font-bold">
              Admin Profile
            </h1>

            <p className="text-muted mt-2">
              Manage your account settings
            </p>
          </div>

        </div>
      </div>

      <div className="card p-6">

        <h2 className="text-xl font-semibold mb-5">
          Edit Profile
        </h2>

        <div className="space-y-4">

          <div>
            <label className="label">
              Full Name
            </label>

            <input
              className="input"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />
          </div>

          <div>
            <label className="label">
              Email Address
            </label>

            <input
              className="input"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />
          </div>

          <div>
            <label className="label">
              Role
            </label>

            <input
              className="input"
              value="Administrator"
              disabled
            />
          </div>

          {message && (
            <div className="glass p-3 rounded-xl">
              {message}
            </div>
          )}

          <button
            onClick={saveProfile}
            disabled={loading}
            className="btn-primary"
          >
            {loading
              ? "Saving..."
              : "Save Changes"}
          </button>

        </div>

      </div>

    </div>
  );
}