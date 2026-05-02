import axios from 'axios';
import { getAccessToken } from './authApi';

const NOTIFICATIONS_API_URL = "/evaluation-service/notifications";

export const fetchNotifications = async (limit = null, page = null, notificationType = null) => {
  try {
    const params = {};
    if (limit) params.limit = limit;
    if (page) params.page = page;
    if (notificationType) params.notification_type = notificationType;

    const token = await getAccessToken();
    const response = await axios.get(NOTIFICATIONS_API_URL, {
      headers: {
        Authorization: `Bearer ${token}`
      },
      params
    });
    
    // Map the response data to match our component structure
    // Adding 'read' status locally since the API doesn't provide it
    return response.data.notifications.map(n => ({
      id: n.ID,
      type: n.Type.toLowerCase(),
      message: n.Message,
      title: n.Type, // Using Type as Title since Title is not provided
      timestamp: n.Timestamp,
      read: false
    }));
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to fetch notifications');
  }
};
