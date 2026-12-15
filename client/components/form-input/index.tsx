'use client';

import {
  ChangeEvent,
  ComponentProps,
  ReactNode,
  Ref,
  RefCallback,
  RefObject,
  useCallback,
  useMemo,
  useRef,
  useState,
} from 'react';

import { cn } from 'cn';
import { Control, FieldValues } from 'react-hook-form';

import { useSpeechToText } from '@/client/lib/hooks/use-speech-to-text';
import { parseIdNumber } from '@/client/lib/parse-id-number';
import { Field, FieldDescription, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

import InputButtonIcon from './input-button-icon';

interface FormInputProps<T extends FieldValues> extends Omit<ComponentProps<'input'>, 'id'> {
  id: string;
  format?: 'currency' | 'none';
  label: string;
  required?: boolean;
  error?: string;
  trailingAction?: ReactNode;
  description?: string;
  containerClassName?: string;
  control: Control<T>;
}

function mergeRefs<T>(...refs: Array<Ref<T> | undefined>): RefCallback<T> {
  return (node) => {
    refs.forEach((ref) => {
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        (ref as RefObject<T | null>).current = node;
      }
    });
  };
}

const FormInput = <T extends FieldValues>({
  id,
  format = 'none',
  label,
  required = false,
  error,
  trailingAction,
  description,
  containerClassName,
  type,
  ref: formRef,
  onChange: formOnChange,
  control,
  ...inputProps
}: Readonly<FormInputProps<T>>) => {
  const internalRef = useRef<HTMLInputElement | null>(null);
  const [secure, setSecure] = useState(type === 'password');

  const onClickInputAction = (value: Any) => {
    if (type === 'password') {
      return setSecure((prev) => !prev);
    }

    if (!value) {
      return toggleListening();
    }

    if (internalRef.current) {
      internalRef.current.value = '';
      formOnChange?.({
        target: internalRef.current,
        type: 'change',
      } as ChangeEvent<HTMLInputElement>);
    }
  };

  const handleTranscript = useCallback(
    (transcript: string) => {
      if (!internalRef.current) return;

      let value = transcript;

      if (format === 'currency') {
        const amount = parseIdNumber(transcript);
        if (amount === null) return;

        value = String(amount);
      }

      internalRef.current.value = value;

      formOnChange?.({
        target: internalRef.current,
        type: 'change',
      } as ChangeEvent<HTMLInputElement>);
    },
    [format],
  );

  const {
    isListening,
    error: errorRecognition,
    toggleListening,
  } = useSpeechToText({
    lang: 'id-ID',
    autoStopSilenceMs: 2000,
    onTranscript: handleTranscript,
  });

  const mergedRef = useMemo(() => mergeRefs(internalRef, formRef), [formRef]);

  return (
    <Field className={cn('gap-1.5', containerClassName)}>
      <FieldLabel htmlFor={id} className="body-lg-mid text-text-black-default gap-0">
        {label}
        {required && <span className="text-text-error-default">*</span>}
      </FieldLabel>

      <div className="relative">
        <Input
          id={id}
          ref={mergedRef}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={cn(
            'h-13.5 pr-11 rounded-[12px] border-border-gray-soft',
            'placeholder:text-text-gray-default placeholder:body-lg-reg',
            'body-lg-smbold text-text-black-500',
            'focus-visible:ring-1 focus-visible:ring-2 focus-visible:border-border-form-default focus-visible:ring-border-form-focus',
            error && 'border-border-error-default focus-visible:ring-border-error-soft',
          )}
          type={!secure ? 'text' : type}
          onChange={(event) => {
            formOnChange?.(event);
          }}
          {...inputProps}
        />

        <div className="absolute inset-y-0 right-3 flex items-center">
          {trailingAction ||
            (type !== 'email' && (
              <InputButtonIcon
                isPassword={type === 'password'}
                secure={secure}
                onClick={onClickInputAction}
                control={control}
                name={inputProps.name!}
              />
            ))}
        </div>
      </div>

      {(isListening || errorRecognition || description || error) && (
        <FieldDescription
          className={cn(
            'body-md-reg',
            (function () {
              if (errorRecognition || error) {
                return 'text-text-error-default';
              }
              if (isListening) {
                return 'text-theme-txt-default';
              }
              return 'text-text-black-200';
            })(),
          )}
        >
          {isListening ? 'Mendengarkan... Silakan berbicara.' : error || errorRecognition || description}
        </FieldDescription>
      )}
    </Field>
  );
};

export default FormInput;
