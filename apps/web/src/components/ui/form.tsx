import { useId, type ComponentProps } from 'react'
import {
  useController,
  type Control,
  type FieldValues,
  type Path,
  type PathValue
} from 'react-hook-form'
import { Field, FieldError, FieldLabel } from './field'
import { Input } from './input'

type FormProps<T extends FieldValues = FieldValues> = {
  control: Control<T>
  name: Path<T>
  defaultValue?: PathValue<T, Path<T>>
  label: string
} & ComponentProps<typeof Input>

export const Form = <T extends FieldValues>({
  control,
  name,
  defaultValue,
  label,
  ...props
}: FormProps<T>) => {
  const { fieldState } = useController({
    control,
    name,
    defaultValue
  })
  const errorMessage = fieldState.error?.message

  const inputId = useId()
  return (
    <Field data-invalid={!!errorMessage}>
      <FieldLabel htmlFor={inputId} data-invalid={!!errorMessage}>
        {label}
      </FieldLabel>
      <div className='gap-2'>
        <Input id={inputId} aria-invalid={!!errorMessage} {...props} />
        {errorMessage && <FieldError>{errorMessage}</FieldError>}
      </div>
    </Field>
  )
}
