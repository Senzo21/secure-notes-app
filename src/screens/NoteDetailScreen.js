import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function NoteDetailScreen({route}){
  const note = route.params?.note;
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{note?.title || 'Untitled'}</Text>
      <Text style={styles.meta}>{note?.category} • {new Date(note?.createdAt).toLocaleString()}</Text>
      <View style={styles.card}>
        <Text style={styles.text}>{note?.text}</Text>
      </View>
    </View>
  );
}

const styles=StyleSheet.create({
  container:{flex:1, padding:16, backgroundColor:'#f6f7fb'},
  title:{ fontSize:22, fontWeight:'800', marginBottom:6 },
  meta:{ color:'#888', marginBottom:12 },
  card:{ backgroundColor:'#fff', padding:16, borderRadius:12 },
  text:{ fontSize:16 }
});
