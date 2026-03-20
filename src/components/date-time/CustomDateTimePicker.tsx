import { useEffect, useState } from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { DateTimeUtils } from '../../utils/DateTimeUtils';
import CalendarIcon from '../../../assets/icons/Calendar.svg';
import TimeIcon from '../../../assets/icons/Time.svg';
import DateTimePickerIOSUI from './DateTimePickerIOSUI';
import DateTimePicker from '@react-native-community/datetimepicker';
import useGlobalStyles from '../../app/theme/useGlobalStyles';
import { useAppTheme } from '../../app/theme/ThemeContext';

interface CustomDateTimePickerProps {
  initialValue?: string;
  disabled?: boolean;
  mode?: 'date' | 'datetime' | 'time';
  formatUnitValue?: string;
  minimumDate?: Date;
  onDateChange?: (date: string) => void;
}

const CustomDateTimePicker = ({
  initialValue,
  disabled = false,
  mode = 'date',
  formatUnitValue,
  minimumDate,
  onDateChange,
}: CustomDateTimePickerProps) => {
  const [showPicker, setShowPicker] = useState(false);
  const [isTimePicker, setIsTimePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const globalStyles = useGlobalStyles();
  const { colors } = useAppTheme();

  useEffect(() => {
    if (initialValue) {
      let parsedDate: Date | null;
      if (formatUnitValue) {
        parsedDate = DateTimeUtils.parseDateStringWithFormat(
          initialValue,
          formatUnitValue,
        );
      } else {
        parsedDate = DateTimeUtils.parseDateStringForAnyFormat(initialValue);
      }

      console.log('parsed Date::: ', parsedDate);

      if (parsedDate !== null) {
        setSelectedDate(parsedDate);
      } else {
        setSelectedDate(
          DateTimeUtils.parseDateStringForAnyFormat(initialValue) ?? undefined,
        );
      }
    } else {
      setSelectedDate(undefined);
    }
  }, [initialValue]);

  const handleConfirm = (date?: Date) => {
    // handle selected date on iOS only
    if (Platform.OS === 'ios' && date) {
      setShowPicker(false);
      const formattedDate = DateTimeUtils.formatDate(date, getFormat(mode));
      onDateChange?.(formattedDate);
      setSelectedDate(date);
      return;
    }

    // handle selected date on Android only
    if (Platform.OS === 'android') {
      if (mode === 'datetime' && !isTimePicker) {
        if (date) {
          setSelectedDate(date);
        }
        // If in 'datetime' mode and it's time to show the time picker
        setIsTimePicker(true);
        return;
      }

      setShowPicker(false); // Close the picker after date or time selection

      if (mode === 'datetime' && date) {
        // It means date is already picked and now we have time value
        setIsTimePicker(false);

        setSelectedDate(prevDate => {
          // include time value to exisitng date
          const updatedDate = new Date(
            prevDate?.setHours(date.getHours(), date.getMinutes()) ??
              new Date(),
          );

          // Pass formatted date/time to the callback
          const formattedDate = DateTimeUtils.formatDate(
            updatedDate,
            getFormat(mode),
          );
          onDateChange?.(formattedDate);
          return updatedDate;
        });
        return;
      }

      if (date) {
        const formattedDate = DateTimeUtils.formatDate(date, getFormat(mode));
        onDateChange?.(formattedDate);
        setSelectedDate(date);
      }
    }
  };

  const getFormat = (type: 'date' | 'datetime' | 'time') => {
    if (formatUnitValue) {
      return formatUnitValue;
    }
    switch (type) {
      case 'date':
        return DateTimeUtils.shortNumberDateFormat;
      case 'time':
        return DateTimeUtils.short24HourFormat;
      case 'datetime':
        return DateTimeUtils.fullDateTimeSimpleFormat;
      default:
        return DateTimeUtils.shortNumberDateFormat;
    }
  };

  const getDisplayValue = () => {
    if (selectedDate) {
      return DateTimeUtils.formatDate(selectedDate, getFormat(mode));
    }
  };

  return (
    <View style={[styles.container]}>
      <TouchableOpacity
        onPress={() => !disabled && setShowPicker(true)}
        style={[
          styles.inputContainer,
          { borderColor: colors.lightGray },
          disabled && globalStyles.disabledStyle,
        ]}
        disabled={disabled}>
        <View style={styles.row}>
          {getDisplayValue() ? (
            <Text style={[globalStyles.globalText14, globalStyles.fullFlex]}>
              {getDisplayValue()}
            </Text>
          ) : (
            <Text
              style={[
                globalStyles.globalText14,
                globalStyles.fullFlex,
                { color: colors.gray },
              ]}>
              {getFormat(mode)}
            </Text>
          )}

          <View>
            {mode === 'time' ? (
              <TimeIcon height={20} width={20} color={colors.secondaryText} />
            ) : (
              <CalendarIcon
                height={20}
                width={20}
                color={colors.secondaryText}
              />
            )}
          </View>
        </View>
      </TouchableOpacity>

      {/* Date time picker UI for iOS only */}
      {showPicker && Platform.OS === 'ios' && (
        <DateTimePickerIOSUI
          mode={mode}
          selectedDate={selectedDate}
          onClickConfirm={handleConfirm}
          onClickCancel={() => setShowPicker(false)}
          minimumDate={minimumDate}
        />
      )}

      {showPicker && Platform.OS === 'android' && (
        <DateTimePicker
          testID="dateTimePicker"
          value={selectedDate ?? new Date()}
          mode={
            mode === 'datetime' && isTimePicker
              ? 'time'
              : mode === 'time'
                ? 'time'
                : 'date'
          }
          display="default"
          onChange={(_, date) => handleConfirm(date)}
          minimumDate={minimumDate}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  inputContainer: {
    paddingHorizontal: 10,
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderRadius: 6,
    textDecorationLine: 'none',
    textAlignVertical: 'center',
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

export default CustomDateTimePicker;
