import { StyleSheet, View } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import CustomButton from '../buttons/CustomButton';
import CustomDialog from '../dialogs/CustomDialog';
import { useTypedTranslation } from '../../app/localization/useTypedTranslation';
import Spacer from '../common/Spacer';
import useGlobalStyles from '../../app/theme/useGlobalStyles';

interface DateTimePickerIOSUIProps {
  selectedDate?: Date;
  mode: 'datetime' | 'time' | 'date';
  minimumDate?: Date;
  onClickConfirm?: (date?: Date) => void;
  onClickCancel?: () => void;
}

const DateTimePickerIOSUI = ({
  selectedDate,
  mode,
  minimumDate,
  onClickConfirm,
  onClickCancel,
}: DateTimePickerIOSUIProps) => {
  const { t } = useTypedTranslation();
  const globalStyles = useGlobalStyles();

  const [date, setDate] = useState<Date>(selectedDate ?? new Date());

  return (
    <CustomDialog onClose={() => {}} isVisible>
      <DateTimePicker
        testID="dateTimePicker"
        value={date}
        mode={mode}
        display={
          mode === 'date' ? 'inline' : mode === 'time' ? 'spinner' : 'inline'
        }
        onChange={(_, dateParam) => {
          setDate(dateParam ?? new Date());
        }}
        minimumDate={minimumDate}
      />
      <Spacer height={10} />
      <View style={[styles.buttonRow]}>
        <CustomButton
          title={t('common.cancel')}
          type="outline"
          buttonStyle={[styles.buttons, globalStyles.fullFlex]}
          onPress={() => onClickCancel?.()}
        />
        <Spacer width={10} />
        <CustomButton
          title={t('common.confirm')}
          buttonStyle={[styles.buttons, globalStyles.fullFlex]}
          onPress={() => onClickConfirm?.(date)}
        />
      </View>
    </CustomDialog>
  );
};

const styles = StyleSheet.create({
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttons: {
    height: 40,
    paddingVertical: 0,
  },
});

export default DateTimePickerIOSUI;
