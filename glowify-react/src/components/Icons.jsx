const base = (size, extra = {}) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  ...extra,
})

export const CartIcon = ({ size = 22 }) => (
  <svg {...base(size)}>
    <circle cx="8" cy="21" r="1" />
    <circle cx="19" cy="21" r="1" />
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
  </svg>
)
export const HeartIcon = ({ size = 22 }) => (
  <svg {...base(size)}>
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
)
export const UserIcon = ({ size = 22 }) => (
  <svg {...base(size)}>
    <circle cx="12" cy="8" r="4" />
    <path d="M20 21a8 8 0 0 0-16 0" />
  </svg>
)
export const SearchIcon = ({ size = 16 }) => (
  <svg {...base(size)}>
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
)
export const MenuIcon = ({ size = 16 }) => (
  <svg {...base(size)}>
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
)
export const StarIcon = ({ size = 13 }) => (
  <svg {...base(size, { fill: 'currentColor', strokeWidth: 1 })}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
)
export const MinusIcon = ({ size = 14 }) => (
  <svg {...base(size, { strokeWidth: 2 })}>
    <path d="M5 12h14" />
  </svg>
)
export const PlusIcon = ({ size = 14 }) => (
  <svg {...base(size, { strokeWidth: 2 })}>
    <path d="M5 12h14M12 5v14" />
  </svg>
)
export const TrashIcon = ({ size = 14 }) => (
  <svg {...base(size)}>
    <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
)
export const BackIcon = ({ size = 16 }) => (
  <svg {...base(size, { strokeWidth: 2 })}>
    <path d="m15 18-6-6 6-6" />
  </svg>
)
export const ArrowIcon = ({ size = 14 }) => (
  <svg {...base(size, { strokeWidth: 2 })}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
)
export const LockIcon = ({ size = 16 }) => (
  <svg {...base(size)}>
    <rect width="18" height="11" x="3" y="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
)
export const TruckIcon = ({ size = 18 }) => (
  <svg {...base(size)}>
    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
    <circle cx="17" cy="18" r="2" />
    <circle cx="7" cy="18" r="2" />
  </svg>
)
export const CardIcon = ({ size = 22 }) => (
  <svg {...base(size)}>
    <rect width="20" height="14" x="2" y="5" rx="2" />
    <path d="M2 10h20" />
  </svg>
)
export const CashIcon = ({ size = 22 }) => (
  <svg {...base(size)}>
    <rect width="20" height="12" x="2" y="6" rx="2" />
    <circle cx="12" cy="12" r="2" />
    <path d="M6 12h.01M18 12h.01" />
  </svg>
)
export const CheckIcon = ({ size = 40 }) => (
  <svg {...base(size, { strokeWidth: 2 })}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
)
