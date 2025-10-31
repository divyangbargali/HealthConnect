import { StyleSheet, Text, View } from 'react-native';


export default function HomeScreen() {
  return (
   <View style={{borderWidth:2, borderColor:'red', height:'100%', alignItems:'center', justifyContent:'center'}}>
      <Text>
        Click
      </Text>
   </View>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
