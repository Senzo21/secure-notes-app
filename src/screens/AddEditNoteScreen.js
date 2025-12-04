import React, {useState, useContext, useEffect} from 'react';
import { View, Text, TextInput, StyleSheet, Platform } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { NotesContext } from '../context/NotesContext';
import CustomButton from '../components/CustomButton';

export default function AddEditNoteScreen({navigation, route}){
  const { addNote, updateNote } = useContext(NotesContext);
  const editing = route.params?.note;
  const [title,setTitle] = useState(editing?.title || '');
  const [text,setText] = useState(editing?.text || '');
  const [category,setCategory] = useState(editing?.category || 'Work');

  useEffect(()=>{ 
    if(editing) navigation.setOptions({title:'Edit Note'}); 
  },[]);

  const onSave = async ()=>{
    if(editing){
      await updateNote({...editing, title, text, category});
    }else{
      await addNote({title, text, category});
    }
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{editing ? 'Edit Note' : 'Add Note'}</Text>
      <View style={styles.form}>
        <TextInput 
          placeholder="Title (optional)" 
          value={title} 
          onChangeText={setTitle} 
          style={styles.input} 
        />

        <TextInput 
          placeholder="Write your note..." 
          value={text} 
          onChangeText={setText} 
          style={[styles.input, {height:120}]} 
          multiline 
        />

        <View style={{marginBottom:12}}>
          <Text style={{marginBottom:6}}>Category</Text>

          {Platform.OS === 'web' ? (
            <select 
              value={category} 
              onChange={e => setCategory(e.target.value)} 
              style={{padding:10, borderRadius:8}}
            >
              <option value="Work">Work</option>
              <option value="Study">Study</option>
              <option value="Personal">Personal</option>
            </select>
          ) : (
            <Picker
              selectedValue={category}
              onValueChange={(v)=> setCategory(v)}
            >
              <Picker.Item label="Work" value="Work" />
              <Picker.Item label="Study" value="Study" />
              <Picker.Item label="Personal" value="Personal" />
            </Picker>
          )}
        </View>

        <CustomButton title="Save" onPress={onSave} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, backgroundColor:'#f6f7fb', padding:16},
  header:{ fontSize:22, fontWeight:'800', marginVertical:8 },
  form:{ 
    backgroundColor:'#fff', 
    padding:16, 
    borderRadius:16,
    shadowColor:'#000', 
    shadowOpacity:0.06, 
    shadowRadius:8 
  },
  input:{ 
    borderWidth:1, 
    borderColor:'#eee', 
    padding:12, 
    borderRadius:12, 
    marginBottom:12 
  }
});
