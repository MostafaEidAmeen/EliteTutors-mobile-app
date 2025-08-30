// API service for EliteTutors mobile app
const API_BASE_URL = 'https://5001-imlebvi71dm3tsjpngdlh-882cdd95.manus.computer/api';

class ApiService {
  constructor() {
    this.baseURL = API_BASE_URL;
  }

  // Generic request method
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong');
      }
      
      return data;
    } catch (error) {
      console.error('API Request Error:', error);
      throw error;
    }
  }

  // Authentication methods
  async registerStudent(studentData) {
    return this.request('/register/student', {
      method: 'POST',
      body: JSON.stringify(studentData),
    });
  }

  async registerTeacher(teacherData) {
    return this.request('/register/teacher', {
      method: 'POST',
      body: JSON.stringify(teacherData),
    });
  }

  async login(credentials) {
    return this.request('/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async getProfile(token) {
    return this.request('/profile', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  }

  async updateProfile(token, profileData) {
    return this.request('/profile', {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(profileData),
    });
  }

  // Teachers methods
  async getTeachers(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/teachers?${queryString}` : '/teachers';
    return this.request(endpoint);
  }

  async searchTeachers(searchParams) {
    const queryString = new URLSearchParams(searchParams).toString();
    return this.request(`/teachers/search?${queryString}`);
  }

  async getTeacher(id) {
    return this.request(`/teachers/${id}`);
  }

  async updateTeacherAvailability(token, teacherId, availability) {
    return this.request(`/teachers/${teacherId}/availability`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(availability),
    });
  }

  // Students methods
  async getStudents(token, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/students?${queryString}` : '/students';
    return this.request(endpoint, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  }

  async getStudent(token, id) {
    return this.request(`/students/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  }

  // Appointments methods
  async createAppointment(token, appointmentData) {
    return this.request('/appointments', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(appointmentData),
    });
  }

  async getAppointments(token, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/appointments?${queryString}` : '/appointments';
    return this.request(endpoint, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  }

  async updateAppointment(token, appointmentId, updateData) {
    return this.request(`/appointments/${appointmentId}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(updateData),
    });
  }

  async cancelAppointment(token, appointmentId, reason) {
    return this.request(`/appointments/${appointmentId}/cancel`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ reason }),
    });
  }

  // Messages methods
  async sendMessage(token, messageData) {
    return this.request('/messages', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(messageData),
    });
  }

  async getMessages(token, params = {}) {
    const queryString = new URLSearchParams(params).toString();
    const endpoint = queryString ? `/messages?${queryString}` : '/messages';
    return this.request(endpoint, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  }

  async getConversations(token) {
    return this.request('/conversations', {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  }

  async markMessageAsRead(token, messageId) {
    return this.request(`/messages/${messageId}/read`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
  }

  // Admin methods
  async getSettings() {
    return this.request('/admin/settings');
  }

  async updateSettings(token, settings) {
    return this.request('/admin/settings', {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(settings),
    });
  }

  async getAdvertisements() {
    return this.request('/admin/advertisements');
  }

  async createAdvertisement(token, adData) {
    return this.request('/admin/advertisements', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(adData),
    });
  }
}

export default new ApiService();

