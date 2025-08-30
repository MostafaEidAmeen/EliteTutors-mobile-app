import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Select, SelectItem } from '../ui/select';
import { useAuth } from '../context/AuthContext';

const RegisterScreen = ({ navigation }) => {
  const [userType, setUserType] = useState('student');
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    country: '',
    // Student specific
    educational_level: '',
    // Teacher specific
    subjects: [],
    education_levels: [],
    hourly_rate: '',
    bio: '',
  });
  const [loading, setLoading] = useState(false);
  
  const { registerStudent, registerTeacher } = useAuth();

  const countries = ['الكويت', 'مصر', 'السعودية', 'الإمارات'];
  const educationalLevels = ['رياض الأطفال', 'ابتدائي', 'متوسط', 'ثانوي', 'جامعي'];
  const subjects = ['رياضيات', 'فيزياء', 'كيمياء', 'أحياء', 'عربي', 'إنجليزي', 'تاريخ', 'جغرافيا'];

  const updateFormData = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    const { full_name, email, password, confirmPassword, phone, country } = formData;
    
    if (!full_name || !email || !password || !confirmPassword || !phone || !country) {
      Alert.alert('خطأ', 'يرجى ملء جميع الحقول المطلوبة');
      return false;
    }

    if (password !== confirmPassword) {
      Alert.alert('خطأ', 'كلمة المرور وتأكيد كلمة المرور غير متطابقتين');
      return false;
    }

    if (password.length < 6) {
      Alert.alert('خطأ', 'كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return false;
    }

    if (userType === 'student' && !formData.educational_level) {
      Alert.alert('خطأ', 'يرجى اختيار المستوى التعليمي');
      return false;
    }

    if (userType === 'teacher') {
      if (!formData.subjects.length || !formData.education_levels.length || !formData.hourly_rate) {
        Alert.alert('خطأ', 'يرجى ملء جميع الحقول المطلوبة للمدرس');
        return false;
      }
    }

    return true;
  };

  const handleRegister = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);
      
      const registrationData = {
        full_name: formData.full_name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        country: formData.country,
      };

      if (userType === 'student') {
        registrationData.educational_level = formData.educational_level;
        await registerStudent(registrationData);
      } else {
        registrationData.subjects = formData.subjects;
        registrationData.education_levels = formData.education_levels;
        registrationData.hourly_rate = parseFloat(formData.hourly_rate);
        registrationData.bio = formData.bio;
        await registerTeacher(registrationData);
      }
      
      Alert.alert('نجح', 'تم إنشاء الحساب بنجاح');
      // Navigation will be handled by the auth state change
    } catch (error) {
      Alert.alert('خطأ', error.message || 'فشل في إنشاء الحساب');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>إنشاء حساب جديد</Text>
          <Text style={styles.subtitle}>انضم إلى منصة EliteTutors</Text>
        </View>

        <View style={styles.form}>
          {/* User Type Selection */}
          <View style={styles.userTypeContainer}>
            <Text style={styles.label}>نوع المستخدم:</Text>
            <View style={styles.userTypeButtons}>
              <TouchableOpacity
                style={[
                  styles.userTypeButton,
                  userType === 'student' && styles.userTypeButtonActive,
                ]}
                onPress={() => setUserType('student')}
              >
                <Text
                  style={[
                    styles.userTypeButtonText,
                    userType === 'student' && styles.userTypeButtonTextActive,
                  ]}
                >
                  طالب
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[
                  styles.userTypeButton,
                  userType === 'teacher' && styles.userTypeButtonActive,
                ]}
                onPress={() => setUserType('teacher')}
              >
                <Text
                  style={[
                    styles.userTypeButtonText,
                    userType === 'teacher' && styles.userTypeButtonTextActive,
                  ]}
                >
                  مدرس
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Common Fields */}
          <View style={styles.inputContainer}>
            <Text style={styles.label}>الاسم الكامل:</Text>
            <Input
              style={styles.input}
              placeholder="أدخل الاسم الكامل"
              value={formData.full_name}
              onChangeText={(value) => updateFormData('full_name', value)}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>البريد الإلكتروني:</Text>
            <Input
              style={styles.input}
              placeholder="أدخل البريد الإلكتروني"
              value={formData.email}
              onChangeText={(value) => updateFormData('email', value)}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>كلمة المرور:</Text>
            <Input
              style={styles.input}
              placeholder="أدخل كلمة المرور"
              value={formData.password}
              onChangeText={(value) => updateFormData('password', value)}
              secureTextEntry
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>تأكيد كلمة المرور:</Text>
            <Input
              style={styles.input}
              placeholder="أعد إدخال كلمة المرور"
              value={formData.confirmPassword}
              onChangeText={(value) => updateFormData('confirmPassword', value)}
              secureTextEntry
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>رقم الهاتف:</Text>
            <Input
              style={styles.input}
              placeholder="أدخل رقم الهاتف"
              value={formData.phone}
              onChangeText={(value) => updateFormData('phone', value)}
              keyboardType="phone-pad"
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>البلد:</Text>
            <Select
              style={styles.select}
              placeholder="اختر البلد"
              onValueChange={(value) => updateFormData('country', value)}
            >
              {countries.map((country) => (
                <SelectItem key={country} value={country}>
                  {country}
                </SelectItem>
              ))}
            </Select>
          </View>

          {/* Student Specific Fields */}
          {userType === 'student' && (
            <View style={styles.inputContainer}>
              <Text style={styles.label}>المستوى التعليمي:</Text>
              <Select
                style={styles.select}
                placeholder="اختر المستوى التعليمي"
                onValueChange={(value) => updateFormData('educational_level', value)}
              >
                {educationalLevels.map((level) => (
                  <SelectItem key={level} value={level}>
                    {level}
                  </SelectItem>
                ))}
              </Select>
            </View>
          )}

          {/* Teacher Specific Fields */}
          {userType === 'teacher' && (
            <>
              <View style={styles.inputContainer}>
                <Text style={styles.label}>السعر بالساعة (دولار):</Text>
                <Input
                  style={styles.input}
                  placeholder="أدخل السعر بالساعة"
                  value={formData.hourly_rate}
                  onChangeText={(value) => updateFormData('hourly_rate', value)}
                  keyboardType="numeric"
                />
              </View>

              <View style={styles.inputContainer}>
                <Text style={styles.label}>نبذة عنك:</Text>
                <Input
                  style={[styles.input, styles.textArea]}
                  placeholder="اكتب نبذة مختصرة عن خبرتك التعليمية"
                  value={formData.bio}
                  onChangeText={(value) => updateFormData('bio', value)}
                  multiline
                  numberOfLines={4}
                />
              </View>
            </>
          )}

          {/* Register Button */}
          <Button
            style={styles.registerButton}
            onPress={handleRegister}
            disabled={loading}
          >
            {loading ? 'جارٍ إنشاء الحساب...' : 'إنشاء حساب'}
          </Button>

          {/* Login Link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>لديك حساب بالفعل؟ </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}>تسجيل الدخول</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
  },
  form: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  userTypeContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
  },
  userTypeButtons: {
    flexDirection: 'row',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#D1D5DB',
  },
  userTypeButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F9FAFB',
    alignItems: 'center',
  },
  userTypeButtonActive: {
    backgroundColor: '#3B82F6',
  },
  userTypeButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6B7280',
  },
  userTypeButtonTextActive: {
    color: '#FFFFFF',
  },
  inputContainer: {
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  select: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  registerButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginText: {
    fontSize: 14,
    color: '#6B7280',
  },
  loginLink: {
    fontSize: 14,
    color: '#3B82F6',
    fontWeight: '600',
  },
});

export default RegisterScreen;

