// src/js/api.js
class ApiClient {
  constructor() {
    this.baseURL = "";
  }

  async get(endpoint) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`);
      if (!response.ok) {
        const errorText = await response.text();
        console.error("GET Response Error:", errorText);
        throw new Error(
          `HTTP error! status: ${response.status}, body: ${errorText}`
        );
      }
      return await response.json();
    } catch (error) {
      console.error("GET request failed:", error);
      throw error;
    }
  }

  async post(endpoint, data) {
    try {
      console.log(`🚀 Sending POST to ${endpoint}:`, data);

      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      console.log(`📡 Response status: ${response.status}`);

      if (!response.ok) {
        const errorText = await response.text();
        console.error("POST Response Error:", errorText);
        console.error("POST Response Status:", response.status);
        console.error("POST Response Headers:", [
          ...response.headers.entries(),
        ]);

        let errorDetail = errorText;
        try {
          const errorJson = JSON.parse(errorText);
          errorDetail = errorJson.detail || errorJson.message || errorText;
        } catch (parseError) {
          console.log("Could not parse error as JSON");
        }

        throw new Error(
          `HTTP error! status: ${response.status}, detail: ${errorDetail}`
        );
      }

      const result = await response.json();
      console.log(`✅ POST Success:`, result);
      return result;
    } catch (error) {
      console.error("POST request failed:", error);
      throw error;
    }
  }

  // Health check
  async healthCheck() {
    return this.get("/api/health");
  }

  // Footer contact form submission (NUEVO)
  async submitFooterContact(formData) {
    return this.post("/footer-contact", formData);
  }

  // Contact form submission (simple)
  async submitContact(formData) {
    return this.post("/api/contact", formData);
  }

  // Contact form submission (detailed - for contact-us.html)
  async submitDetailedContact(formData) {
    return this.post("/api/contact-detailed", formData);
  }

  // Booking form submission
  async submitBooking(bookingData) {
    return this.post("/api/book", bookingData);
  }
}

export const apiClient = new ApiClient();
window.apiClient = new ApiClient();
