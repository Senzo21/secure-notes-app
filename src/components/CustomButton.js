import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function CustomButton({title, onPress, style}){
  return (
    <TouchableOpacity onPress={onPress} style={[styles.btn, style]}>
      <Text style={styles.txt}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn:{ backgroundColor:'#2f6fed', paddingVertical:12, paddingHorizontal:20, borderRadius:14, alignItems:'center' },
  txt:{ color:'#fff', fontWeight:'700' }
});
