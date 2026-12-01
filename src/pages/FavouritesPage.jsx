import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { useFavourites } from '../hooks/useFavourites.js'
import { subscribeToMenu } from '../services/vendors.js'
import MenuItemCard from '../components/MenuItemCard.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function FavouritesPage() {
    const { vendors, loading, error, reload } = useVendors()
    const { addToCart } = useCart()
    const { user } = useAuth()
    const { favourites, toggleFavourite } = useFavourites()

    const [menus, setMenus] = useState({})
    const [menuError, setMenuError] = useState(null)

    useEffect(() => {
        if (!vendors.length) return

        setMenus({})
        setMenuError(null)

        const unsubscribes = vendors.map((vendor) =>
            subscribeToMenu(
                vendor.id,
                (items) => {
                    setMenus((prev) => ({
                        ...prev,
                        [vendor.id]: items,
                    }))
                },
                (err) => setMenuError(err.message),
            ),
        )

        return () => unsubscribes.forEach((unsubscribe) => unsubscribe())
    }, [vendors])

    if (loading) {
        return <Loading />
    }

    if (error) {
        return <ErrorMessage message={error} onRetry={reload} />
    }

    if (!user) {
        return (
            <section>
                <h2 className="section-title">My Favourite Items</h2>
                <p className="muted">
                    Please <Link to="/login">log in</Link> to view your favourites.
                </p>
            </section>
        )
    }

    if (menuError) {
        return <ErrorMessage message={menuError} />
    }

    if (vendors.length > 0 && Object.keys(menus).length < vendors.length) {
        return <Loading />
    }

    const favouriteItems = Object.values(menus)
        .flat()
        .filter((item) => favourites.includes(item.id))

    if (favouriteItems.length === 0) {
        return (
            <section>
                <h2 className="section-title">My Favourite Items</h2>
                <p className="muted">
                    No favourite items yet. <Link to="/">Browse vendors</Link>
                </p>
            </section>
        )
    }

    return (
        <section>
            <h2 className="section-title">My Favourite Items</h2>

            <div className="grid">
                {favouriteItems.map((item) => (
                    <MenuItemCard
                        key={item.id}
                        item={item}
                        onAdd={addToCart}
                        isFavourite={favourites.includes(item.id)}
                        onToggleFavourite={toggleFavourite}
                    />
                ))}
            </div>
        </section>
    )
}

export default FavouritesPage
