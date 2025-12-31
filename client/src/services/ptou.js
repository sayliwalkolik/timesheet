 import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL;

export const assignProjectToUser = async (data) => {
  try {
    const response = await axios.post(`${apiUrl}/api/assign-project-to-user`, data);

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

export const allUsers = async (data) => {
  try {
    const response = await axios.get(`${apiUrl}/api/allUsers`);

    if (response.status === 200) {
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