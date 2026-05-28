export const uploadImage = async (file) => {
  const formData = new FormData();

  formData.append("file", file);
  formData.append(
    "upload_preset",
    "ecommerce_upload"
  );

  const res = await fetch(
    "https://api.cloudinary.com/v1_1/dkny4uowy/image/upload",
    {
      method: "POST",
      body: formData,
    }
  );

  const data = await res.json();
  return data.secure_url;
};