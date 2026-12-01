import {
    doc,
    onSnapshot,
    setDoc,
    arrayUnion,
    arrayRemove,
} from 'firebase/firestore'

import { db } from '../firebase.js'

// Listen to a student's favourites in real time.
export function subscribeToFavourites(uid, onData, onError) {
    return onSnapshot(
        doc(db, 'favourites', uid),
        (snapshot) => {
            onData(snapshot.exists() ? snapshot.data().items ?? [] : [])
        },
        onError,
    )
}

// Add an item to the student's favourites.
export function addFavourite(uid, itemId) {
    return setDoc(
        doc(db, 'favourites', uid),
        { items: arrayUnion(itemId) },
        { merge: true },
    )
}

// Remove an item from the student's favourites.
export function removeFavourite(uid, itemId) {
    return setDoc(
        doc(db, 'favourites', uid),
        { items: arrayRemove(itemId) },
        { merge: true },
    )
}
