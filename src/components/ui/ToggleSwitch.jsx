function ToggleSwitch({ checked, onChange, label }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-sm font-medium text-ink">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors motion-reduce:transition-none ${
          checked ? 'bg-ink' : 'bg-sunken'
        }`}
      >
        <span
            className={`inline-block h-5 w-5 rounded-full bg-white transition-transform motion-reduce:transition-none ${
            checked ? 'translate-x-[22px]' : 'translate-x-[2px]' 
          }`}
        />
      </button>
    </div>
  )
}

export default ToggleSwitch
