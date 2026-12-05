// Smart Campus Management System - Frontend REST API Client
// Connects UI to Express.js & MongoDB Atlas Backend

(function () {
  const isDirectServer = window.location.port === '5000';
  const API_BASE = isDirectServer ? '/api' : 'http://localhost:5000/api';

  const request = async (endpoint, options = {}) => {
    try {
      const url = `${API_BASE}${endpoint}`;
      const config = {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        },
        ...options
      };

      const res = await fetch(url, config);
      const json = await res.json();
      return json;
    } catch (err) {
      console.warn(`[CampusAPI] Request to ${endpoint} failed:`, err.message);
      return { success: false, error: err.message, offline: true };
    }
  };

  window.CampusAPI = {
    API_BASE,

    // Check backend and MongoDB Atlas connection status
    checkHealth: async () => {
      return await request('/health');
    },

    // Bootstrap complete portal state from MongoDB
    getBootstrapData: async () => {
      return await request('/bootstrap');
    },

    // Factory reset database
    resetDatabase: async () => {
      return await request('/bootstrap/reset', { method: 'POST' });
    },

    // Student Profile
    updateStudent: async (studentData) => {
      return await request('/student', {
        method: 'PUT',
        body: JSON.stringify(studentData)
      });
    },

    // Settings
    updateSettings: async (settingsData) => {
      return await request('/settings', {
        method: 'PUT',
        body: JSON.stringify(settingsData)
      });
    },

    // Announcements
    createAnnouncement: async (noticeData) => {
      return await request('/announcements', {
        method: 'POST',
        body: JSON.stringify(noticeData)
      });
    },

    toggleAnnouncementRead: async (id) => {
      return await request(`/announcements/${id}/read`, {
        method: 'PATCH'
      });
    },

    // Events
    toggleEventRegistration: async (id) => {
      return await request(`/events/${id}/register`, {
        method: 'PATCH'
      });
    },

    // Clubs
    toggleClubMembership: async (id) => {
      return await request(`/clubs/${id}/membership`, {
        method: 'PATCH'
      });
    },

    // Lost and Found
    reportLostFoundItem: async (itemData) => {
      return await request('/lostfound', {
        method: 'POST',
        body: JSON.stringify(itemData)
      });
    },

    claimLostFoundItem: async (id) => {
      return await request(`/lostfound/${id}/claim`, {
        method: 'PATCH'
      });
    },

    // Academic Resources
    toggleResourceBookmark: async (id) => {
      return await request(`/resources/${id}/bookmark`, {
        method: 'PATCH'
      });
    },

    // Attendance
    applyLeave: async (leaveData) => {
      return await request('/attendance/leave', {
        method: 'POST',
        body: JSON.stringify(leaveData)
      });
    },

    // Fees
    payFee: async (paymentData) => {
      return await request('/fees/pay', {
        method: 'POST',
        body: JSON.stringify(paymentData)
      });
    },

    // Assignments
    submitAssignment: async (id, submissionData) => {
      return await request(`/assignments/${id}/submit`, {
        method: 'POST',
        body: JSON.stringify(submissionData)
      });
    },

    // Notifications
    markNotificationRead: async (id) => {
      return await request(`/notifications/${id}/read`, {
        method: 'PATCH'
      });
    },

    markAllNotificationsRead: async () => {
      return await request('/notifications/mark-all-read', {
        method: 'POST'
      });
    },

    deleteNotification: async (id) => {
      return await request(`/notifications/${id}`, {
        method: 'DELETE'
      });
    }
  };
})();
