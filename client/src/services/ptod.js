import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL;

export const assignProjectToDept = async (data) => {
  try {
    const response = await axios.post(`${apiUrl}/api/assign-project-to-dept`, data);

    if (response.status === 201) {
      return response.data;
    }
    else {
      return null;
    }
  } catch (error) {
    console.error('Error during assign project to dept : ', error);
    return null;
  }
}