import MenuItemCard from './MenuItemCard.jsx'
import { useCart } from '../hooks/useCart.js'
import { useAuth } from '../hooks/useAuth.js'
import { useFavourites } from '../hooks/useFavourites.js'

function MenuList({ items }) {
    const { addToCart } = useCart()
    const { user } = useAuth()
    const { favourites, toggleFavourite } = useFavourites()

    if (items.length === 0) {
        return <p className="muted">No items on this menu yet.</p>
    }

    return (
        <div className="grid">
            {items.map((item) => (
                <MenuItemCard
                    key={item.id}
                    item={item}
                    onAdd={addToCart}
                    isFavourite={favourites.includes(item.id)}
                    onToggleFavourite={user ? toggleFavourite : null}
                />
            ))}
        </div>
    )
}

export default MenuList
