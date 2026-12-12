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

// { count, issues }
export async function getMyIssues() {
  const { data } = await api.get("/issues/my");
  return data;
}

// Ek issue ki poori detail
export async function getIssue(id) {
  const { data } = await api.get(`/issues/${id}`);
  return data.issue;
}