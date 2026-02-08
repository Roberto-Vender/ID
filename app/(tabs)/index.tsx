import { Image } from 'expo-image';
import { StyleSheet, View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';



export default function HomeScreen() {
  return (
    <LinearGradient
      colors={['#fff9c4', '#b2ff59']}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{ flex: 1 }}
    >
      <View style={styles.container}>
        <View style={styles.ctu}>
          <Image
            source={require('@/assets/images/ctulogo.png')}
            style={styles.ctulogo}
          />
         <View style={styles.textContainer}>
            <Text style={styles.title1}>Republic of the Philippines</Text>
            <Text style={styles.title2}>CEBU TECHNOLOGICAL</Text>
            <Text style={styles.title3}>UNIVERSITY</Text>
          </View>
          </View>
          <View style={styles.asean}>
          <Image
            source={require('@/assets/images/aseanlogo.png')}
            style={styles.aseanlogo}
          />
          <View style={styles.textContainer}>
            <Text style={styles.title4}>
            <Text style={{ fontWeight: 'bold' }}>Main Campus: </Text> M.J Cuenco Avenue</Text>
            <Text style={styles.title5}>corner R. Palma St.Cebu City.</Text>
          </View>
          </View>
          <Image 
            source={require('@/assets/images/idpicture.jpg')}
            style={styles.idpicture}
            />
            <Image 
            source={require('@/assets/images/signature.png')}
            style={styles.signature}
            />
            <Text style={styles.name}>ROERTO  T.  VENDER</Text>
            <Text style={styles.course}>BSIT</Text>
            <Text style={styles.line}></Text>
            <Text style={styles.Course}>COURSE</Text>
            <Text style={styles.id}>ID No.: <Text style={{ fontWeight: 'bold' }}>1351116</Text></Text>
            <Image 
            source={require('@/assets/images/ctupicture.png')}
            style={styles.ctupicture}
            />
            <Image 
            source={require('@/assets/images/cert.png')}
            style={styles.cert}
            />
            <Image 
            source={require('@/assets/images/logos.png')}
            style={styles.logos}
            />
            <Image 
            source={require('@/assets/images/cert.png')}
            style={styles.cert}
            />
            </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    alignItems: 'center',
    marginLeft: -50,
  },

  ctu: {
    flexDirection: 'row',
    alignItems: 'center', 
    gap: 15,
    
  },

  ctulogo: {
    width: 60,
    height: 60,

    },

  asean: {
    flexDirection: 'row',
    alignItems: 'center', 

   }, 

    
   

  textContainer: {
    flexDirection: 'column',
    
    

  },

  title1: {
    fontSize: 15,
    marginBottom: -4,
    marginTop: 10,
    
  },

  title2: {
    fontSize: 20,
    marginBottom: -8,
    fontWeight: 'bold',
    fontFamily: 'Roboto',
    
  },

  title3: {
  fontSize: 20,
  fontWeight: 'bold',
  fontFamily: 'Roboto',
 
  },

  aseanlogo: {
    width: 50,
    height: 50,
    marginLeft: 30,
    
   
    },

  title4: {
  fontSize: 15,
  marginLeft: 20,
  marginTop: -12,
 
 
  },
  title5: {
  fontSize: 15,
  marginLeft: 20,


 
  },

  idpicture: {
  width: 180,
  height: 280,
  borderWidth: 2,
  borderColor: 'black',
  marginLeft: 40,
  marginTop: 40,
},

signature:{
  width: 150,
  height: 50,
  marginLeft: 50,
  marginTop: 20,
},

name:{
  fontSize: 25,
  fontWeight: 'bold',
  marginLeft: 40,

},

course:{
  fontSize: 20,
  marginLeft: 40,

},

line:{
  width: 250,
  height: 2,
  backgroundColor: 'black',
  marginLeft: 40,
},

Course:{
  fontSize: 15,
  marginLeft: 40,
},

id:{
  fontSize: 20,
  marginRight: 60,
},

ctupicture:{
  width: 400,
  height: 150,
  marginLeft: 35,
  marginTop: 20,
},

logos:{
  width: 250,
  height: 130,
  marginLeft: 210,
  position: 'absolute',
  top: 670,

},

cert:{
  width: 100,
  height: 50,
  marginLeft: 300,
  marginBottom: -130,
  
},





});
