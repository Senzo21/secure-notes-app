import React, {useContext, useState, useMemo} from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity } from 'react-native';
import { NotesContext } from '../context/NotesContext';
import { AuthContext } from '../context/AuthContext';
import NoteCard from '../components/NoteCard';
import CustomButton from '../components/CustomButton';

export default function HomeScreen({navigation}){
  const { notes, deleteNote, searchNotes, sortNotes } = useContext(NotesContext);
  const { logout, user } = useContext(AuthContext);
  const [query, setQuery] = useState('');
  const filtered = useMemo(()=> searchNotes(query), [notes, query]);

  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.welcome}>Home</Text>
        <TouchableOpacity onPress={()=>navigation.navigate('Profile')} style={styles.avatar}>
          <Text style={{color:'#fff', fontWeight:'700'}}>{user?.username?.[0]||'U'}</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.searchWrap}>
        <TextInput placeholder="Search notes" value={query} onChangeText={setQuery} style={styles.search} />
        <View style={styles.sortRow}>
          <CustomButton title="Sort ↑" onPress={()=>sortNotes('asc')} style={{paddingVertical:8, paddingHorizontal:12, marginRight:8}} />
          <CustomButton title="Sort ↓" onPress={()=>sortNotes('desc')} style={{paddingVertical:8, paddingHorizontal:12}} />
        </View>
      </View>
      <FlatList data={filtered} keyExtractor={i=>i.id} renderItem={({item})=>(
        <NoteCard note={item} onPress={()=>navigation.navigate('NoteDetail',{note:item})} onEdit={(n)=>navigation.navigate('AddEditNote',{note:n})} onDelete={deleteNote} />
      )} contentContainerStyle={{padding:16}} />
      <TouchableOpacity style={styles.fab} onPress={()=>navigation.navigate('AddEditNote')}>
        <Text style={{color:'#fff', fontSize:28}}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, backgroundColor:'#f6f7fb'},
  top:{ flexDirection:'row', justifyContent:'space-between', alignItems:'center', padding:20},
  welcome:{ fontSize:28, fontWeight:'800' },
  avatar:{ backgroundColor:'#2f6fed', width:48, height:48, borderRadius:24, justifyContent:'center', alignItems:'center' },
  searchWrap:{ paddingHorizontal:16, marginBottom:6 },
  search:{ backgroundColor:'#fff', padding:12, borderRadius:12, marginBottom:8, borderWidth:1, borderColor:'#eee' },
  sortRow:{ flexDirection:'row', marginBottom:8 },
  fab:{ position:'absolute', right:20, bottom:30, backgroundColor:'#2f6fed', width:58, height:58, borderRadius:29, justifyContent:'center', alignItems:'center', shadowColor:'#000', shadowOpacity:0.18, elevation:6 }
});
