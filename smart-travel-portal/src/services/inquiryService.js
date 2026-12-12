
const API_URL = "http://localhost:8080/api/inquiries";

export const addInquiry = async (inquiry) => {
    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(inquiry)
    });

    if (!response.ok) {
        throw new Error("Failed to submit inquiry");
    }

    return await response.json();
};

export const getInquiries = async () => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch inquiries");
    }

    return await response.json();
};

export const deleteInquiry = async (id) => {
    const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        throw new Error("Failed to delete inquiry");
    }

    return await response.text();
};
