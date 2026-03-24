interface AvatarProps {
  initials: string;
  color: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Avatar({ initials, color, size = 'md', className = '' }: AvatarProps) {
  const sizeClasses = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-8 h-8 text-sm',
    lg: 'w-10 h-10 text-base',
  };

  return (
    <div
      className={`${sizeClasses[size]} rounded-full flex items-center justify-center text-white ${className}`}
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  );
}

interface AvatarGroupProps {
  users: Array<{ initials: string; color: string; name: string }>;
  max?: number;
}

export function AvatarGroup({ users, max = 3 }: AvatarGroupProps) {
  const displayUsers = users.slice(0, max);
  const remaining = users.length - max;

  return (
    <div className="flex -space-x-2">
      {displayUsers.map((user, index) => (
        <div key={index} className="relative" title={user.name}>
          <Avatar initials={user.initials} color={user.color} size="sm" className="border-2 border-white" />
        </div>
      ))}
      {remaining > 0 && (
        <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-xs text-gray-700 border-2 border-white">
          +{remaining}
        </div>
      )}
    </div>
  );
}
