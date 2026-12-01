import { useEffect, useState } from 'react'
import { useAuth } from './useAuth.js'
import {
    subscribeToFavourites,
    addFavourite,
    removeFavourite,
} from '../services/favourites.js'

// Manage a student's favourites with real-time Firestore updates.
export function useFavourites() {
    const [favourites, setFavourites] = useState([])
    const [error, setError] = useState(null)
    const { user } = useAuth()

    useEffect(() => {
        if (!user) {
            setFavourites([])
            return
        }

        const unsubscribe = subscribeToFavourites(
            user.uid,
            setFavourites,
            (err) => setError(err.message),
        )

        return unsubscribe
    }, [user])

    async function toggleFavourite(itemId) {
        try {
            if (favourites.includes(itemId)) {
                await removeFavourite(user.uid, itemId)
            } else {
                await addFavourite(user.uid, itemId)
            }
        } catch (err) {
            setError(err.message)
        }
    }

    return {
        favourites,
        toggleFavourite,
        error,
    }
}
