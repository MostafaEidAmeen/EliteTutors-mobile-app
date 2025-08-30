import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const Tabs = ({ children, defaultValue, ...props }) => {
  const [activeTab, setActiveTab] = useState(defaultValue);

  const tabsList = React.Children.toArray(children).find(child => child.type === TabsList);
  const tabsContent = React.Children.toArray(children).filter(child => child.type === TabsContent);

  return (
    <View {...props}>
      {tabsList && React.cloneElement(tabsList, { activeTab, setActiveTab })}
      {tabsContent.map(content =>
        React.cloneElement(content, { key: content.props.value, activeTab })
      )}
    </View>
  );
};

const TabsList = ({ children, activeTab, setActiveTab, style, ...props }) => {
  return (
    <View style={[styles.tabsList, style]} {...props}>
      {React.Children.map(children, child =>
        React.cloneElement(child, { activeTab, setActiveTab })
      )}
    </View>
  );
};

const TabsTrigger = ({ children, value, activeTab, setActiveTab, style, ...props }) => {
  const isActive = activeTab === value;
  return (
    <TouchableOpacity
      style={[styles.tabsTrigger, isActive && styles.tabsTriggerActive, style]}
      onPress={() => setActiveTab(value)}
      {...props}
    >
      <Text style={[styles.tabsTriggerText, isActive && styles.tabsTriggerTextActive]}>
        {children}
      </Text>
    </TouchableOpacity>
  );
};

const TabsContent = ({ children, value, activeTab, style, ...props }) => {
  if (activeTab !== value) {
    return null;
  }
  return (
    <View style={[styles.tabsContent, style]} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  tabsList: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB', // Equivalent to border-b
  },
  tabsTrigger: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
    // focus:outline-none focus:border-blue-500 - handled by TouchableOpacity default feedback
  },
  tabsTriggerActive: {
    borderBottomColor: '#3B82F6', // Equivalent to focus:border-blue-500
  },
  tabsTriggerText: {
    fontSize: 16,
    color: '#6B7280', // Default text color
  },
  tabsTriggerTextActive: {
    color: '#3B82F6', // Active text color
    fontWeight: 'bold',
  },
  tabsContent: {
    paddingVertical: 16,
  },
});

export { Tabs, TabsList, TabsTrigger, TabsContent };


