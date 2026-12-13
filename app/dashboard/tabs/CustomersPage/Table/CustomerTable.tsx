import { useId } from 'react';
import styles from './CustomerTable.module.css';

/* ------------------------------------------------------------------ */
/* Types                                                              */
/* ------------------------------------------------------------------ */

export type CustomerStatus = 'reviewer' | 'new' | 'not-contacted';
export type CustomerFilter = 'all' | CustomerStatus;

export interface Customer {
  id: string;
  name: string;
  /** Display string, e.g. "Oct 2023" */
  since: string;
  email: string;
  phone: string;
  /** Average rating 0–5. Omit when the customer has no reviews. */
  rating?: number;
  reviewCount: number;
  status: CustomerStatus;
  /** Display string, e.g. "2 hours ago" */
  lastActivity: string;
}

export interface CustomerTableProps {
  customers: Customer[];
  /** Total number of customers across all pages (after filtering/search) */
  totalCount: number;
  /** Current page, 1-based */
  page: number;
  pageSize: number;
  search: string;
  filter: CustomerFilter;
  onSearchChange: (value: string) => void;
  onFilterChange: (filter: CustomerFilter) => void;
  onPageChange: (page: number) => void;
  /** Called when the "…" button on a row is pressed */
  onRowAction?: (customer: Customer) => void;
  title?: string;
  sortLabel?: string;
  className?: string;
}

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

const AVATAR_COLORS = [
  '#6a45c9',
  '#2f5fd0',
  '#f26b55',
  '#4aa36a',
  '#12a595',
  '#d9822b',
  '#c2417a',
];

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  const first = parts[0][0] ?? '';
  const last = parts.length > 1 ? parts[parts.length - 1][0] : '';
  return (first + last).toUpperCase();
}

/** Builds [1, '…', 4, 5, 6, '…', 20] style page lists. */
function getPageItems(page: number, pageCount: number): Array<number | 'gap'> {
  const wanted = [1, page - 1, page, page + 1, pageCount]
    .filter((p) => p >= 1 && p <= pageCount)
    .filter((p, i, arr) => arr.indexOf(p) === i)
    .sort((a, b) => a - b);

  const items: Array<number | 'gap'> = [];
  wanted.forEach((p, i) => {
    if (i > 0) {
      const diff = p - wanted[i - 1];
      if (diff === 2) items.push(p - 1);
      else if (diff > 2) items.push('gap');
    }
    items.push(p);
  });
  return items;
}

const STATUS_LABEL: Record<CustomerStatus, string> = {
  reviewer: 'Reviewer',
  new: 'New',
  'not-contacted': 'Not Contacted',
};

const FILTER_OPTIONS: Array<{ value: CustomerFilter; label: string }> = [
  { value: 'all', label: 'All customers' },
  { value: 'reviewer', label: 'Reviewers' },
  { value: 'new', label: 'New' },
  { value: 'not-contacted', label: 'Not contacted' },
];

/* ------------------------------------------------------------------ */
/* Small presentational pieces                                        */
/* ------------------------------------------------------------------ */

function Stars({ rating }: { rating: number }) {
  const filled = Math.max(0, Math.min(5, Math.round(rating)));
  return (
    <span
      className={styles.stars}
      role="img"
      aria-label={`${rating.toFixed(1)} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} aria-hidden="true">
          {i <= filled ? '★' : '☆'}
        </span>
      ))}
    </span>
  );
}

function StatusBadge({ status }: { status: CustomerStatus }) {
  return (
    <span className={`${styles.badge} ${styles[`badge_${status.replace('-', '_')}`]}`}>
      {status !== 'not-contacted' && (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.badgeIcon}>
          <circle cx="12" cy="12" r="11" fill="currentColor" />
          <path
            d="M7 12.5l3.5 3.5L17 9"
            fill="none"
            stroke="#fff"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {STATUS_LABEL[status]}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                          */
/* ------------------------------------------------------------------ */

export default function CustomerTable({
  customers,
  totalCount,
  page,
  pageSize,
  search,
  filter,
  onSearchChange,
  onFilterChange,
  onPageChange,
  onRowAction,
  title = 'Customer List',
  sortLabel = 'Sorted by most recent',
  className,
}: CustomerTableProps) {
  const uid = useId();
  const searchId = `${uid}-search`;
  const filterId = `${uid}-filter`;

  const pageCount = Math.max(1, Math.ceil(totalCount / pageSize));
  const currentPage = Math.min(Math.max(1, page), pageCount);
  const rangeStart = totalCount === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const rangeEnd = Math.min(currentPage * pageSize, totalCount);
  const pageItems = getPageItems(currentPage, pageCount);

  return (
    <section className={`${styles.root} ${className ?? ''}`} aria-labelledby={`${uid}-title`}>
      <div className={styles.card}>
        {/* ---------- Toolbar ---------- */}
        <div className={styles.toolbar}>
          <div className={styles.heading}>
            <h2 id={`${uid}-title`} className={styles.title}>
              {title}
            </h2>
            <p className={styles.subtitle}>
              {totalCount.toLocaleString()} customers • {sortLabel}
            </p>
          </div>

          <div className={styles.controls}>
            <div className={styles.search}>
              <label htmlFor={searchId} className={styles.srOnly}>
                Search customers
              </label>
              <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.fieldIcon}>
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
              <input
                id={searchId}
                type="search"
                className={styles.input}
                placeholder="Search by name, email, or phone..."
                value={search}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>

            <div className={styles.filter}>
              <label htmlFor={filterId} className={styles.srOnly}>
                Filter customers
              </label>
              <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.fieldIcon}>
                <path d="M3 4h18l-7 8.5V20l-4-2v-5.5z" />
              </svg>
              <select
                id={filterId}
                className={styles.select}
                value={filter}
                onChange={(e) => onFilterChange(e.target.value as CustomerFilter)}
              >
                {FILTER_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    Filter: {o.label}
                  </option>
                ))}
              </select>
              <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.chevron}>
                <path d="M6 9l6 6 6-6" />
              </svg>
            </div>
          </div>
        </div>

        {/* ---------- Table ---------- */}
        <div role="table" aria-label={title} className={styles.table}>
          <div role="row" className={`${styles.row} ${styles.headerRow}`}>
            <div role="columnheader" className={styles.cCustomer}>Customer</div>
            <div role="columnheader" className={styles.cContact}>Contact</div>
            <div role="columnheader" className={styles.cReview}>Review</div>
            <div role="columnheader" className={styles.cStatus}>Status</div>
            <div role="columnheader" className={styles.cActivity}>Last activity</div>
            <div role="columnheader" className={`${styles.cMenu} ${styles.srOnly}`}>Actions</div>
          </div>

          {customers.length === 0 ? (
            <div className={styles.empty}>No customers match your search.</div>
          ) : (
            customers.map((c) => (
              <div role="row" className={styles.row} key={c.id}>
                <div role="cell" className={`${styles.cCustomer} ${styles.customer}`}>
                  <span
                    className={styles.avatar}
                    style={{ background: AVATAR_COLORS[hashString(c.id + c.name) % AVATAR_COLORS.length] }}
                    aria-hidden="true"
                  >
                    {getInitials(c.name)}
                  </span>
                  <span className={styles.customerText}>
                    <span className={styles.name}>{c.name}</span>
                    <span className={styles.since}>Customer since {c.since}</span>
                  </span>
                </div>

                <div role="cell" className={`${styles.cContact} ${styles.contact}`}>
                  <a href={`mailto:${c.email}`} className={styles.email}>
                    {c.email}
                  </a>
                  <a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`} className={styles.phone}>
                    {c.phone}
                  </a>
                </div>

                <div role="cell" data-label="Review" className={`${styles.cReview} ${styles.cell}`}>
                  {c.rating !== undefined && c.reviewCount > 0 ? (
                    <>
                      <Stars rating={c.rating} />
                      <span className={styles.reviewText}>
                        {c.rating.toFixed(1)} • {c.reviewCount} {c.reviewCount === 1 ? 'review' : 'reviews'}
                      </span>
                    </>
                  ) : (
                    <span className={styles.reviewText}>No reviews yet</span>
                  )}
                </div>

                <div role="cell" data-label="Status" className={`${styles.cStatus} ${styles.cell}`}>
                  <StatusBadge status={c.status} />
                </div>

                <div role="cell" data-label="Last activity" className={`${styles.cActivity} ${styles.cell} ${styles.activity}`}>
                  {c.lastActivity}
                </div>

                <div role="cell" className={styles.cMenu}>
                  <button
                    type="button"
                    className={styles.menuBtn}
                    aria-label={`Actions for ${c.name}`}
                    onClick={() => onRowAction?.(c)}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="5" cy="12" r="1.8" />
                      <circle cx="12" cy="12" r="1.8" />
                      <circle cx="19" cy="12" r="1.8" />
                    </svg>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* ---------- Footer / pagination ---------- */}
        <div className={styles.footer}>
          <p className={styles.showing}>
            Showing {rangeStart.toLocaleString()}–{rangeEnd.toLocaleString()} of{' '}
            {totalCount.toLocaleString()} customers
          </p>

          <nav className={styles.pager} aria-label="Pagination">
            <button
              type="button"
              className={styles.pageBtn}
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage <= 1}
              aria-label="Previous page"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 12H4M10 6l-6 6 6 6" />
              </svg>
            </button>

            <span className={styles.pageNumbers}>
              {pageItems.map((item, i) =>
                item === 'gap' ? (
                  <span key={`gap-${i}`} className={styles.gap} aria-hidden="true">
                    …
                  </span>
                ) : (
                  <button
                    key={item}
                    type="button"
                    className={`${styles.pageBtn} ${item === currentPage ? styles.pageBtnActive : ''}`}
                    onClick={() => onPageChange(item)}
                    aria-label={`Page ${item}`}
                    aria-current={item === currentPage ? 'page' : undefined}
                  >
                    {item}
                  </button>
                )
              )}
            </span>

            <span className={styles.pageSummary} aria-hidden="true">
              Page {currentPage} of {pageCount}
            </span>

            <button
              type="button"
              className={styles.pageBtn}
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= pageCount}
              aria-label="Next page"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 12h16M14 6l6 6-6 6" />
              </svg>
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
}
