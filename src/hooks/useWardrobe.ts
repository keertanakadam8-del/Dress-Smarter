import { useState, useEffect } from 'react';
import { db, handleFirestoreError } from '../lib/firebase';
import { collection, query, where, onSnapshot, addDoc, deleteDoc, doc, serverTimestamp } from 'firebase/firestore';
import { WardrobeItem, OperationType } from '../types';

export function useWardrobe(userId: string) {
  const [items, setItems] = useState<WardrobeItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    const path = `users/${userId}/wardrobe`;
    const q = query(collection(db, path));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const itemsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as WardrobeItem[];
      setItems(itemsData);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });

    return () => unsubscribe();
  }, [userId]);

  const addItem = async (item: Omit<WardrobeItem, 'id' | 'userId' | 'createdAt'>) => {
    const path = `users/${userId}/wardrobe`;
    try {
      await addDoc(collection(db, path), {
        ...item,
        userId,
        createdAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    }
  };

  const removeItem = async (itemId: string) => {
    const path = `users/${userId}/wardrobe/${itemId}`;
    try {
      await deleteDoc(doc(db, path));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, path);
    }
  };

  const toggleFavorite = async (itemId: string, currentStatus: boolean) => {
    const path = `users/${userId}/wardrobe/${itemId}`;
    try {
      const { updateDoc, doc } = await import('firebase/firestore');
      await updateDoc(doc(db, path), {
        isFavorite: !currentStatus
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, path);
    }
  };

  return { items, loading, addItem, removeItem, toggleFavorite };
}
