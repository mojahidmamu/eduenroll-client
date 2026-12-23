import axios from "axios";


const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

export async function getCourses() {
  try {
    const response = await fetch(`${API_URL}/api/courses`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Failed to fetch courses");
    }

    // Supports common Express response structures
    return result.data?.courses || result.data?.results || result.data || [];
  } catch (error) {
    console.error("Get courses error:", error);
    throw error;
  }
}
