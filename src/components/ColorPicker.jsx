const COLORS = { yellow: 'Gelb', green: 'Grün', blue: 'Blau', pink: 'Rosa' }

export default function ColorPicker({ value, onChange }) {
  return (
    <div className="colors" role="group" aria-label="Farbe">
      {Object.entries(COLORS).map(([color, label]) => (
        <button
          key={color}
          type="button"
          className={`swatch ${color}`}
          aria-label={label}
          aria-pressed={value === color}
          title={label}
          onClick={() => onChange(color)}
        />
      ))}
    </div>
  )
}
