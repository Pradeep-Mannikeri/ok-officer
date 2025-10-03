import { redirect } from "react-router-dom";

export async function mainsTestAddAction({ request }) {
  const url = new URL(request.url);
  const type = url.searchParams.get("type");
  const id = url.searchParams.get("id");
  const formData = await request.formData();

  // Prepare endpoint with correct API prefix and route structure
  const endpoint = `/api/v1/mains-exam/${id}/${type}`;

  // Send form data to backend
  const res = await fetch(endpoint, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const errorData = await res.json();
    throw new Error(errorData.msg || "Failed to add question");
  }

  // // Redirect after successful upload
  // return redirect("/admin-dashboard/full-length-test");
}
