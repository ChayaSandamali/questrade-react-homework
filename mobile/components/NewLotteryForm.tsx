import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from 'react-native';
import type { LotteryFormValues } from '../api/lottery';

export interface NewLotteryFormProps {
  values: LotteryFormValues;
  errors: Partial<Record<keyof LotteryFormValues, string>>;
  touched: Partial<Record<keyof LotteryFormValues, boolean>>;
  handleChange: (field: keyof LotteryFormValues, value: string) => void;
  handleBlur: (field: keyof LotteryFormValues) => void;
  handleSubmit: () => void;
  isSubmitting: boolean;
  isValid: boolean;
  dirty: boolean;
}

const NewLotteryForm = ({
  values,
  errors,
  touched,
  handleChange,
  handleBlur,
  handleSubmit,
  isSubmitting,
  isValid,
  dirty,
}: NewLotteryFormProps) => {
  const showNameError = touched.lotteryName && errors.lotteryName;
  const showPrizeError = touched.lotteryPrize && errors.lotteryPrize;
  const submitDisabled = !isValid || !dirty || isSubmitting;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
    >
      <View style={styles.form}>
        <View style={styles.field}>
          <Text style={styles.label}>Lottery name</Text>
          <TextInput
            style={[
              styles.input,
              showNameError && styles.inputError,
            ]}
            value={values.lotteryName}
            onChangeText={(text) => handleChange('lotteryName', text)}
            onBlur={() => handleBlur('lotteryName')}
            placeholder="Enter lottery name"
            placeholderTextColor="#999"
            autoCapitalize="words"
            editable={!isSubmitting}
          />
          {showNameError ? (
            <Text style={styles.errorText}>{errors.lotteryName}</Text>
          ) : null}
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Lottery prize</Text>
          <TextInput
            style={[
              styles.input,
              showPrizeError && styles.inputError,
            ]}
            value={values.lotteryPrize}
            onChangeText={(text) => handleChange('lotteryPrize', text)}
            onBlur={() => handleBlur('lotteryPrize')}
            placeholder="Enter lottery prize"
            placeholderTextColor="#999"
            autoCapitalize="words"
            editable={!isSubmitting}
          />
          {showPrizeError ? (
            <Text style={styles.errorText}>{errors.lotteryPrize}</Text>
          ) : null}
        </View>

        <Pressable
          style={({ pressed }) => [
            styles.submitButton,
            (submitDisabled || pressed) && styles.submitButtonDisabled,
          ]}
          onPress={handleSubmit}
          disabled={submitDisabled}
        >
          {isSubmitting ? (
            <View style={styles.submitContent}>
              <ActivityIndicator size="small" color="#fff" style={styles.spinner} />
              <Text style={styles.submitButtonText}>Adding…</Text>
            </View>
          ) : (
            <Text style={styles.submitButtonText}>ADD</Text>
          )}
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  form: {
    padding: 24,
    maxWidth: 400,
    width: '100%',
    alignSelf: 'center',
  },
  field: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    color: '#000',
    backgroundColor: '#fff',
  },
  inputError: {
    borderColor: '#d32f2f',
  },
  errorText: {
    fontSize: 12,
    color: '#d32f2f',
    marginTop: 4,
  },
  submitButton: {
    backgroundColor: '#0a7ea4',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinner: {
    marginRight: 8,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default NewLotteryForm;
