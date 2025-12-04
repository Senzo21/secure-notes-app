import React, {useState, useContext} from 'react';
import { View, Text, TextInput, StyleSheet, KeyboardAvoidingView } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import CustomButton from '../components/CustomButton';

export default function RegisterScreen(){
  const { register } = useContext(AuthContext);
  const [email,setEmail]=useState(''); const [username,setUsername]=useState(''); const [password,setPassword]=useState('');
  const [err,setErr]=useState('');
  const onRegister = async ()=>{
    const res = await register({email, username, password});
    if(!res.ok) setErr(res.error);
  };
  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <View style={{alignItems:'center', marginBottom:16}}><Text style={styles.title}>Create account</Text></View>
      <View style={styles.form}>
        <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} autoCapitalize="none" />
        <TextInput placeholder="Username" value={username} onChangeText={setUsername} style={styles.input} />
        <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry />
        {err ? <Text style={{color:'red', marginBottom:8}}>{err}</Text> : null}
        <CustomButton title="Register" onPress={onRegister} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles=StyleSheet.create({
  container:{flex:1, backgroundColor:'#f6f7fb', padding:20, justifyContent:'center'},
  title:{ fontSize:22, fontWeight:'800' },
  form:{ backgroundColor:'#fff', padding:20, borderRadius:18, shadowColor:'#000', shadowOpacity:0.06, shadowRadius:10 },
  input:{ borderWidth:1, borderColor:'#eee', padding:12, borderRadius:12, marginBottom:12 }
});
