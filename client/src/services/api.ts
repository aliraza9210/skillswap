import api from '../lib/axios';

export const authService = {
  register: (data: any) => api.post('/auth/register', data).then((r) => r.data),
  login: (data: any) => api.post('/auth/login', data).then((r) => r.data),
  logout: () => api.post('/auth/logout').then((r) => r.data),
  getMe: () => api.get('/users/me').then((r) => r.data),
  forgotPassword: (email: string) => api.post('/auth/forgot-password', { email }).then((r) => r.data),
  resetPassword: (data: any) => api.post('/auth/reset-password', data).then((r) => r.data),
  verifyEmail: (token: string) => api.get(`/auth/verify-email/${token}`).then((r) => r.data),
};

export const userService = {
  getMe: () => api.get('/users/me').then((r) => r.data),
  updateMe: (data: any) => api.patch('/users/me', data).then((r) => r.data),
  uploadAvatar: (formData: FormData) =>
    api.patch('/users/me/avatar', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data),
  updateSkills: (data: { skillsTeach: string[]; skillsLearn: string[] }) =>
    api.patch('/users/me/skills', data).then((r) => r.data),
  updateAvailability: (data: any) => api.patch('/users/me/availability', data).then((r) => r.data),
  getUserById: (id: string) => api.get(`/users/${id}`).then((r) => r.data),
  discoverUsers: (params?: any) => api.get('/users/discover', { params }).then((r) => r.data),
};

export const skillService = {
  getSkills: (params?: any) => api.get('/skills', { params }).then((r) => r.data),
  getCategories: () => api.get('/skills/categories').then((r) => r.data),
  searchSkills: (q: string) => api.get('/skills/search', { params: { q } }).then((r) => r.data),
  createSkill: (data: any) => api.post('/skills', data).then((r) => r.data),
  updateSkill: (id: string, data: any) => api.patch(`/skills/${id}`, data).then((r) => r.data),
  deleteSkill: (id: string) => api.delete(`/skills/${id}`).then((r) => r.data),
  createCategory: (data: any) => api.post('/skills/categories', data).then((r) => r.data),
  updateCategory: (id: string, data: any) => api.patch(`/skills/categories/${id}`, data).then((r) => r.data),
};

export const matchService = {
  getMatches: (params?: any) => api.get('/matches', { params }).then((r) => r.data),
  getMatchWithUser: (userId: string) => api.get(`/matches/${userId}`).then((r) => r.data),
};

export const proposalService = {
  createProposal: (data: any) => api.post('/proposals', data).then((r) => r.data),
  getProposals: (params?: any) => api.get('/proposals', { params }).then((r) => r.data),
  getProposal: (id: string) => api.get(`/proposals/${id}`).then((r) => r.data),
  acceptProposal: (id: string) => api.patch(`/proposals/${id}/accept`).then((r) => r.data),
  rejectProposal: (id: string) => api.patch(`/proposals/${id}/reject`).then((r) => r.data),
  cancelProposal: (id: string) => api.patch(`/proposals/${id}/cancel`).then((r) => r.data),
};

export const agreementService = {
  createAgreement: (data: any) => api.post('/agreements', data).then((r) => r.data),
  getAgreements: (params?: any) => api.get('/agreements', { params }).then((r) => r.data),
  getAgreement: (id: string) => api.get(`/agreements/${id}`).then((r) => r.data),
  acceptAgreement: (id: string) => api.patch(`/agreements/${id}/accept`).then((r) => r.data),
  completeAgreement: (id: string) => api.patch(`/agreements/${id}/complete`).then((r) => r.data),
  cancelAgreement: (id: string, reason: string) => api.patch(`/agreements/${id}/cancel`, { reason }).then((r) => r.data),
};

export const sessionService = {
  createSession: (data: any) => api.post('/sessions', data).then((r) => r.data),
  getSessions: (params?: any) => api.get('/sessions', { params }).then((r) => r.data),
  getSession: (id: string) => api.get(`/sessions/${id}`).then((r) => r.data),
  updateSession: (id: string, data: any) => api.patch(`/sessions/${id}`, data).then((r) => r.data),
  completeSession: (id: string) => api.patch(`/sessions/${id}/complete`).then((r) => r.data),
  cancelSession: (id: string, reason?: string) => api.patch(`/sessions/${id}/cancel`, { reason }).then((r) => r.data),
};

export const lectureService = {
  uploadLecture: (formData: FormData, onProgress?: (pct: number) => void) =>
    api.post('/lectures', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      onUploadProgress: (evt) => {
        if (evt.total && onProgress) onProgress(Math.round((evt.loaded * 100) / evt.total));
      },
    }).then((r) => r.data),
  getLectures: (agreementId: string) => api.get('/lectures', { params: { agreementId } }).then((r) => r.data),
  getLecture: (id: string) => api.get(`/lectures/${id}`).then((r) => r.data),
  updateProgress: (id: string, data: { watchedPercent: number; lastPosition: number; completed: boolean }) =>
    api.patch(`/lectures/${id}/progress`, data).then((r) => r.data),
  deleteLecture: (id: string) => api.delete(`/lectures/${id}`).then((r) => r.data),
};

export const resourceService = {
  uploadResource: (formData: FormData) =>
    api.post('/resources', formData, { headers: { 'Content-Type': 'multipart/form-data' } }).then((r) => r.data),
  getResources: (agreementId: string) => api.get('/resources', { params: { agreementId } }).then((r) => r.data),
  deleteResource: (id: string) => api.delete(`/resources/${id}`).then((r) => r.data),
};

export const lessonService = {
  createLesson: (data: any) => api.post('/lessons', data).then((r) => r.data),
  getLessons: (agreementId: string) => api.get('/lessons', { params: { agreementId } }).then((r) => r.data),
  updateLesson: (id: string, data: any) => api.patch(`/lessons/${id}`, data).then((r) => r.data),
  deleteLesson: (id: string) => api.delete(`/lessons/${id}`).then((r) => r.data),
};

export const messageService = {
  getConversations: () => api.get('/messages/conversations').then((r) => r.data),
  getOrCreateConversation: (recipientId: string, agreementId?: string) =>
    api.post('/messages/conversations', { recipientId, agreementId }).then((r) => r.data),
  getMessages: (conversationId: string, page?: number) =>
    api.get(`/messages/conversations/${conversationId}/messages`, { params: { page } }).then((r) => r.data),
  sendMessage: (conversationId: string, data: { content: string; type?: string; attachments?: any[] }) =>
    api.post(`/messages/conversations/${conversationId}/messages`, data).then((r) => r.data),
};

export const notificationService = {
  getNotifications: (params?: any) => api.get('/notifications', { params }).then((r) => r.data),
  markRead: (id: string) => api.patch(`/notifications/${id}/read`).then((r) => r.data),
  markAllRead: () => api.patch('/notifications/read-all').then((r) => r.data),
};

export const reviewService = {
  createReview: (data: any) => api.post('/reviews', data).then((r) => r.data),
  getUserReviews: (userId: string) => api.get(`/reviews/user/${userId}`).then((r) => r.data),
};

export const reportService = {
  createReport: (data: any) => api.post('/reports', data).then((r) => r.data),
};

export const meetingService = {
  createMeeting: (data: { sessionId: string; provider: string; manualUrl?: string }) =>
    api.post('/meetings/create', data).then((r) => r.data),
  getProviders: () => api.get('/meetings/providers').then((r) => r.data),
  getWhatsAppShare: (sessionId: string) => api.get(`/meetings/whatsapp/${sessionId}`).then((r) => r.data),
};

export const adminService = {
  getStats: () => api.get('/admin/stats').then((r) => r.data),
  getUsers: (params?: any) => api.get('/admin/users', { params }).then((r) => r.data),
  suspendUser: (id: string, reason: string) => api.patch(`/admin/users/${id}/suspend`, { reason }).then((r) => r.data),
  unsuspendUser: (id: string) => api.patch(`/admin/users/${id}/unsuspend`).then((r) => r.data),
  verifyUser: (id: string) => api.patch(`/admin/users/${id}/verify`).then((r) => r.data),
  deleteUser: (id: string) => api.delete(`/admin/users/${id}`).then((r) => r.data),
  getReports: (params?: any) => api.get('/admin/reports', { params }).then((r) => r.data),
  resolveReport: (id: string, data: { status: string; resolution?: string }) =>
    api.patch(`/admin/reports/${id}/resolve`, data).then((r) => r.data),
  getAnalytics: () => api.get('/admin/analytics').then((r) => r.data),
};
