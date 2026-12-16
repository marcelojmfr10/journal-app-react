import { useEffect, useMemo, useState, type ChangeEvent } from "react";

// Por cada campo: función que lo valida y mensaje de error si no es válido
export type FormValidations<T> = {
  [K in keyof T]?: [(value: T[K]) => boolean, string];
};

// Por cada campo validado: `${campo}Valid` con el mensaje de error o null
type FormValidation<T, V> = {
  [K in keyof V & keyof T & string as `${K}Valid`]?: string | null;
};

export const useForm = <
  T extends object,
  V extends FormValidations<T> = Record<never, never>,
>(
  initialForm: T,
  formValidations: V = {} as V,
) => {
  const [formState, setFormState] = useState(initialForm);
  const [formValidation, setFormValidation] = useState<FormValidation<T, V>>({});

  useEffect(() => {
    createValidators();
  }, [formState]);

  useEffect(() => {
    setFormState(initialForm);
  }, [initialForm]);

  const isFormValid = useMemo(() => {
    return Object.values(formValidation).every((error) => error === null);
  }, [formValidation]);

  const onInputChange = ({
    target,
  }: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = target;
    setFormState({
      ...formState,
      [name]: value,
    });
  };

  const onResetForm = () => {
    setFormState(initialForm);
  };

  const createValidators = () => {
    const formCheckedValues: Record<string, string | null> = {};

    for (const formField of Object.keys(formValidations) as (keyof T &
      string)[]) {
      const validation = (formValidations as FormValidations<T>)[formField];
      if (!validation) continue;

      const [fn, errorMesage] = validation;
      formCheckedValues[`${formField}Valid`] = fn(formState[formField])
        ? null
        : errorMesage;
    }

    setFormValidation(formCheckedValues as FormValidation<T, V>);
  };

  return {
    ...formState,
    formState,
    onInputChange,
    onResetForm,
    ...formValidation,
    isFormValid,
  };
};
