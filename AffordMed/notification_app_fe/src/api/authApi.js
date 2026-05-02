import axios from 'axios';

const AUTH_CONFIG = {
  email: "prakashraj_sandipudi@srmap.edu.in",
  name: "prakash raj sandipudi",
  rollNo: "ap23110011372",
  accessCode: "QkbpxH",
  clientID: "cbc7a28f-a5ab-4182-84d3-9858324b43b7",
  clientSecret: "zsEdGJRqKJcPjUjz"
};

const AUTH_API_URL = "/evaluation-service/auth"; // Using relative path for proxy if available, or absolute if needed. 
// Given the user provided absolute URL, I'll use that but since the other APIs use relative paths, I should check vite config.

export const getAccessToken = async () => {
  try {
    const response = await axios.post("http://20.207.122.201/evaluation-service/auth", AUTH_CONFIG);
    return response.data.access_token;
  } catch (error) {
    console.error("Authentication Error:", error);
    throw error;
  }
};
