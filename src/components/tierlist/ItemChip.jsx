function ItemChip({ name, readOnly = false }) {
  return (
    <span
      className={`inline-flex max-w-xs items-center break-words rounded-md border border-line bg-surface px-3 py-2 text-[15px] font-medium text-ink select-none ${
        readOnly ? 'cursor-default' : 'cursor-grab hover:border-ink/40 hover:shadow-sm'
      }`}
    >
      {name}
    </span>
  )
}

export default ItemChip
