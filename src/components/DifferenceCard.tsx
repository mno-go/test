import type { Difference } from '../types';

interface DifferenceCardProps {
  difference: Difference;
  index: number;
}

const CATEGORY_LABELS: Record<Difference['category'], string> = {
  added: 'Added',
  removed: 'Removed',
  changed: 'Changed',
  contradiction: 'Contradiction',
  structural: 'Structural',
};

const CATEGORY_ICONS: Record<Difference['category'], string> = {
  added: '+',
  removed: '−',
  changed: '~',
  contradiction: '!',
  structural: '◇',
};

export function DifferenceCard({ difference, index }: DifferenceCardProps) {
  const { category, location, description, impact } = difference;

  return (
    <div className={`difference-card impact-${impact}`}>
      <div className="difference-header">
        <span className={`difference-category category-${category}`}>
          <span className="category-icon">{CATEGORY_ICONS[category]}</span>
          {CATEGORY_LABELS[category]}
        </span>
        <span className={`difference-impact impact-badge-${impact}`}>
          {impact.toUpperCase()}
        </span>
      </div>
      <div className="difference-location">
        <span className="location-label">Location:</span>
        <code className="location-value">{location}</code>
      </div>
      <div className="difference-description">
        {description}
      </div>
      <span className="difference-index">#{index + 1}</span>
    </div>
  );
}

