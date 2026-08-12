import FavoriteRow from './FavoriteRow';

function FavoritesPanel({ favorites, onToggleFavorite }) {
  if (favorites.length === 0) {
    return (
      <div className="favoritesPanel">
        <div className="favoritesEmptyState">
          <p>You haven't pinned any pairs yet.</p>
          <p className="muted">Star a pair in Compare to track it here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="favoritesPanel">
      <div className="favoritesHeader">
        <span className="pinnedPairsLabel">PINNED PAIRS</span>
        <span className="favoriteCount">{favorites.length} FAVORITES</span>
      </div>
      <div className="favoritesList">
        {favorites.map((pair) => (
          <FavoriteRow
            key={`${pair.base}-${pair.target}`}
            pair={pair}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    </div>
  );
}

export default FavoritesPanel;