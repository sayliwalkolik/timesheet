import axios from 'axios';
const apiUrl = process.env.REACT_APP_API_URL;

export const activities = async () => {
    try 
    {
        const response = await axios.get(`${apiUrl}/api/activity`);
        
        if (response.status === 200) 
        {
            return response.data;    
        } 
        else 
        {
            return null;
        }
    } 
    catch (error) 
    {
        console.log(error)
        return ;
    }
};

export const createActivity = async (data) => {
    try {
        const response = await axios.post(`${apiUrl}/api/activity`, data);
        console.log(data,'data in service');
        
        if (response.status === 201) 
        {
            return response.data;
        }
        else 
        {
            return null;
        }
    } catch (error) {
        console.error('Error during creating activity : ',error);
        return null;
    }
}