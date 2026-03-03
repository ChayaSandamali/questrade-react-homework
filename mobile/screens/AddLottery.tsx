import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';
import { useToast } from '../context/ToastContext';
import { useNewLottery } from '../hooks/useNewLottery';
import NewLotteryForm from '../components/NewLotteryForm';

type Props = NativeStackScreenProps<RootStackParamList, 'AddLottery'>;

const SUCCESS_MESSAGE = 'New lottery added successfully!';

const AddLotteryScreen = ({ navigation }: Props) => {
  const { showToast } = useToast();
  const newLottery = useNewLottery({
    onSuccess: () => {
      showToast(SUCCESS_MESSAGE);
      navigation.goBack();
    },
  });

  return (
    <NewLotteryForm
      values={newLottery.values}
      errors={newLottery.errors}
      touched={newLottery.touched}
      handleChange={newLottery.handleChange}
      handleBlur={newLottery.handleBlur}
      handleSubmit={newLottery.handleSubmit}
      isSubmitting={newLottery.isSubmitting}
      isValid={newLottery.isValid}
      dirty={newLottery.dirty}
    />
  );
};

export default AddLotteryScreen;
