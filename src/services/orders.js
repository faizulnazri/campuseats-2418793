import {
    collection,
    doc,
    onSnapshot,
    query,
    where,
    serverTimestamp,
    writeBatch,
    updateDoc,
    deleteDoc,
} from 'firebase/firestore'

import { db } from '../firebase.js'

// One order per vendor in the cart, all in a single batch.
export async function placeOrders(user, cart, details) {
    const byVendor = new Map()

    for (const line of cart) {
        const lines = byVendor.get(line.item.vendorId) ?? []
        byVendor.set(line.item.vendorId, [...lines, line])
    }

    const batch = writeBatch(db)

    for (const [vendorId, lines] of byVendor) {
        const ref = doc(collection(db, 'orders')) // New document, auto ID

        batch.set(ref, {
            studentUid: user.uid,
            studentName: details.name,
            mahallah: details.mahallah,
            pickupTime: details.pickupTime,
            vendorId,
            vendorName: lines[0].item.vendorName,
            items: lines.map(({ item, qty }) => ({
                itemId: item.id,
                name: item.name,
                price: item.price,
                qty,
            })),
            total: lines.reduce(
                (sum, { item, qty }) => sum + item.price * qty,
                0,
            ),
            status: 'Received',
            createdAt: serverTimestamp(),
        })
    }

    await batch.commit()
}

export function subscribeToMyOrders(uid, onData, onError) {
    // Only retrieve orders belonging to this student.
    const q = query(
        collection(db, 'orders'),
        where('studentUid', '==', uid),
    )

    return onSnapshot(
        q,
        (snapshot) => {
            const orders = snapshot.docs.map((d) => ({
                id: d.id,
                ...d.data(),
            }))

            // Newest first; sorted here because where() + orderBy() on another field needs an index.
            orders.sort(
                (a, b) =>
                    (b.createdAt?.toMillis?.() ?? Date.now()) -
                    (a.createdAt?.toMillis?.() ?? Date.now()),
            )

            onData(orders)
        },
        onError,
    )
}

// Update: change ONE field. The other fields of the order stay as they are.
export function changePickupTime(orderId, pickupTime) {
    return updateDoc(doc(db, 'orders', orderId), { pickupTime })
}

// Mark an order as cancelled in Firestore.
export function cancelOrder(orderId) {
    return updateDoc(doc(db, 'orders', orderId), {
        status: 'Cancelled',
    })
}
