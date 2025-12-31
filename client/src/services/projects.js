import axios from "axios";
const apiUrl = process.env.REACT_APP_API_URL;

export const projects = async (departmentid, userid) => {
    try {
        const response = await axios.get(`${apiUrl}/api/projects/${departmentid}/${userid}`);
        if (response.status === 200) {
            return response.data;
        }
        else {
            return null;
        }
    }
    catch (error) {
        console.error('Error during fetching projects : ', error);
        return null;
    }
}

export const createProject = async (data) => {
    try {
        const response = await axios.post(`${apiUrl}/api/createproject`, data);
        if (response.status === 201) {
            return response.data;
        }
        else {
            return null;
        }
    } catch (error) {
        console.error('Error during creating project : ', error);
        return null;
    }
}

export const allProjects = async () => {
    try {
        const response = await axios.get(`${apiUrl}/api/projects`);
        if (response.status === 200) {
            return response.data;
        }
        else {
            return null;
        }
    }
    catch (error) {
        console.error('Error during fetching projects : ', error);
        return null;
    }
}