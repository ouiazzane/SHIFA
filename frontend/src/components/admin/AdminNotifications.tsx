// frontend/src/components/admin/AdminNotifications.tsx
import React, { useState, useEffect } from 'react';
import { 
  Bell, Mail, MessageSquare, CheckCircle, XCircle, 
  Clock, RefreshCw, Filter, Calendar, AlertCircle
} from 'lucide-react';
import { fetchNotifications, fetchNotificationStats } from '../../services/notificationService';
import type { Notification, NotificationStats } from '../../services/notificationService';

type FilterType = 'all' | 'email_confirmation' | 'email_rappel' | 'sms_rappel';
type StatusFilter = 'all' | 'envoyé' | 'échec' | 'en_attente';

const AdminNotifications: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [stats, setStats] = useState<NotificationStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [filterStatus, setFilterStatus] = useState<StatusFilter>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // ✅ Chargement initial avec cleanup
  useEffect(() => {
    let ignore = false;

    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [notificationsData, statsData] = await Promise.all([
          fetchNotifications(),
          fetchNotificationStats()
        ]);
        if (!ignore) {
          setNotifications(notificationsData);
          setStats(statsData);
        }
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : 'Erreur de chargement');
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      ignore = true;
    };
  }, []);

  // ✅ Fonction de rafraîchissement
  const handleRefresh = async () => {
    setLoading(true);
    setError(null);
    try {
      const [notificationsData, statsData] = await Promise.all([
        fetchNotifications(),
        fetchNotificationStats()
      ]);
      setNotifications(notificationsData);
      setStats(statsData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur de chargement');
    } finally {
      setLoading(false);
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'email_confirmation':
        return <Mail className="h-4 w-4 text-emerald-500" />;
      case 'email_rappel':
        return <Mail className="h-4 w-4 text-cyan-500" />;  // MODIFICATION: blue-500 → cyan-500
      case 'sms_rappel':
        return <MessageSquare className="h-4 w-4 text-purple-500" />;
      default:
        return <Bell className="h-4 w-4 text-gray-500" />;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'email_confirmation':
        return 'Email de confirmation';
      case 'email_rappel':
        return 'Email de rappel';
      case 'sms_rappel':
        return 'SMS de rappel';
      default:
        return type;
    }
  };

  const getStatusBadge = (statut: string) => {
    switch (statut) {
      case 'envoyé':
        return (
          <span className="flex items-center gap-1 text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded-full">
            <CheckCircle className="h-3 w-3" />
            Envoyé
          </span>
        );
      case 'échec':
        return (
          <span className="flex items-center gap-1 text-xs bg-red-50 text-red-600 px-2 py-1 rounded-full">
            <XCircle className="h-3 w-3" />
            Échec
          </span>
        );
      case 'en_attente':
        return (
          <span className="flex items-center gap-1 text-xs bg-amber-50 text-amber-600 px-2 py-1 rounded-full">
            <Clock className="h-3 w-3" />
            En attente
          </span>
        );
      default:
        return (
          <span className="text-xs text-gray-400">—</span>
        );
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Filtrer les notifications
  const filteredNotifications = notifications.filter(notif => {
    if (filterType !== 'all' && notif.type !== filterType) return false;
    if (filterStatus !== 'all' && notif.statut !== filterStatus) return false;
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      return (
        notif.message.toLowerCase().includes(term) ||
        notif.personne?.nom?.toLowerCase().includes(term) ||
        notif.personne?.prenom?.toLowerCase().includes(term) ||
        notif.personne?.email?.toLowerCase().includes(term)
      );
    }
    return true;
  });

  if (loading) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-64 bg-slate-100 rounded" />
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="h-24 bg-slate-100 rounded-xl" />
            ))}
          </div>
          <div className="h-96 bg-slate-100 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header - icône modifiée en cyan */}
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
          <Bell className="h-5 w-5 text-cyan-500" />  {/* MODIFICATION: blue-500 → cyan-500 */}
          Notifications automatiques
        </h1>
        <p className="text-sm text-slate-400 mt-0.5">
          Historique des emails et SMS envoyés automatiquement
        </p>
      </div>

      {/* Message d'erreur */}
      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600 flex items-center gap-2">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}

      {/* Statistiques - couleurs des cartes Email rappel modifiées en cyan */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          <div className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm">
            <p className="text-2xl font-bold text-slate-800">{stats.total}</p>
            <p className="text-xs text-slate-400">Total notifications</p>
          </div>
          <div className="bg-emerald-50 rounded-xl p-4">
            <p className="text-2xl font-bold text-emerald-700">{stats.emailConfirmation}</p>
            <p className="text-xs text-emerald-500">Emails confirmation</p>
          </div>
          <div className="bg-cyan-50 rounded-xl p-4">  {/* MODIFICATION: bg-blue-50 → bg-cyan-50 */}
            <p className="text-2xl font-bold text-cyan-700">{stats.emailRappel}</p>  {/* text-blue-700 → text-cyan-700 */}
            <p className="text-xs text-cyan-500">Emails rappel</p>  {/* text-blue-500 → text-cyan-500 */}
          </div>
          <div className="bg-purple-50 rounded-xl p-4">
            <p className="text-2xl font-bold text-purple-700">{stats.smsRappel}</p>
            <p className="text-xs text-purple-500">SMS rappel</p>
          </div>
          <div className="bg-amber-50 rounded-xl p-4">
            <p className="text-2xl font-bold text-amber-700">{stats.echecs}</p>
            <p className="text-xs text-amber-500">Échecs</p>
          </div>
        </div>
      )}

      {/* Filtres - boutons modifiés en cyan */}
      <div className="flex flex-wrap gap-4 mb-5">
        <div className="flex gap-2">
          <button
            onClick={() => setFilterType('all')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              filterType === 'all' ? 'bg-cyan-500 text-white' : 'bg-white border border-slate-200'  // MODIFICATION: bg-blue-500 → bg-cyan-500
            }`}
          >
            Tous
          </button>
          <button
            onClick={() => setFilterType('email_confirmation')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              filterType === 'email_confirmation' ? 'bg-emerald-500 text-white' : 'bg-white border border-slate-200'
            }`}
          >
            Confirmations
          </button>
          <button
            onClick={() => setFilterType('email_rappel')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              filterType === 'email_rappel' ? 'bg-cyan-500 text-white' : 'bg-white border border-slate-200'  // MODIFICATION: bg-blue-500 → bg-cyan-500
            }`}
          >
            Rappels email
          </button>
          <button
            onClick={() => setFilterType('sms_rappel')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
              filterType === 'sms_rappel' ? 'bg-purple-500 text-white' : 'bg-white border border-slate-200'
            }`}
          >
            Rappels SMS
          </button>
        </div>

        <div className="flex gap-2">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as StatusFilter)}
            className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-cyan-300"  // MODIFICATION: focus:border-blue-300 → focus:border-cyan-300
          >
            <option value="all">Tous statuts</option>
            <option value="envoyé"> Envoyé</option>
            <option value="échec"> Échec</option>
            <option value="en_attente"> En attente</option>
          </select>
        </div>

        <div className="flex-1 min-w-[200px]">
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 h-3 w-3 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Rechercher par patient ou message..."
              className="w-full text-sm border border-slate-200 rounded-lg px-4 py-1.5 pl-8 focus:outline-none focus:border-cyan-300"  // MODIFICATION: focus:border-blue-300 → focus:border-cyan-300
            />
          </div>
        </div>

        <button
          onClick={handleRefresh}
          className="p-1.5 text-slate-400 hover:text-cyan-500 transition rounded-lg hover:bg-cyan-50"  // MODIFICATION: hover:text-blue-500 hover:bg-blue-50 → hover:text-cyan-500 hover:bg-cyan-50
          title="Rafraîchir"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {/* Tableau des notifications */}
      {filteredNotifications.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-slate-100">
          <Bell className="h-12 w-12 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-400">Aucune notification trouvée</p>
          {(filterType !== 'all' || filterStatus !== 'all' || searchTerm) && (
            <button
              onClick={() => {
                setFilterType('all');
                setFilterStatus('all');
                setSearchTerm('');
              }}
              className="mt-3 text-xs text-cyan-500 hover:text-cyan-600"  // MODIFICATION: text-blue-500 hover:text-blue-600 → text-cyan-500 hover:text-cyan-600
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase">Type</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase">Message</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase">Destinataire</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase">Date d'envoi</th>
                  <th className="px-5 py-3 text-left text-xs font-semibold text-slate-400 uppercase">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredNotifications.map((notif) => (
                  <tr key={notif._id} className="hover:bg-cyan-50/30 transition">  {/* MODIFICATION: hover:bg-blue-50/30 → hover:bg-cyan-50/30 */}
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(notif.type)}
                        <span className="text-sm text-slate-700">{getTypeLabel(notif.type)}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <p className="text-sm text-slate-600 max-w-md truncate">
                        {notif.message.replace('[ECHEC] ', '')}
                      </p>
                    </td>
                    <td className="px-5 py-3">
                      <div>
                        <p className="text-sm font-medium text-slate-700">
                          {notif.personne?.prenom} {notif.personne?.nom}
                        </p>
                        <p className="text-xs text-slate-400">{notif.personne?.email}</p>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-slate-400" />
                        <span className="text-sm text-slate-500">{formatDate(notif.dateEnvoi)}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      {getStatusBadge(notif.statut)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Footer avec compteur */}
          <div className="px-5 py-3 border-t border-slate-100 bg-slate-50">
            <p className="text-xs text-slate-400">
              {filteredNotifications.length} notification{filteredNotifications.length !== 1 ? 's' : ''}
              {filterType !== 'all' && ` · Type: ${getTypeLabel(filterType)}`}
              {filterStatus !== 'all' && ` · Statut: ${filterStatus}`}
              {searchTerm && ` · Recherche: "${searchTerm}"`}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminNotifications;