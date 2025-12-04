import React, {useState, useContext} from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, KeyboardAvoidingView } from 'react-native';
import { AuthContext } from '../context/AuthContext';
import CustomButton from '../components/CustomButton';

export default function LoginScreen({navigation}){
  const { login } = useContext(AuthContext);
  const [email,setEmail]=useState(''); const [password,setPassword]=useState('');
  const [err,setErr]=useState('');
  const onLogin = async ()=>{
    const res = await login({email,password});
    if(!res.ok) setErr(res.error);
  };
  return (
    <KeyboardAvoidingView style={styles.container} behavior="padding">
      <View style={styles.header}><Text style={styles.title}>SECURE NOTES</Text></View>
      <View style={styles.form}>
        <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} keyboardType="email-address" autoCapitalize="none" />
        <TextInput placeholder="Password" value={password} onChangeText={setPassword} style={styles.input} secureTextEntry/>
        {err ? <Text style={{color:'red', marginBottom:8}}>{err}</Text> : null}
        <CustomButton title="Login" onPress={onLogin} />
        <TouchableOpacity onPress={()=>navigation.navigate('Register')} style={{marginTop:16}}>
          <Text style={{textAlign:'center', color:'#666'}}>Don't have an account? Register</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles=StyleSheet.create({
  container:{flex:1, backgroundColor:'#f6f7fb', padding:20, justifyContent:'center'},
  header:{ alignItems:'center', marginBottom:20 },
  title:{ fontSize:28, fontWeight:'800', letterSpacing:1 },
  form:{ backgroundColor:'#fff', padding:20, borderRadius:18, shadowColor:'#000', shadowOpacity:0.06, shadowRadius:10 },
  input:{ borderWidth:1, borderColor:'#eee', padding:12, borderRadius:12, marginBottom:12 }
});
