// frontend/src/services/notificationService.ts
import API from '../api/axios';

export interface Notification {
  _id: string;
  type: 'email_confirmation' | 'email_rappel' | 'sms_rappel';
  message: string;
  dateEnvoi: string;
  statut: 'envoyé' | 'échec' | 'en_attente';
  personne: {
    _id: string;
    nom: string;
    prenom: string;
    email: string;
    role: string;
  };
}

export interface NotificationStats {
  total: number;
  emailConfirmation: number;
  emailRappel: number;
  smsRappel: number;
  envoyes: number;
  echecs: number;
}

const getToken = (): string => localStorage.getItem('token') || '';
const authHeader = () => ({ Authorization: `Bearer ${getToken()}` });

/**
 * GET /api/notifications
 * Liste toutes les notifications (admin uniquement)
 */
export async function fetchNotifications(): Promise<Notification[]> {
  const response = await API.get('/notifications', { headers: authHeader() });
  return response.data;
}

/**
 * Calcule les statistiques des notifications
 */
export async function fetchNotificationStats(): Promise<NotificationStats> {
  const notifications = await fetchNotifications();
  
  return {
    total: notifications.length,
    emailConfirmation: notifications.filter(n => n.type === 'email_confirmation').length,
    emailRappel: notifications.filter(n => n.type === 'email_rappel').length,
    smsRappel: notifications.filter(n => n.type === 'sms_rappel').length,
    envoyes: notifications.filter(n => n.statut === 'envoyé').length,
    echecs: notifications.filter(n => n.statut === 'échec').length,
  };
}