import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, FlatList } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons'; // Using Expo vector icons for dropdown arrow

const Select = ({ children, onValueChange, value, placeholder, style, ...props }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value);
  const [selectedLabel, setSelectedLabel] = useState(placeholder || 'Select an option');

  const handleSelect = (itemValue, itemLabel) => {
    setSelectedValue(itemValue);
    setSelectedLabel(itemLabel);
    setModalVisible(false);
    if (onValueChange) {
      onValueChange(itemValue);
    }
  };

  // Extract items from children (assuming children are SelectItem components)
  const items = React.Children.map(children, child => {
    if (React.isValidElement(child) && child.type === SelectItem) {
      return { value: child.props.value, label: child.props.children };
    }
    return null;
  }).filter(Boolean);

  return (
    <View style={style}>
      <TouchableOpacity style={styles.selectTrigger} onPress={() => setModalVisible(true)} {...props}>
        <Text style={styles.selectValue}>{selectedLabel}</Text>
        <MaterialIcons name="arrow-drop-down" size={24} color="#6B7280" />
      </TouchableOpacity>

      <Modal
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
        animationType="fade"
      >
        <TouchableOpacity style={styles.modalOverlay} onPress={() => setModalVisible(false)} activeOpacity={1}>
          <View style={styles.selectContent}>
            <FlatList
              data={items}
              keyExtractor={(item, index) => index.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.selectItem} onPress={() => handleSelect(item.value, item.label)}>
                  <Text>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const SelectItem = ({ children, value, ...props }) => {
  // This component is primarily for defining the options within Select
  return null; // It won't render anything directly
};

const styles = StyleSheet.create({
  selectTrigger: {
    borderWidth: 1,
    borderColor: '#D1D5DB', // border-gray-300
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
  },
  selectValue: {
    color: '#374151', // text-gray-700
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  selectContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    maxHeight: '50%', // Limit height for long lists
    width: '80%',
  },
  selectItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6', // hover:bg-gray-100 equivalent
  },
});

export { Select, SelectItem };


