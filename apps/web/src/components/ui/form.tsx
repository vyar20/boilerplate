import { useId, type ComponentProps, type ReactNode } from 'react'
import {
  useController,
  type Control,
  type FieldValues,
  type Path
} from 'react-hook-form'
import { Field, FieldError, FieldLabel } from './field'
import { Input } from './input'
import { InputGroup, InputGroupAddon, InputGroupInput } from './input-group'

type FormProps<T extends FieldValues = FieldValues> = {
  control: Control<T>
  name: Path<T>
  label: string
  start?: ReactNode
  end?: ReactNode
} & ComponentProps<typeof Input>

export const Form = <T extends FieldValues>({
  control,
  name,
  label,
  start,
  end,
  ...props
}: FormProps<T>) => {
  const {
    fieldState,
    field: { value, ...fieldProps }
  } = useController({
    control,
    name
  })
  const errorMessage = fieldState.error?.message

  const inputId = useId()
  return (
    <Field data-invalid={!!errorMessage}>
      <FieldLabel htmlFor={inputId} data-invalid={!!errorMessage}>
        {label}
      </FieldLabel>
      <div className='gap-2'>
        {!start && !end ? (
          <Input
            id={inputId}
            aria-invalid={!!errorMessage}
            value={value ?? ''}
            {...props}
            {...fieldProps}
          />
        ) : (
          <InputGroup>
            <InputGroupInput
              id={inputId}
              aria-invalid={!!errorMessage}
              value={value ?? ''}
              {...props}
              {...fieldProps}
            />
            {start && <InputGroupAddon>{start}</InputGroupAddon>}
            {end && <InputGroupAddon align='inline-end'>{end}</InputGroupAddon>}
          </InputGroup>
        )}
        {errorMessage && <FieldError>{errorMessage}</FieldError>}
      </div>
    </Field>
  )
}
