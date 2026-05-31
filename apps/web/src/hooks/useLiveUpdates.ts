import { useEffect } from 'react';
import { io, type Socket } from 'socket.io-client';
import { api } from '../lib/api';
import { useAuthStore } from '../store/authStore';
import { useTripStore } from '../store/tripStore';

let socket: Socket | null = null;

export function useLiveUpdates(destination?: string, dates?: string) {
  const { token } = useAuthStore();
  const { updatesFeed, updatesLoading, setUpdatesFeed, setUpdatesLoading } = useTripStore();

  useEffect(() => {
    if (!destination || !token) {
      return;
    }

    let active = true;

    setUpdatesLoading(true);
    api
      .get('/updates', { params: { destination, dates } })
      .then((response) => {
        if (active) {
          setUpdatesFeed(response.data.data);
        }
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) {
          setUpdatesLoading(false);
        }
      });

    if (!socket) {
      socket = io(import.meta.env.VITE_SOCKET_URL ?? '/', {
        auth: { token },
      });
    }

    socket.emit('subscribe:updates', { destination, dates: dates ?? 'upcoming travel' });
    const handler = (feed: unknown) => {
      setUpdatesFeed(feed as any);
    };
    socket.on('updates:feed', handler);

    return () => {
      active = false;
      socket?.off('updates:feed', handler);
    };
  }, [dates, destination, setUpdatesFeed, setUpdatesLoading, token]);

  return { updatesFeed, updatesLoading };
}
