import { useState, useCallback } from 'react';
import { saveLottery, type LotteryFormValues } from '../api/lottery';

const MIN_LENGTH = 4;

const validateName = (name: string): string => {
  const trimmed = name.trim();
  if (!trimmed) return 'Lottery name is required';
  if (trimmed.length < MIN_LENGTH)
    return `Name must be at least ${MIN_LENGTH} characters`;
  return '';
};

const validatePrize = (prize: string): string => {
  const trimmed = prize.trim();
  if (!trimmed) return 'Lottery prize is required';
  if (trimmed.length < MIN_LENGTH)
    return `Prize must be at least ${MIN_LENGTH} characters`;
  return '';
};

const validate = (
  values: LotteryFormValues,
): Partial<Record<keyof LotteryFormValues, string>> => ({
  lotteryName: validateName(values.lotteryName),
  lotteryPrize: validatePrize(values.lotteryPrize),
});

export interface UseNewLotteryOptions {
  onSuccess?: () => void;
}

export const useNewLottery = (options: UseNewLotteryOptions = {}) => {
  const [values, setValues] = useState<LotteryFormValues>({
    lotteryName: '',
    lotteryPrize: '',
  });
  const [touched, setTouched] = useState<Partial<Record<keyof LotteryFormValues, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const errors = validate(values);
  const isValid = !errors.lotteryName && !errors.lotteryPrize;
  const dirty =
    values.lotteryName.trim() !== '' || values.lotteryPrize.trim() !== '';

  const handleChange = useCallback((field: keyof LotteryFormValues, text: string) => {
    setValues((prev) => ({ ...prev, [field]: text }));
  }, []);

  const handleBlur = useCallback((field: keyof LotteryFormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  }, []);

  const handleSubmit = useCallback(async () => {
    setTouched({ lotteryName: true, lotteryPrize: true });
    const nextErrors = validate(values);
    if (nextErrors.lotteryName || nextErrors.lotteryPrize) return;

    setIsSubmitting(true);
    try {
      await saveLottery(values);
      options.onSuccess?.();
    } finally {
      setIsSubmitting(false);
    }
  }, [values, options]);

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    isSubmitting,
    isValid,
    dirty,
  };
};
