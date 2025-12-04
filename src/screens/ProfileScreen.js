import React, {useContext, useState} from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import CustomButton from '../components/CustomButton';

export default function ProfileScreen({navigation}){
  const { user, logout, updateProfile } = useContext(AuthContext);
  const [email,setEmail]=useState(user?.email||'');
  const [username,setUsername]=useState(user?.username||'');
  const [password,setPassword]=useState(user?.password||'');

  const onUpdate=async ()=>{
    await updateProfile({email, username, password});
    alert('Updated');
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}><Text style={{color:'#fff', fontWeight:'700'}}>{username?.[0]||'U'}</Text></View>
        <Text style={{fontSize:18, fontWeight:'700', marginTop:8}}>{username}</Text>
      </View>
      <View style={styles.form}>
        <TextInput value={username} onChangeText={setUsername} style={styles.input} />
        <TextInput value={email} onChangeText={setEmail} style={styles.input} />
        <TextInput value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />
        <CustomButton title="Update" onPress={onUpdate} />
        <TouchableOpacity onPress={async ()=>{ await logout(); }} style={{marginTop:12}}>
          <Text style={{textAlign:'center', color:'#ff5c5c'}}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles=StyleSheet.create({
  container:{flex:1, backgroundColor:'#f6f7fb', padding:16},
  header:{ alignItems:'center', marginVertical:12 },
  avatar:{ backgroundColor:'#2f6fed', width:84, height:84, borderRadius:42, justifyContent:'center', alignItems:'center' },
  form:{ marginTop:12, backgroundColor:'#fff', padding:16, borderRadius:16 },
  input:{ borderWidth:1, borderColor:'#eee', padding:12, borderRadius:12, marginBottom:12 }
});
