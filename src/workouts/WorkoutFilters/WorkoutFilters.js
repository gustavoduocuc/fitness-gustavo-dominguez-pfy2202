import { SelectField } from '../../ui/SelectField/SelectField';

const allLabel = 'Todas';
const anyDurationLabel = 'Cualquiera';

export function WorkoutFilters(props) {
  const categoryOptions = [allLabel, ...props.categories];
  const durationOptions = [anyDurationLabel, ...props.durations.map(String)];

  function handleCategoryChange(event) {
    const value = event.target.value === allLabel ? '' : event.target.value;
    props.onCategoryChange(value);
  }

  function handleDurationChange(event) {
    const value = event.target.value === anyDurationLabel ? '' : event.target.value;
    props.onDurationChange(value);
  }

  return (
    <form className="grid gap-3 sm:grid-cols-2" onSubmit={(event) => event.preventDefault()}>
      <SelectField
        label="Categoría"
        name="category"
        options={categoryOptions}
        value={props.category || allLabel}
        onChange={handleCategoryChange}
      />
      <SelectField
        label="Duración"
        name="durationMinutes"
        options={durationOptions}
        value={props.durationMinutes || anyDurationLabel}
        onChange={handleDurationChange}
      />
    </form>
  );
}
