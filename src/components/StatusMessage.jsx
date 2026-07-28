export function StatusMessage({ title, description, action }) {
  return (
    <div className="status" role="status">
      <h2 className="status__title">{title}</h2>
      {description && <p className="status__description">{description}</p>}
      {action}
    </div>
  )
}
