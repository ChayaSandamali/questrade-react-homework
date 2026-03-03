import { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  Modal,
  Pressable,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { registerForLottery } from '../api/lottery';
import { addRegisteredLotteryIds } from '../storage/registeredLotteries';

const MIN_NAME_LENGTH = 2;

type RegisterModalProps = {
  visible: boolean;
  onClose: () => void;
  selectedLotteryIds: string[];
  onSuccess?: (registeredIds: string[]) => void;
};

const RegisterModal = ({
  visible,
  onClose,
  selectedLotteryIds,
  onSuccess,
}: RegisterModalProps) => {
  const [name, setName] = useState('');
  const [touched, setTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const nameError =
    touched && name.trim().length > 0 && name.trim().length < MIN_NAME_LENGTH
      ? `Name must be at least ${MIN_NAME_LENGTH} characters`
      : touched && !name.trim()
        ? 'Name is required'
        : '';
  const isValid = name.trim().length >= MIN_NAME_LENGTH;
  const submitDisabled = !isValid || isSubmitting || selectedLotteryIds.length === 0;

  const handleSubmit = useCallback(async () => {
    setTouched(true);
    if (!isValid || selectedLotteryIds.length === 0) return;
    setIsSubmitting(true);
    try {
      for (const id of selectedLotteryIds) {
        await registerForLottery(id, name.trim());
      }
      await addRegisteredLotteryIds(selectedLotteryIds);
      onSuccess?.(selectedLotteryIds);
      onClose();
      setName('');
      setTouched(false);
    } finally {
      setIsSubmitting(false);
    }
  }, [name, isValid, selectedLotteryIds, onSuccess, onClose]);

  const handleClose = useCallback(() => {
    if (!isSubmitting) {
      setName('');
      setTouched(false);
      onClose();
    }
  }, [isSubmitting, onClose]);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={handleClose}
    >
      <Pressable style={styles.backdrop} onPress={handleClose}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboardView}
        >
          <Pressable style={styles.modalBox} onPress={(e) => e.stopPropagation()}>
            <Text style={styles.title}>Register</Text>
            <Text style={styles.subtitle}>Register to lotteries</Text>

            <Text style={styles.label}>Enter your name</Text>
            <TextInput
              style={[styles.input, nameError ? styles.inputError : null]}
              value={name}
              onChangeText={setName}
              onBlur={() => setTouched(true)}
              placeholder="Enter your name"
              placeholderTextColor="#999"
              editable={!isSubmitting}
            />
            {nameError ? <Text style={styles.errorText}>{nameError}</Text> : null}

            <Pressable
              style={[styles.registerButton, submitDisabled && styles.registerButtonDisabled]}
              onPress={handleSubmit}
              disabled={submitDisabled}
            >
              {isSubmitting ? (
                <ActivityIndicator size="small" color="#fff" />
              ) : (
                <Text style={styles.registerButtonText}>Register</Text>
              )}
            </Pressable>
          </Pressable>
        </KeyboardAvoidingView>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  keyboardView: {
    width: '100%',
    maxWidth: 320,
  },
  modalBox: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    width: '100%',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#000',
    textAlign: 'center',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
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
    marginBottom: 4,
  },
  inputError: {
    borderColor: '#d32f2f',
  },
  errorText: {
    fontSize: 12,
    color: '#d32f2f',
    marginBottom: 12,
  },
  registerButton: {
    backgroundColor: '#0a7ea4',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  registerButtonDisabled: {
    opacity: 0.5,
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default RegisterModal;
