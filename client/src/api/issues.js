import api from "./axios";

// Photo server par bhejo, wapas uska URL milta hai
export async function uploadImage(file) {
  const form = new FormData();
  form.append("image", file);
  const { data } = await api.post("/uploads", form);
  return data.imageUrl;
}

export async function createIssue(payload) {
  const { data } = await api.post("/issues", payload);
  return data;
}