import { Go } from './ui';
import { cover } from './covers';
/** For an address that points at something deleted or never saved here. */
export function NotFound({ what, back, to }: { what: string; back: string; to: string }) {
  return (
    <section className="card"><div className="empty">
      <img src={cover('studio')} alt="" style={{ width: 280, maxWidth: '100%', height: 170, objectFit: 'cover', borderRadius: 12 }} />
      <h1 className="empty-title">This {what} is not here</h1>
      <p className="body-muted" style={{ marginBottom: 18 }}>It may have been deleted, or it was made in another browser.</p>
      <Go className="b btn-primary" to={to}>{back}</Go>
    </div></section>
  );
}
