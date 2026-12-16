export const fileUpload = async (file?: File | null): Promise<string | null> => {
  // if (!file) throw new Error('No tenemos ningún archivo a subir');
  if (!file) return null;

  const cloudUrl = `https://api.cloudinary.com/v1_1/cursos-jmfr/upload`;
  const formData = new FormData();
  formData.append("upload_preset", "react-journal");
  formData.append("file", file);

  try {
    const resp = await fetch(cloudUrl, {
      method: "POST",
      body: formData,
    });

    if (!resp.ok) throw new Error("No se pudo subir imagen");

    const cloudResponse: { secure_url: string } = await resp.json();

    return cloudResponse.secure_url;
  } catch {
    // console.log(error);
    // throw new Error(error.message);
    return null;
  }
};
